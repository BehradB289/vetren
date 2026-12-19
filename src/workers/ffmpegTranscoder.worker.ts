/// <reference lib="webworker" />

import {
  parseFfmpegDurationSeconds,
  parseFfmpegProgressTimeSeconds,
} from '../utils/videoFormat';

interface FfmpegCoreFS {
  writeFile(path: string, data: Uint8Array): void;
  readFile(path: string): Uint8Array;
  unlink(path: string): void;
}

interface FfmpegCoreInstance {
  FS: FfmpegCoreFS;
  ret: number;
  exec(...args: string[]): void;
  reset(): void;
  setLogger(cb: (data: { type: string; message: string }) => void): void;
  setProgress(cb: (data: { progress: number; time: number }) => void): void;
}

type CreateFFmpegCoreFn = (options?: {
  mainScriptUrlOrBlob?: string;
}) => Promise<FfmpegCoreInstance>;

interface ConvertRequestMessage {
  id: number;
  type: 'convert';
  mode: 'remux' | 'transcode';
  inputBytes: Uint8Array;
  inputExt: string;
  coreBaseUrls: string[];
}

let coreInstance: FfmpegCoreInstance | null = null;
let loadedCoreBaseUrl: string | null = null;
let currentJobId = 0;
let currentDurationSec: number | null = null;
let lastProgressPct = -1;
let recentLogs: string[] = [];

function normalizeBaseUrl(url: string): string {
  return url.endsWith('/') ? url : `${url}/`;
}

async function ensureCoreLoaded(coreBaseUrls: string[]): Promise<FfmpegCoreInstance> {
  if (coreInstance) return coreInstance;

  let lastError: unknown = null;
  for (const rawBase of coreBaseUrls) {
    const base = normalizeBaseUrl(rawBase);
    const coreURL = `${base}ffmpeg-core.js`;
    const wasmURL = `${base}ffmpeg-core.wasm`;
    const workerURL = `${base}ffmpeg-core.worker.js`;

    try {
      const mod = (await import(/* @vite-ignore */ coreURL)) as {
        default?: CreateFFmpegCoreFn;
      };
      const createCore = mod?.default;
      if (typeof createCore !== 'function') {
        throw new Error(`Invalid ffmpeg core module at ${coreURL}`);
      }

      const encoded = btoa(JSON.stringify({ wasmURL, workerURL }));
      const instance = await createCore({
        mainScriptUrlOrBlob: `${coreURL}#${encoded}`,
      });

      instance.setLogger(({ message }) => {
        if (!message) return;
        recentLogs.push(message);
        if (recentLogs.length > 40) recentLogs.shift();

        if (currentDurationSec === null) {
          const parsedDuration = parseFfmpegDurationSeconds(message);
          if (parsedDuration !== null) {
            currentDurationSec = parsedDuration;
          }
        }

        if (currentDurationSec && currentDurationSec > 0) {
          const parsedTime = parseFfmpegProgressTimeSeconds(message);
          if (parsedTime !== null) {
            const pct = Math.max(
              1,
              Math.min(99, Math.round((parsedTime / currentDurationSec) * 100)),
            );
            if (pct !== lastProgressPct) {
              lastProgressPct = pct;
              self.postMessage({
                id: currentJobId,
                type: 'progress',
                progress: pct,
              });
            }
          }
        }
      });

      instance.setProgress(({ progress }) => {
        if (
          typeof progress === 'number' &&
          Number.isFinite(progress) &&
          progress >= 0 &&
          progress <= 1.05
        ) {
          const pct = Math.max(1, Math.min(99, Math.round(progress * 100)));
          if (pct > lastProgressPct) {
            lastProgressPct = pct;
            self.postMessage({
              id: currentJobId,
              type: 'progress',
              progress: pct,
            });
          }
        }
      });

      coreInstance = instance;
      loadedCoreBaseUrl = base;
      return instance;
    } catch (err) {
      lastError = err;
    }
  }

  throw new Error(
    `Failed to load FFmpeg core (${loadedCoreBaseUrl ?? 'none'}): ${
      lastError instanceof Error ? lastError.message : String(lastError)
    }`,
  );
}

function safeUnlink(ffmpeg: FfmpegCoreInstance, filePath: string): void {
  try {
    ffmpeg.FS.unlink(filePath);
  } catch {
    // ignore cleanup errors
  }
}

function sanitizeExt(ext: string): string {
  const clean = ext.replace(/[^a-z0-9]/gi, '').toLowerCase();
  return clean || 'bin';
}

function runFfmpegArgs(ffmpeg: FfmpegCoreInstance, args: string[]): number {
  ffmpeg.exec('-nostdin', '-y', ...args);
  const code = ffmpeg.ret;
  ffmpeg.reset();
  return code;
}

self.onmessage = async (event: MessageEvent<ConvertRequestMessage>) => {
  const msg = event.data;
  if (!msg || msg.type !== 'convert') return;

  const { id, mode, inputBytes, inputExt, coreBaseUrls } = msg;
  currentJobId = id;
  currentDurationSec = null;
  lastProgressPct = -1;
  recentLogs = [];

  try {
    self.postMessage({ id, type: 'stage', stage: 'loading-engine' });
    const ffmpeg = await ensureCoreLoaded(coreBaseUrls);

    const safeExt = sanitizeExt(inputExt);
    const inputName = `input_${id}.${safeExt}`;
    const outputName = `output_${id}.mp4`;

    safeUnlink(ffmpeg, inputName);
    safeUnlink(ffmpeg, outputName);
    ffmpeg.FS.writeFile(inputName, inputBytes);

    try {
      self.postMessage({
        id,
        type: 'stage',
        stage: mode === 'remux' ? 'remuxing' : 'transcoding',
      });

      let exitCode = -1;

      if (mode === 'remux') {
        // Attempt 1: Fast video stream copy + universal AAC stereo audio + faststart
        exitCode = runFfmpegArgs(ffmpeg, [
          '-i',
          inputName,
          '-map',
          '0:v:0',
          '-map',
          '0:a:0?',
          '-c:v',
          'copy',
          '-c:a',
          'aac',
          '-b:a',
          '128k',
          '-ac',
          '2',
          '-movflags',
          '+faststart',
          outputName,
        ]);

        // Attempt 2: Pure stream copy if audio encoding failed or container has compatible AAC
        if (exitCode !== 0) {
          safeUnlink(ffmpeg, outputName);
          exitCode = runFfmpegArgs(ffmpeg, [
            '-i',
            inputName,
            '-map',
            '0:v:0',
            '-map',
            '0:a:0?',
            '-c',
            'copy',
            '-movflags',
            '+faststart',
            outputName,
          ]);
        }
      } else {
        // Full universal H.264 (8-bit yuv420p) + AAC stereo + faststart MP4
        // Works on every browser (Chrome, Edge, Safari, Firefox, Android, iOS)
        // regardless of source codec (H.265/HEVC 8-bit & 10-bit, H.264 10-bit,
        // MPEG-4 Part 2 / Xvid / DivX, WMV, AVI, FLV, ProRes, VP6, MPEG-2, etc.)
        exitCode = runFfmpegArgs(ffmpeg, [
          '-i',
          inputName,
          '-map',
          '0:v:0',
          '-map',
          '0:a:0?',
          '-c:v',
          'libx264',
          '-preset',
          'ultrafast',
          '-tune',
          'fastdecode',
          '-profile:v',
          'main',
          '-level',
          '4.0',
          '-crf',
          '26',
          '-pix_fmt',
          'yuv420p',
          '-vf',
          "scale='trunc(min(960,iw)/2)*2':-2:flags=fast_bilinear",
          '-c:a',
          'aac',
          '-b:a',
          '96k',
          '-ac',
          '2',
          '-movflags',
          '+faststart',
          outputName,
        ]);

        // Fallback for unusual audio streams (e.g. corrupted audio track) -> video-only H.264
        if (exitCode !== 0) {
          safeUnlink(ffmpeg, outputName);
          exitCode = runFfmpegArgs(ffmpeg, [
            '-i',
            inputName,
            '-map',
            '0:v:0',
            '-an',
            '-c:v',
            'libx264',
            '-preset',
            'ultrafast',
            '-crf',
            '26',
            '-pix_fmt',
            'yuv420p',
            '-vf',
            "scale='trunc(min(960,iw)/2)*2':-2:flags=fast_bilinear",
            '-movflags',
            '+faststart',
            outputName,
          ]);
        }
      }

      if (exitCode !== 0) {
        self.postMessage({
          id,
          type: 'error',
          message: `FFmpeg exited with code ${exitCode}`,
          logs: recentLogs.slice(-8).join('\n'),
        });
        return;
      }

      const outData = ffmpeg.FS.readFile(outputName);
      if (!outData || outData.byteLength < 64) {
        self.postMessage({
          id,
          type: 'error',
          message: 'Output MP4 is empty',
          logs: recentLogs.slice(-8).join('\n'),
        });
        return;
      }

      // Copy into a clean transferable ArrayBuffer so worker WASM memory stays detached
      const outputCopy = new Uint8Array(outData.byteLength);
      outputCopy.set(outData);

      self.postMessage(
        {
          id,
          type: 'done',
          outputBytes: outputCopy,
        },
        [outputCopy.buffer],
      );
    } finally {
      safeUnlink(ffmpeg, inputName);
      safeUnlink(ffmpeg, outputName);
    }
  } catch (err) {
    self.postMessage({
      id,
      type: 'error',
      message: err instanceof Error ? err.message : String(err),
      logs: recentLogs.slice(-8).join('\n'),
    });
  }
};
