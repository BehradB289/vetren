import {
  chooseTranscodeStrategy,
  detectCodecHintsFromBytes,
  detectVideoContainerFromBytes,
  getLowerExtension,
} from './videoFormat';

export type TranscodeStage = 'loading-engine' | 'remuxing' | 'transcoding';

export interface TranscodeStatusUpdate {
  stage: TranscodeStage;
  progress: number | null;
}

export interface ConvertVideoOptions {
  bytes: Uint8Array;
  filename: string;
  cacheKey?: string;
  hadAudioOnly?: boolean;
  signal?: AbortSignal;
  onStatus?: (status: TranscodeStatusUpdate) => void;
}

export interface ConvertVideoResult {
  blob: Blob;
  method: 'cache' | 'remux' | 'transcode';
}

const MAX_CACHE_ENTRIES = 5;
const convertedVideoCache = new Map<string, Blob>();

function setCachedBlob(key: string, blob: Blob): void {
  if (convertedVideoCache.has(key)) {
    convertedVideoCache.delete(key);
  }
  convertedVideoCache.set(key, blob);
  while (convertedVideoCache.size > MAX_CACHE_ENTRIES) {
    const oldestKey = convertedVideoCache.keys().next().value;
    if (oldestKey !== undefined) {
      convertedVideoCache.delete(oldestKey);
    }
  }
}

export function getCachedConvertedVideo(cacheKey: string): Blob | null {
  return convertedVideoCache.get(cacheKey) ?? null;
}

/**
 * Builds an ordered list of base URLs for loading single-threaded `@ffmpeg/core`:
 * 1. Same-origin bundled `/vetren/ffmpeg/` (works offline, on GitHub Pages, and inside iframes)
 * 2. jsDelivr CDN fallback
 */
function getCoreBaseUrls(): string[] {
  const base = import.meta.env?.BASE_URL ?? '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const urls: string[] = [];
  if (typeof window !== 'undefined' && window.location?.origin) {
    urls.push(`${window.location.origin}${normalizedBase}ffmpeg/`);
  }
  urls.push('https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.10/dist/esm/');
  return urls;
}

/**
 * Verifies with an offscreen HTML5 `<video>` element whether a generated Blob
 * actually decodes a visible video track (`videoWidth > 0`) in the current browser.
 * Catches remuxed HEVC/H.265 or 10-bit H.264 files that open as audio-only.
 */
export function probePlayableVideoBlob(
  blob: Blob,
  timeoutMs = 7000,
): Promise<{ playable: boolean; hasVideoTrack: boolean; duration: number }> {
  return new Promise((resolve) => {
    if (typeof document === 'undefined') {
      resolve({ playable: true, hasVideoTrack: true, duration: 0 });
      return;
    }

    const url = URL.createObjectURL(blob);
    const video = document.createElement('video');
    video.muted = true;
    video.playsInline = true;
    video.preload = 'metadata';

    let settled = false;
    const finish = (result: {
      playable: boolean;
      hasVideoTrack: boolean;
      duration: number;
    }) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      video.removeAttribute('src');
      video.load();
      URL.revokeObjectURL(url);
      resolve(result);
    };

    const timer = window.setTimeout(() => {
      finish({ playable: false, hasVideoTrack: false, duration: 0 });
    }, timeoutMs);

    video.onloadedmetadata = () => {
      finish({
        playable: true,
        hasVideoTrack: video.videoWidth > 0 && video.videoHeight > 0,
        duration: Number.isFinite(video.duration) ? video.duration : 0,
      });
    };

    video.onerror = () => {
      finish({ playable: false, hasVideoTrack: false, duration: 0 });
    };

    video.src = url;
  });
}

let sharedWorker: Worker | null = null;
let jobCounter = 1;

function getOrCreateWorker(): Worker {
  if (!sharedWorker) {
    sharedWorker = new Worker(
      new URL('../workers/ffmpegTranscoder.worker.ts', import.meta.url),
      { type: 'module' },
    );
  }
  return sharedWorker;
}

function resetWorker(): void {
  if (sharedWorker) {
    sharedWorker.terminate();
    sharedWorker = null;
  }
}

function runWorkerJob(
  mode: 'remux' | 'transcode',
  inputBytes: Uint8Array,
  inputExt: string,
  signal: AbortSignal | undefined,
  onStatus: ((status: TranscodeStatusUpdate) => void) | undefined,
): Promise<Uint8Array<ArrayBuffer>> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Video conversion aborted', 'AbortError'));
      return;
    }

    const worker = getOrCreateWorker();
    const id = ++jobCounter;
    let currentStage: TranscodeStage =
      mode === 'remux' ? 'remuxing' : 'transcoding';

    const cleanup = () => {
      worker.removeEventListener('message', onMessage);
      worker.removeEventListener('error', onError);
      signal?.removeEventListener('abort', onAbort);
    };

    const onAbort = () => {
      cleanup();
      // Terminate worker immediately so WASM stops consuming CPU
      resetWorker();
      reject(new DOMException('Video conversion aborted', 'AbortError'));
    };

    const onError = (err: ErrorEvent) => {
      cleanup();
      resetWorker();
      reject(new Error(err.message || 'FFmpeg worker crashed'));
    };

    const onMessage = (event: MessageEvent) => {
      const data = event.data;
      if (!data || data.id !== id) return;

      if (data.type === 'stage') {
        currentStage = data.stage as TranscodeStage;
        onStatus?.({ stage: currentStage, progress: null });
        return;
      }

      if (data.type === 'progress') {
        onStatus?.({
          stage: currentStage,
          progress: typeof data.progress === 'number' ? data.progress : null,
        });
        return;
      }

      if (data.type === 'done') {
        cleanup();
        const bytes = data.outputBytes as Uint8Array<ArrayBuffer>;
        resolve(bytes);
        return;
      }

      if (data.type === 'error') {
        cleanup();
        reject(new Error(data.message || 'FFmpeg conversion failed'));
      }
    };

    worker.addEventListener('message', onMessage);
    worker.addEventListener('error', onError);
    signal?.addEventListener('abort', onAbort, { once: true });

    // Send a copy so caller retains original bytes if Step 3A remux falls back to Step 3B transcode
    const payloadBytes = new Uint8Array(inputBytes.byteLength);
    payloadBytes.set(inputBytes);

    worker.postMessage(
      {
        id,
        type: 'convert',
        mode,
        inputBytes: payloadBytes,
        inputExt,
        coreBaseUrls: getCoreBaseUrls(),
      },
      [payloadBytes.buffer],
    );
  });
}

/**
 * Converts any unsupported video container or codec (H.265/HEVC 8-bit & 10-bit,
 * H.264 10-bit, MKV, M4V, MOV, AVI, WMV, FLV, MPEG-TS, AC-3/DTS audio, etc.)
 * into a 100%-universally-playable faststart H.264 + AAC MP4 Blob right in the browser.
 *
 * Uses a smart 2-step strategy:
 * 1. Fast stream-copy remux (~1-3s) when the video codec may already be browser-compatible
 *    (verified via offscreen `<video>` probe to guarantee `videoWidth > 0`).
 * 2. Automatic full H.264 `yuv420p` + AAC software transcode when the codec itself
 *    is not natively decodable by the browser.
 */
export async function convertVideoForBrowser(
  options: ConvertVideoOptions,
): Promise<ConvertVideoResult> {
  const { bytes, filename, cacheKey, hadAudioOnly = false, signal, onStatus } =
    options;

  if (cacheKey) {
    const cached = getCachedConvertedVideo(cacheKey);
    if (cached) {
      return { blob: cached, method: 'cache' };
    }
  }

  const container = detectVideoContainerFromBytes(bytes);
  const hints = detectCodecHintsFromBytes(bytes);
  const strategy = chooseTranscodeStrategy(container, hints, hadAudioOnly);
  const inputExt = getLowerExtension(filename).replace(/^\./, '') || container;

  if (strategy === 'remux-then-transcode') {
    try {
      const remuxedBytes = await runWorkerJob(
        'remux',
        bytes,
        inputExt,
        signal,
        onStatus,
      );
      if (signal?.aborted) {
        throw new DOMException('Video conversion aborted', 'AbortError');
      }
      const remuxBlob = new Blob([remuxedBytes], { type: 'video/mp4' });
      const probe = await probePlayableVideoBlob(remuxBlob);
      if (probe.playable && probe.hasVideoTrack) {
        if (cacheKey) setCachedBlob(cacheKey, remuxBlob);
        return { blob: remuxBlob, method: 'remux' };
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        throw err;
      }
      // Fall through to universal H.264 transcode
    }
  }

  const transcodedBytes = await runWorkerJob(
    'transcode',
    bytes,
    inputExt,
    signal,
    onStatus,
  );
  if (signal?.aborted) {
    throw new DOMException('Video conversion aborted', 'AbortError');
  }

  const transcodedBlob = new Blob([transcodedBytes], { type: 'video/mp4' });
  if (cacheKey) setCachedBlob(cacheKey, transcodedBlob);
  return { blob: transcodedBlob, method: 'transcode' };
}
