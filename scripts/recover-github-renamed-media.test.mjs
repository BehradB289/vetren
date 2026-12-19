import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  getMediaKind,
  parseGitLsTreeZ,
  recoverProjectMedia,
} from './recover-github-renamed-media.mjs';

function git(cwd, args) {
  return execFileSync('git', args, {
    cwd,
    env: {
      ...process.env,
      GIT_AUTHOR_NAME: 'Test Bot',
      GIT_AUTHOR_EMAIL: 'test@example.com',
      GIT_COMMITTER_NAME: 'Test Bot',
      GIT_COMMITTER_EMAIL: 'test@example.com',
    },
    stdio: 'pipe',
  });
}

function sha256(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex');
}

test('getMediaKind classifies videos, images, and presentations accurately', () => {
  assert.equal(getMediaKind('WhatsApp Video 2026-12-19 at 08.50.55.mp4'), 'video');
  assert.equal(getMediaKind('1000316285(1).MKV'), 'video');
  assert.equal(getMediaKind('photo.jpg'), 'image');
  assert.equal(getMediaKind('presentation.pptx'), 'presentation');
  assert.equal(getMediaKind('README.txt'), null);
});

test('parseGitLsTreeZ parses NUL-terminated entries with spaces and Persian names', () => {
  const raw = Buffer.from(
    '100644 blob abcdef1234567890abcdef1234567890abcdef12 14054364\tpublic/projects/plant-doctor/WhatsApp Video 2026-12-19 at 08.50.55.mp4\0' +
      '100644 blob 1111111111111111111111111111111111111111 18162425\tpublic/projects/fiery-rocket/فیلم آزمایش راکت.mp4\0',
    'utf8',
  );
  const parsed = parseGitLsTreeZ(raw);
  assert.equal(parsed.length, 2);
  assert.equal(parsed[0].size, 14054364);
  assert.equal(parsed[0].name, 'WhatsApp Video 2026-12-19 at 08.50.55.mp4');
  assert.equal(parsed[1].size, 18162425);
  assert.equal(parsed[1].name, 'فیلم آزمایش راکت.mp4');
});

test('recoverProjectMedia restores 2-byte GitHub-renamed videos (spaces, parens, Persian names), preserves valid videos, and fixes misnamed PPTX', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'vetren-recover-test-'));
  try {
    git(tmpDir, ['init']);

    // Create 4 project folders
    const plantDir = path.join(tmpDir, 'public/projects/plant-doctor');
    const rocketDir = path.join(tmpDir, 'public/projects/fiery-rocket');
    const foodsDir = path.join(tmpDir, 'public/projects/body-supporting-foods');
    const govDir = path.join(tmpDir, 'public/projects/ideation-governance');
    for (const d of [plantDir, rocketDir, foodsDir, govDir]) {
      fs.mkdirSync(d, { recursive: true });
    }

    // Commit 1: Original valid binary videos uploaded with original names
    const plantBytes = Buffer.concat([
      Buffer.from([0x00, 0x00, 0x00, 0x20, 0x66, 0x74, 0x79, 0x70]),
      crypto.randomBytes(8192),
    ]);
    const rocketBytes = Buffer.concat([
      Buffer.from([0x00, 0x00, 0x00, 0x18, 0x66, 0x74, 0x79, 0x70]),
      crypto.randomBytes(12288),
    ]);
    const foodsBytes = Buffer.concat([
      Buffer.from([0x00, 0x00, 0x00, 0x18, 0x66, 0x74, 0x79, 0x70]),
      crypto.randomBytes(6144),
    ]);
    const pptxBytes = Buffer.concat([
      Buffer.from([0x50, 0x4b, 0x03, 0x04, 0x14, 0x00]),
      Buffer.from('[Content_Types].xml ppt/slides/slide1.xml'),
      crypto.randomBytes(4096),
    ]);

    fs.writeFileSync(
      path.join(plantDir, 'WhatsApp Video 2026-12-19 at 08.50.55.mp4'),
      plantBytes,
    );
    fs.writeFileSync(path.join(rocketDir, 'فیلم (۱) راکت.mp4'), rocketBytes);
    fs.writeFileSync(path.join(foodsDir, 'demo.mp4'), foodsBytes);
    fs.writeFileSync(path.join(govDir, 'slides.pptx'), pptxBytes);

    git(tmpDir, ['add', '.']);
    git(tmpDir, ['commit', '-m', 'Add files via upload']);

    // Commit 2: Simulate GitHub web-UI Rename wiping plant-doctor & fiery-rocket to 2-byte CRLF
    // and renaming ideation-governance PPTX to demo.mp4
    fs.unlinkSync(
      path.join(plantDir, 'WhatsApp Video 2026-12-19 at 08.50.55.mp4'),
    );
    fs.writeFileSync(path.join(plantDir, 'demo.mp4'), '\r\n');

    fs.unlinkSync(path.join(rocketDir, 'فیلم (۱) راکت.mp4'));
    fs.writeFileSync(path.join(rocketDir, 'demo.mp4'), '\r\n');

    fs.unlinkSync(path.join(govDir, 'slides.pptx'));
    fs.writeFileSync(path.join(govDir, 'demo.mp4'), pptxBytes);

    git(tmpDir, ['add', '-A']);
    git(tmpDir, ['commit', '-m', 'Rename uploaded files to demo.mp4']);

    // Run recovery!
    const result = recoverProjectMedia(tmpDir, { silent: true });

    assert.equal(result.skippedNoGit, false);
    assert.equal(result.recoveredFromGit.length, 2);
    assert.equal(result.fixedMisnamedPresentations.length, 1);

    // Verify byte-for-byte SHA-256 identity of recovered videos!
    const restoredPlant = fs.readFileSync(path.join(plantDir, 'demo.mp4'));
    assert.equal(sha256(restoredPlant), sha256(plantBytes));

    const restoredRocket = fs.readFileSync(path.join(rocketDir, 'demo.mp4'));
    assert.equal(sha256(restoredRocket), sha256(rocketBytes));

    // Valid video remained completely untouched
    const untouchedFoods = fs.readFileSync(path.join(foodsDir, 'demo.mp4'));
    assert.equal(sha256(untouchedFoods), sha256(foodsBytes));

    // Misnamed PPTX fixed cleanly to presentation.pptx
    const fixedPptx = fs.readFileSync(path.join(govDir, 'presentation.pptx'));
    assert.equal(sha256(fixedPptx), sha256(pptxBytes));
    assert.equal(fs.existsSync(path.join(govDir, 'demo.mp4')), false);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('recoverProjectMedia exits gracefully when directory is not a git repo', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'vetren-nogit-test-'));
  try {
    const dir = path.join(tmpDir, 'public/projects/plant-doctor');
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'demo.mp4'), '\r\n');

    const result = recoverProjectMedia(tmpDir, { silent: true });
    assert.equal(result.skippedNoGit, true);
    assert.equal(result.recoveredFromGit.length, 0);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
