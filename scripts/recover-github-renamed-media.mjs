import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const VIDEO_EXTS = new Set([
  '.mp4',
  '.m4v',
  '.webm',
  '.mkv',
  '.mov',
  '.ogv',
  '.ogg',
  '.avi',
  '.3gp',
  '.flv',
  '.m2ts',
  '.ts',
  '.wmv',
  '.mpg',
  '.mpeg',
]);

const IMAGE_EXTS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.avif']);
const PRESENTATION_EXTS = new Set(['.pptx', '.pdf']);

const MIN_VALID_MEDIA_BYTES = 1024;

export function getMediaKind(filename) {
  const ext = path.extname(filename).toLowerCase();
  if (VIDEO_EXTS.has(ext)) return 'video';
  if (IMAGE_EXTS.has(ext)) return 'image';
  if (PRESENTATION_EXTS.has(ext)) return 'presentation';
  return null;
}

/**
 * Parses `git -c core.quotepath=false ls-tree -l -z <commit> -- <dir>` output.
 * Each NUL-terminated entry has format:
 *   `<mode> <type> <objectSha> <size>\t<relativePath>`
 */
export function parseGitLsTreeZ(rawBuffer) {
  const entries = [];
  let start = 0;
  for (let i = 0; i <= rawBuffer.length; i++) {
    if (i === rawBuffer.length || rawBuffer[i] === 0) {
      if (i > start) {
        const chunk = rawBuffer.subarray(start, i);
        const tabIdx = chunk.indexOf(0x09);
        if (tabIdx > 0) {
          const meta = chunk.subarray(0, tabIdx).toString('utf8').trim();
          const relPath = chunk.subarray(tabIdx + 1).toString('utf8');
          const parts = meta.split(/\s+/);
          if (parts.length >= 4 && parts[1] === 'blob') {
            const size = Number.parseInt(parts[3], 10);
            if (Number.isFinite(size)) {
              entries.push({
                sha: parts[2],
                size,
                path: relPath,
                name: path.basename(relPath),
              });
            }
          }
        }
      }
      start = i + 1;
    }
  }
  return entries;
}

function isGitRepo(cwd) {
  const res = spawnSync('git', ['rev-parse', '--is-inside-work-tree'], {
    cwd,
    stdio: 'ignore',
  });
  return res.status === 0;
}

function getFolderCommitShas(cwd, relFolder) {
  const res = spawnSync(
    'git',
    ['log', '--format=%H', '-n', '50', '--', relFolder],
    {
      cwd,
      encoding: 'utf8',
      maxBuffer: 4 * 1024 * 1024,
    },
  );
  if (res.status !== 0 || !res.stdout) return [];
  return res.stdout
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function extractGitBlobToFile(cwd, blobSha, targetPath) {
  const tmpPath = `${targetPath}.recover.tmp`;
  const fd = fs.openSync(tmpPath, 'w');
  try {
    const res = spawnSync('git', ['cat-file', 'blob', blobSha], {
      cwd,
      stdio: ['ignore', fd, 'pipe'],
    });
    if (res.status !== 0) {
      const errText = res.stderr?.toString('utf8') ?? 'unknown git error';
      throw new Error(`git cat-file failed for ${blobSha}: ${errText}`);
    }
  } finally {
    fs.closeSync(fd);
  }
  fs.renameSync(tmpPath, targetPath);
}

function detectMisnamedPresentation(filePath) {
  try {
    const fd = fs.openSync(filePath, 'r');
    const head = Buffer.alloc(1024);
    const bytesRead = fs.readSync(fd, head, 0, head.length, 0);
    fs.closeSync(fd);
    if (bytesRead < 5) return null;

    if (head.subarray(0, 5).toString('ascii') === '%PDF-') {
      return 'pdf';
    }
    if (
      head[0] === 0x50 &&
      head[1] === 0x4b &&
      head[2] === 0x03 &&
      head[3] === 0x04
    ) {
      const ascii = head.subarray(0, bytesRead).toString('latin1');
      if (ascii.includes('[Content_Types].xml') || ascii.includes('ppt/')) {
        return 'pptx';
      }
    }
  } catch {
    // ignore read errors
  }
  return null;
}

/**
 * Automatically recovers any `< 1024`-byte media files in `public/projects/<slug>/`
 * that were wiped by GitHub's web-UI Rename editor by pulling the most recent real
 * full-size binary blob from Git history. Also fixes PPTX/PDF files misnamed as `.mp4`.
 */
export function recoverProjectMedia(repoRoot = process.cwd(), options = {}) {
  const silent = Boolean(options.silent);
  const log = (...args) => {
    if (!silent) console.log('[media-recovery]', ...args);
  };

  const projectsDir = path.join(repoRoot, 'public', 'projects');
  const summary = {
    recoveredFromGit: [],
    fixedMisnamedPresentations: [],
    skippedNoGit: false,
  };

  if (!fs.existsSync(projectsDir)) {
    return summary;
  }

  const hasGit = isGitRepo(repoRoot);
  if (!hasGit) {
    summary.skippedNoGit = true;
  }

  for (const dirEntry of fs.readdirSync(projectsDir, { withFileTypes: true })) {
    if (!dirEntry.isDirectory()) continue;
    const slug = dirEntry.name;
    const folderPath = path.join(projectsDir, slug);
    const relFolder = `public/projects/${slug}`;

    const files = fs
      .readdirSync(folderPath, { withFileTypes: true })
      .filter(
        (entry) =>
          entry.isFile() &&
          !entry.name.startsWith('.') &&
          !/^readme(\.txt|\.md)?$/i.test(entry.name),
      )
      .map((entry) => entry.name);

    // Track whether this folder already has a valid media file of each kind
    const validKindsInFolder = new Set();
    const tinyCandidates = [];

    for (const filename of files) {
      const fullPath = path.join(folderPath, filename);
      const kind = getMediaKind(filename);
      if (!kind) continue;

      const stat = fs.statSync(fullPath);

      // Rule B: Fix PPTX/PDF accidentally renamed to a video extension (e.g. demo.mp4)
      if (kind === 'video' && stat.size >= 32) {
        const realPresType = detectMisnamedPresentation(fullPath);
        if (realPresType) {
          const targetName =
            realPresType === 'pptx' ? 'presentation.pptx' : 'presentation.pdf';
          const targetPath = path.join(folderPath, targetName);
          if (!fs.existsSync(targetPath)) {
            fs.copyFileSync(fullPath, targetPath);
            fs.unlinkSync(fullPath);
            summary.fixedMisnamedPresentations.push({
              slug,
              from: filename,
              to: targetName,
              size: stat.size,
            });
            log(
              `Fixed misnamed ${realPresType.toUpperCase()}: ${relFolder}/${filename} -> ${targetName} (${stat.size} bytes)`,
            );
            continue;
          }
        }
      }

      if (stat.size >= MIN_VALID_MEDIA_BYTES) {
        validKindsInFolder.add(kind);
      } else {
        tinyCandidates.push({ filename, fullPath, kind, size: stat.size });
      }
    }

    if (!hasGit || tinyCandidates.length === 0) continue;

    // Rule A: Recover any tiny (<1KB) wiped media files from Git history
    const commitShas = getFolderCommitShas(repoRoot, relFolder);
    if (commitShas.length === 0) continue;

    for (const candidate of tinyCandidates) {
      if (validKindsInFolder.has(candidate.kind)) continue;

      let restored = false;
      for (const commitSha of commitShas) {
        let treeBuf;
        try {
          treeBuf = execFileSync(
            'git',
            [
              '-c',
              'core.quotepath=false',
              'ls-tree',
              '-l',
              '-z',
              commitSha,
              '--',
              `${relFolder}/`,
            ],
            {
              cwd: repoRoot,
              maxBuffer: 4 * 1024 * 1024,
            },
          );
        } catch {
          continue;
        }

        const treeEntries = parseGitLsTreeZ(treeBuf).filter(
          (entry) =>
            getMediaKind(entry.name) === candidate.kind &&
            entry.size >= MIN_VALID_MEDIA_BYTES,
        );

        if (treeEntries.length === 0) continue;

        // Pick the largest matching media blob in that most recent valid commit
        treeEntries.sort((a, b) => b.size - a.size);
        const match = treeEntries[0];

        extractGitBlobToFile(repoRoot, match.sha, candidate.fullPath);
        validKindsInFolder.add(candidate.kind);
        summary.recoveredFromGit.push({
          slug,
          targetFile: candidate.filename,
          recoveredFromFile: match.name,
          commitSha: commitSha.slice(0, 7),
          size: match.size,
        });
        log(
          `Recovered ${relFolder}/${candidate.filename} (${(match.size / (1024 * 1024)).toFixed(2)} MB) from commit ${commitSha.slice(0, 7)} ("${match.name}")`,
        );
        restored = true;
        break;
      }

      if (!restored) {
        log(
          `No valid historical ${candidate.kind} found for ${relFolder}/${candidate.filename} (${candidate.size} bytes)`,
        );
      }
    }
  }

  return summary;
}

// Run directly when executed via `node scripts/recover-github-renamed-media.mjs`
const currentFile = fileURLToPath(import.meta.url);
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(currentFile)) {
  const result = recoverProjectMedia(process.cwd());
  if (
    result.recoveredFromGit.length === 0 &&
    result.fixedMisnamedPresentations.length === 0
  ) {
    console.log('[media-recovery] All project media files are already intact.');
  }
}
