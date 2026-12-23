import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Film,
  Gauge,
  Loader2,
  RotateCcw,
  Sparkles,
  Upload,
  Volume2,
  X,
} from 'lucide-react';
import type { ProjectThemeConfig } from '../../types/project';
import {
  detectCodecHintsFromBytes,
  detectVideoContainerFromBytes,
  getDisplayExtensionBadge,
  inferPlayableMimeType,
  isEmptyOrTruncatedVideoBytes,
} from '../../utils/videoFormat';
import {
  convertVideoForBrowser,
  getCachedConvertedVideo,
  type TranscodeStage,
} from '../../utils/videoTranscoder';

interface UniversalVideoPlayerProps {
  videoUrls: string[];
  localFile?: File | null;
  posterUrl?: string | null;
  projectTitle: string;
  theme?: ProjectThemeConfig;
  autoPlay?: boolean;
  pausedExternal?: boolean;
  onClearLocalFile?: () => void;
  onSelectLocalFile?: (file: File) => void;
}

type PlayerMode =
  | 'direct'
  | 'fetching-blob'
  | 'blob'
  | 'transcoding'
  | 'transcoded'
  | 'error';

const PLAYBACK_RATES = [1, 1.25, 1.5, 2] as const;

function toPersianDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
}

function getTranscodeStageLabel(
  stage: TranscodeStage,
  progress: number | null,
): string {
  if (stage === 'loading-engine') {
    return 'در حال آماده‌سازی موتور پخش همه‌فرمت در مرورگر...';
  }
  if (stage === 'remuxing') {
    return progress !== null && progress > 0
      ? `در حال بازبسته‌بندی سریع ویدیو برای پخش روان... ${toPersianDigits(progress)}٪`
      : 'در حال بازبسته‌بندی سریع ویدیو برای سازگاری با مرورگر...';
  }
  return progress !== null && progress > 0
    ? `در حال تبدیل خودکار کدک ویدیو برای مرورگر... ${toPersianDigits(progress)}٪`
    : 'در حال تبدیل خودکار کدک ویدیو به نسخه سازگار (H.264)...';
}

function makeCacheKey(url: string, localFile?: File | null): string {
  if (localFile) {
    return `local:${localFile.name}:${localFile.size}:${localFile.lastModified}`;
  }
  return `url:${url}`;
}

/**
 * Universal, HandBrake-resilient HTML5 + In-Browser FFmpeg WASM Video Player.
 * - Tier 1: Zero-overhead direct HTML5 `<video>` streaming.
 * - Tier 2: Magic-byte & codec FourCC inspection + Blob MIME normalization (fixes
 *   non-Web-Optimized HandBrake files, `.m4v`/`.mkv`/`.mov` MIME mismatches, and broken Range hosts).
 * - Tier 3: Automatic client-side single-threaded FFmpeg WASM engine (no SharedArrayBuffer
 *   or server required; works on GitHub Pages) that performs fast stream-copy remux first
 *   and escalates to universal H.264 8-bit `yuv420p` + AAC `+faststart` MP4 whenever the
 *   browser cannot decode the codec (H.265/HEVC 8/10-bit, H.264 10-bit, AVI, WMV, FLV,
 *   MPEG-4/Xvid, AC-3/DTS audio, or audio-only black-screen tracks).
 */
export function UniversalVideoPlayer({
  videoUrls,
  localFile,
  posterUrl,
  projectTitle,
  theme,
  autoPlay = false,
  pausedExternal = false,
  onClearLocalFile,
  onSelectLocalFile,
}: UniversalVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const blobUrlRef = useRef<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const rawBufferRef = useRef<Uint8Array<ArrayBuffer> | null>(null);
  const transcodeAttemptedRef = useRef<boolean>(false);
  const autoPlayTriggeredRef = useRef<string>('');

  const [candidateIndex, setCandidateIndex] = useState(0);
  const [mode, setMode] = useState<PlayerMode>('direct');
  const [activeSrc, setActiveSrc] = useState<string>('');
  const [isBuffering, setIsBuffering] = useState(true);
  const [autoMutedFallback, setAutoMutedFallback] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState<number | null>(null);
  const [transcodeStage, setTranscodeStage] =
    useState<TranscodeStage>('loading-engine');
  const [transcodeProgress, setTranscodeProgress] = useState<number | null>(
    null,
  );
  const [transcodeMethod, setTranscodeMethod] = useState<
    'cache' | 'remux' | 'transcode' | null
  >(null);
  const [errorDetail, setErrorDetail] = useState<string | null>(null);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [retryCounter, setRetryCounter] = useState(0);

  const currentUrl = videoUrls[candidateIndex] ?? '';
  const sourceLabel = localFile?.name || currentUrl;
  const formatBadge = getDisplayExtensionBadge(sourceLabel);

  const cleanupResources = useCallback(() => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    if (blobUrlRef.current) {
      URL.revokeObjectURL(blobUrlRef.current);
      blobUrlRef.current = null;
    }
  }, []);

  const runUniversalTranscode = useCallback(
    async (
      bytes: Uint8Array<ArrayBuffer>,
      filename: string,
      cacheKey: string,
      hadAudioOnly: boolean,
    ) => {
      transcodeAttemptedRef.current = true;
      cleanupResources();
      const controller = new AbortController();
      abortRef.current = controller;

      setMode('transcoding');
      setIsBuffering(true);
      setTranscodeStage('loading-engine');
      setTranscodeProgress(null);
      setErrorDetail(null);

      try {
        const result = await convertVideoForBrowser({
          bytes,
          filename,
          cacheKey,
          hadAudioOnly,
          signal: controller.signal,
          onStatus: ({ stage, progress }) => {
            if (controller.signal.aborted) return;
            setTranscodeStage(stage);
            if (progress !== null) {
              setTranscodeProgress(progress);
            } else if (stage === 'remuxing' || stage === 'transcoding') {
              setTranscodeProgress(null);
            }
          },
        });

        if (controller.signal.aborted) return;

        const objectUrl = URL.createObjectURL(result.blob);
        blobUrlRef.current = objectUrl;
        setTranscodeMethod(result.method);
        setTranscodeProgress(100);
        setActiveSrc(objectUrl);
        setMode('transcoded');
        setIsBuffering(true);
      } catch (err) {
        if (controller.signal.aborted) return;
        if (err instanceof DOMException && err.name === 'AbortError') return;

        if (!localFile && candidateIndex + 1 < videoUrls.length) {
          setCandidateIndex((prev) => prev + 1);
          return;
        }

        setMode('error');
        setIsBuffering(false);
        setErrorDetail(
          'تبدیل و پخش خودکار این فایل ویدیو در مرورگر کامل نشد. ممکن است فایل ناقص یا آسیب‌دیده باشد؛ می‌توانید فایل اصلی را مستقیم دانلود کرده یا فایل ویدیوی دیگری انتخاب نمایید.',
        );
      }
    },
    [candidateIndex, cleanupResources, localFile, videoUrls.length],
  );

  const inspectAndRouteBuffer = useCallback(
    async (
      buffer: Uint8Array<ArrayBuffer>,
      filenameOrUrl: string,
      cacheKey: string,
      hadAudioOnly: boolean,
      allowNextCandidate: boolean,
    ) => {
      rawBufferRef.current = buffer;

      if (isEmptyOrTruncatedVideoBytes(buffer.byteLength)) {
        if (allowNextCandidate && candidateIndex + 1 < videoUrls.length) {
          setCandidateIndex((prev) => prev + 1);
          return;
        }
        setMode('error');
        setIsBuffering(false);
        setErrorDetail(
          `فایل ویدیوی ثبت‌شده خالی یا ناقص است (حجم فایل تنها ${toPersianDigits(buffer.byteLength)} بایت است). لطفاً فایل واقعی ویدیو را در پوشه پروژه قرار دهید یا از دکمه زیر یک ویدیو از دستگاه خود انتخاب کنید.`,
        );
        return;
      }

      const container = detectVideoContainerFromBytes(buffer);
      if (container === 'git-lfs-pointer') {
        setMode('error');
        setIsBuffering(false);
        setErrorDetail(
          'این ویدیو به‌صورت Git LFS Pointer ذخیره شده است و خود فایل ویدیو در هاست موجود نیست. لطفاً ویدیو را بدون Git LFS (یا زیر ۱۰۰ مگابایت) آپلود کنید.',
        );
        return;
      }
      if (container === 'html-fallback') {
        if (allowNextCandidate && candidateIndex + 1 < videoUrls.length) {
          setCandidateIndex((prev) => prev + 1);
          return;
        }
        setMode('error');
        setIsBuffering(false);
        setErrorDetail('مسیر فایل ویدیو در هاست یافت نشد.');
        return;
      }
      if (container === 'zip-archive') {
        setMode('error');
        setIsBuffering(false);
        setErrorDetail(
          'این فایل در واقع یک فایل فشرده یا پاورپوینت (PPTX/ZIP) است که با پسوند ویدیو ذخیره شده و قابل پخش به‌عنوان ویدیو نیست.',
        );
        return;
      }
      if (container === 'pdf-document') {
        setMode('error');
        setIsBuffering(false);
        setErrorDetail(
          'این فایل یک سند PDF است که با پسوند ویدیو ذخیره شده و قابل پخش به‌عنوان ویدیو نیست.',
        );
        return;
      }

      // If audio-only already occurred OR the container/codec clearly needs FFmpeg
      // (AVI, WMV, FLV, MPEG-TS/PS, HEVC/H.265, MPEG-4/Xvid), skip failing native Blob
      // and invoke our in-browser universal transcoder directly.
      const hints = detectCodecHintsFromBytes(buffer);
      const needsImmediateTranscode =
        hadAudioOnly ||
        container === 'avi' ||
        container === 'wmv' ||
        container === 'flv' ||
        container === 'mpegts' ||
        container === 'mpegps' ||
        (hints.hasHevc && !hints.hasAvc) ||
        (hints.hasMpeg4 && !hints.hasAvc);

      if (needsImmediateTranscode) {
        await runUniversalTranscode(
          buffer,
          filenameOrUrl,
          cacheKey,
          hadAudioOnly,
        );
        return;
      }

      const mime = inferPlayableMimeType(filenameOrUrl, buffer);
      const blob = new Blob([buffer], { type: mime });
      const objectUrl = URL.createObjectURL(blob);
      blobUrlRef.current = objectUrl;
      setDownloadProgress(100);
      setActiveSrc(objectUrl);
      setMode('blob');
      setIsBuffering(true);
    },
    [candidateIndex, runUniversalTranscode, videoUrls.length],
  );

  const startBlobRecovery = useCallback(
    async (targetUrl: string, hadAudioOnly = false) => {
      if (!targetUrl) return;
      const cacheKey = makeCacheKey(targetUrl, null);

      // Instant hit if already converted earlier in this session
      const cached = getCachedConvertedVideo(cacheKey);
      if (cached) {
        cleanupResources();
        const objectUrl = URL.createObjectURL(cached);
        blobUrlRef.current = objectUrl;
        setTranscodeMethod('cache');
        setActiveSrc(objectUrl);
        setMode('transcoded');
        setIsBuffering(true);
        return;
      }

      // If we already fetched the bytes for this candidate, skip re-downloading!
      if (rawBufferRef.current && hadAudioOnly && !transcodeAttemptedRef.current) {
        await runUniversalTranscode(
          rawBufferRef.current,
          targetUrl,
          cacheKey,
          true,
        );
        return;
      }

      cleanupResources();
      const controller = new AbortController();
      abortRef.current = controller;

      setMode('fetching-blob');
      setIsBuffering(true);
      setDownloadProgress(0);
      setErrorDetail(null);

      try {
        const response = await fetch(targetUrl, { signal: controller.signal });
        if (!response.ok) {
          throw new Error('فایل ویدیو از سرور دریافت نشد.');
        }

        const contentLengthHeader = response.headers.get('content-length');
        const totalBytes = contentLengthHeader
          ? Number.parseInt(contentLengthHeader, 10)
          : 0;

        let buffer: Uint8Array<ArrayBuffer>;
        if (response.body && typeof response.body.getReader === 'function') {
          const reader = response.body.getReader();
          const chunks: Uint8Array[] = [];
          let received = 0;

          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            if (value) {
              chunks.push(value);
              received += value.byteLength;
              if (totalBytes > 0) {
                setDownloadProgress(
                  Math.min(99, Math.round((received / totalBytes) * 100)),
                );
              }
            }
          }

          buffer = new Uint8Array(received);
          let offset = 0;
          for (const chunk of chunks) {
            buffer.set(chunk, offset);
            offset += chunk.byteLength;
          }
        } else {
          buffer = new Uint8Array(await response.arrayBuffer());
        }

        if (controller.signal.aborted) return;

        await inspectAndRouteBuffer(
          buffer,
          targetUrl,
          cacheKey,
          hadAudioOnly,
          true,
        );
      } catch (err) {
        if (controller.signal.aborted) return;
        if (candidateIndex + 1 < videoUrls.length) {
          setCandidateIndex((prev) => prev + 1);
          return;
        }
        setMode('error');
        setIsBuffering(false);
        setErrorDetail(
          err instanceof Error
            ? err.message
            : 'بارگذاری ویدیو با مشکل شبکه مواجه شد.',
        );
      }
    },
    [
      candidateIndex,
      cleanupResources,
      inspectAndRouteBuffer,
      runUniversalTranscode,
      videoUrls.length,
    ],
  );

  // Reset when project source list, localFile, or retryCounter changes
  useEffect(() => {
    cleanupResources();
    rawBufferRef.current = null;
    transcodeAttemptedRef.current = false;
    setCandidateIndex(0);
    setErrorDetail(null);
    setDownloadProgress(null);
    setTranscodeProgress(null);
    setTranscodeMethod(null);
    setPlaybackRate(1);

    if (localFile) {
      let cancelled = false;
      const cacheKey = makeCacheKey('', localFile);
      const cached = getCachedConvertedVideo(cacheKey);
      if (cached) {
        const objectUrl = URL.createObjectURL(cached);
        blobUrlRef.current = objectUrl;
        setTranscodeMethod('cache');
        setActiveSrc(objectUrl);
        setMode('transcoded');
        setIsBuffering(true);
        return cleanupResources;
      }

      setIsBuffering(true);
      setMode('fetching-blob');

      (async () => {
        try {
          const bytes = new Uint8Array(await localFile.arrayBuffer());
          if (cancelled) return;
          await inspectAndRouteBuffer(
            bytes,
            localFile.name,
            cacheKey,
            false,
            false,
          );
        } catch {
          if (cancelled) return;
          const objectUrl = URL.createObjectURL(localFile);
          blobUrlRef.current = objectUrl;
          setActiveSrc(objectUrl);
          setMode('blob');
        }
      })();

      return () => {
        cancelled = true;
        cleanupResources();
      };
    }

    const firstUrl = videoUrls[0];
    if (firstUrl) {
      const cacheKey = makeCacheKey(firstUrl, null);
      const cached = getCachedConvertedVideo(cacheKey);
      if (cached) {
        const objectUrl = URL.createObjectURL(cached);
        blobUrlRef.current = objectUrl;
        setTranscodeMethod('cache');
        setActiveSrc(objectUrl);
        setMode('transcoded');
        setIsBuffering(true);
      } else {
        setMode('direct');
        setActiveSrc(firstUrl);
        setIsBuffering(true);
      }
    }

    return cleanupResources;
  }, [
    videoUrls,
    localFile,
    retryCounter,
    cleanupResources,
    inspectAndRouteBuffer,
  ]);

  // Switch candidate URL when candidateIndex advances
  useEffect(() => {
    if (localFile || candidateIndex === 0) return;
    const nextUrl = videoUrls[candidateIndex];
    if (!nextUrl) return;
    cleanupResources();
    rawBufferRef.current = null;
    transcodeAttemptedRef.current = false;
    setErrorDetail(null);
    setDownloadProgress(null);
    setTranscodeProgress(null);
    setTranscodeMethod(null);

    const cacheKey = makeCacheKey(nextUrl, null);
    const cached = getCachedConvertedVideo(cacheKey);
    if (cached) {
      const objectUrl = URL.createObjectURL(cached);
      blobUrlRef.current = objectUrl;
      setTranscodeMethod('cache');
      setActiveSrc(objectUrl);
      setMode('transcoded');
      setIsBuffering(true);
      return;
    }

    setMode('direct');
    setActiveSrc(nextUrl);
    setIsBuffering(true);
  }, [candidateIndex, videoUrls, localFile, cleanupResources]);

  // If a 5-minute non-Web-Optimized HandBrake video stalls at readyState === 0
  // for >10s in direct stream mode, automatically trigger Blob/FFmpeg recovery.
  useEffect(() => {
    if (mode !== 'direct' || !currentUrl || localFile) return;
    const stallTimer = window.setTimeout(() => {
      const el = videoRef.current;
      if (el && el.readyState === 0) {
        startBlobRecovery(currentUrl, false);
      }
    }, 10000);
    return () => window.clearTimeout(stallTimer);
  }, [mode, currentUrl, localFile, startBlobRecovery]);

  const handleVideoError = () => {
    if (mode === 'direct' && currentUrl && !localFile) {
      startBlobRecovery(currentUrl, false);
      return;
    }

    if (
      mode === 'blob' &&
      rawBufferRef.current &&
      !transcodeAttemptedRef.current
    ) {
      const cacheKey = makeCacheKey(currentUrl, localFile);
      runUniversalTranscode(
        rawBufferRef.current,
        sourceLabel,
        cacheKey,
        false,
      );
      return;
    }

    if (!localFile && candidateIndex + 1 < videoUrls.length) {
      setCandidateIndex((prev) => prev + 1);
      return;
    }

    setMode('error');
    setIsBuffering(false);
    setErrorDetail(
      'پخش این فایل ویدیو حتی پس از تبدیل خودکار نیز ممکن نشد. ممکن است فایل آسیب‌دیده باشد؛ می‌توانید فایل اصلی را مستقیم دانلود نمایید.',
    );
  };

  const handleLoadedMetadata = () => {
    const el = videoRef.current;
    if (!el) return;
    el.playbackRate = playbackRate;

    // Classic H.265/HEVC or 10-bit H.264 symptom: browser decodes audio track
    // (`duration > 0`) while video picture fails (`videoWidth === 0`).
    // Automatically convert in-browser so the user gets full video + audio!
    if (
      el.videoWidth === 0 &&
      el.duration > 0 &&
      mode !== 'transcoded' &&
      !transcodeAttemptedRef.current
    ) {
      el.pause();
      if (rawBufferRef.current) {
        const cacheKey = makeCacheKey(currentUrl, localFile);
        runUniversalTranscode(
          rawBufferRef.current,
          sourceLabel,
          cacheKey,
          true,
        );
      } else if (currentUrl && !localFile) {
        startBlobRecovery(currentUrl, true);
      }
      return;
    }

    setIsBuffering(false);
    if (mode === 'transcoded' && el.videoWidth > 0) {
      // Free original raw bytes once converted video plays cleanly
      rawBufferRef.current = null;
    }
  };

  useEffect(() => {
    if (pausedExternal && videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
    }
  }, [pausedExternal]);

  const tryAutoPlay = useCallback(() => {
    if (!autoPlay || pausedExternal) return;
    const el = videoRef.current;
    if (!el || !activeSrc) return;
    const triggerKey = `${activeSrc}-${retryCounter}`;
    if (autoPlayTriggeredRef.current === triggerKey) return;
    autoPlayTriggeredRef.current = triggerKey;

    el.play()
      .then(() => {
        setAutoMutedFallback(false);
      })
      .catch(() => {
        if (!videoRef.current) return;
        videoRef.current.muted = true;
        setAutoMutedFallback(true);
        videoRef.current.play().catch(() => {
          // User can press play manually if autoplay is strictly blocked
        });
      });
  }, [autoPlay, pausedExternal, activeSrc, retryCounter]);

  const handleUnmuteAutoPlay = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = false;
    setAutoMutedFallback(false);
    if (el.paused) {
      el.play().catch(() => {
        // ignore
      });
    }
  };

  const handleCyclePlaybackRate = () => {
    const idx = PLAYBACK_RATES.indexOf(
      playbackRate as (typeof PLAYBACK_RATES)[number],
    );
    const next = PLAYBACK_RATES[(idx + 1) % PLAYBACK_RATES.length];
    setPlaybackRate(next);
    if (videoRef.current) {
      videoRef.current.playbackRate = next;
    }
  };

  const rimGradient =
    theme?.rimGradient ??
    'linear-gradient(90deg, transparent 4%, #06B6D4 24%, #38BDF8 52%, #3B82F6 78%, transparent 96%)';
  const badgeClass =
    theme?.badgeClass ??
    'border-cyan-400/35 bg-cyan-500/14 text-cyan-200';
  const videoEmptyClass =
    theme?.videoEmptyClass ??
    'border-cyan-400/25 bg-gradient-to-b from-[#0D1424] to-[#060911]';
  const videoIconBoxClass =
    theme?.videoIconBoxClass ??
    'border-cyan-400/35 bg-cyan-500/14 text-cyan-300';

  if (mode === 'error') {
    return (
      <div
        data-testid="video-recovery-error"
        className={`relative flex min-h-[240px] sm:aspect-video w-full flex-col items-center justify-center gap-3.5 overflow-hidden rounded-xl border px-4 py-6 sm:p-6 text-center ${videoEmptyClass}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
          style={{ background: rimGradient }}
        />
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${videoIconBoxClass}`}
        >
          <AlertTriangle size={22} aria-hidden="true" />
        </div>
        <div className="max-w-lg space-y-1.5">
          <p className="text-xs sm:text-sm font-bold text-white">
            پخش این فایل ویدیو امکان‌پذیر نبود
          </p>
          <p className="text-[11px] sm:text-xs leading-relaxed text-slate-300/85">
            {errorDetail}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setRetryCounter((prev) => prev + 1)}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-white/[0.14]"
          >
            <RotateCcw size={13} aria-hidden="true" />
            <span>تلاش مجدد</span>
          </button>
          {onSelectLocalFile && (
            <label className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2 text-xs font-medium text-slate-100 transition-colors hover:bg-white/[0.14]">
              <Upload size={13} aria-hidden="true" />
              <span>انتخاب ویدیو از دستگاه</span>
              <input
                type="file"
                accept="video/*,.mp4,.m4v,.mkv,.webm,.mov,.ogv,.avi,.3gp,.wmv,.flv,.ts,.m2ts,.mpg,.mpeg"
                className="sr-only"
                onChange={(event) => {
                  const picked = event.target.files?.[0] ?? null;
                  if (picked) onSelectLocalFile(picked);
                  event.target.value = '';
                }}
              />
            </label>
          )}
          {currentUrl && !localFile && (
            <a
              href={currentUrl}
              download
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${badgeClass}`}
            >
              <Download size={14} aria-hidden="true" />
              <span>دانلود مستقیم ({formatBadge})</span>
            </a>
          )}
          {localFile && onClearLocalFile && (
            <button
              type="button"
              onClick={onClearLocalFile}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-white/[0.12]"
            >
              <X size={13} aria-hidden="true" />
              <span>بستن پیش‌نمایش</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  const showOverlay =
    isBuffering || mode === 'fetching-blob' || mode === 'transcoding';
  const activeProgress =
    mode === 'transcoding'
      ? transcodeProgress
      : mode === 'fetching-blob'
        ? downloadProgress
        : null;

  return (
    <div
      data-testid="universal-video-player"
      data-player-mode={mode}
      className="flex flex-col overflow-hidden rounded-xl border border-white/[0.1] bg-[#04060B]"
    >
      {/* Top Signature Rim */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full shrink-0"
        style={{ background: rimGradient }}
      />

      {/* Adaptive Video Viewport (Supports 16:9, 4:3, 1:1, and 9:16 Portrait cleanly) */}
      <div className="relative flex aspect-video max-h-[68vh] w-full items-center justify-center bg-black">
        {mode !== 'fetching-blob' && mode !== 'transcoding' && activeSrc && (
          <video
            key={`${activeSrc}-${retryCounter}`}
            ref={videoRef}
            src={activeSrc}
            controls
            playsInline
            preload={autoPlay ? 'auto' : 'metadata'}
            poster={posterUrl ?? undefined}
            aria-label={`پخش ویدیوی ${projectTitle}`}
            onLoadedMetadata={handleLoadedMetadata}
            onCanPlay={() => {
              setIsBuffering(false);
              tryAutoPlay();
            }}
            onWaiting={() => setIsBuffering(true)}
            onPlaying={() => setIsBuffering(false)}
            onVolumeChange={() => {
              if (videoRef.current && !videoRef.current.muted) {
                setAutoMutedFallback(false);
              }
            }}
            onError={handleVideoError}
            className="h-full w-full bg-black object-contain"
          />
        )}

        {autoMutedFallback && !showOverlay && (
          <button
            type="button"
            onClick={handleUnmuteAutoPlay}
            className="absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-xl border border-amber-400/50 bg-black/75 px-3 py-1.5 text-xs font-bold text-amber-200 shadow-[0_8px_24px_rgba(0,0,0,0.6)] backdrop-blur-md transition-all hover:border-amber-300 hover:bg-amber-500/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <Volume2 size={14} aria-hidden="true" />
            <span>وصل صدا</span>
          </button>
        )}

        {/* Buffering / Download / Universal In-Browser Transcoding Overlay */}
        {showOverlay && (
          <div
            data-testid={
              mode === 'transcoding'
                ? 'video-transcoding-overlay'
                : 'video-loading-overlay'
            }
            className={`absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/75 px-4 text-center backdrop-blur-[3px] ${
              mode === 'transcoding' ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06]">
              <Loader2
                size={24}
                className="animate-spin text-white"
                aria-hidden="true"
              />
            </div>

            <div className="max-w-md space-y-1">
              <p className="text-xs sm:text-sm font-semibold text-white">
                {mode === 'transcoding'
                  ? getTranscodeStageLabel(transcodeStage, transcodeProgress)
                  : mode === 'fetching-blob'
                    ? downloadProgress !== null && downloadProgress > 0
                      ? `در حال دریافت کامل ویدیو برای پخش روان... ${toPersianDigits(downloadProgress)}٪`
                      : 'در حال بهینه‌سازی و آماده‌سازی ویدیو برای مرورگر...'
                    : 'در حال بارگذاری ویدیو...'}
              </p>
              {mode === 'transcoding' && (
                <p className="text-[11px] leading-relaxed text-slate-300/80">
                  کدک این ویدیو به‌صورت خودکار در مرورگر به فرمت استاندارد تبدیل می‌شود تا بدون نیاز به برنامه جانبی پخش شود.
                </p>
              )}
            </div>

            {activeProgress !== null && activeProgress > 0 && (
              <div className="h-1.5 w-52 max-w-full overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full transition-all duration-200"
                  style={{
                    width: `${activeProgress}%`,
                    background: rimGradient,
                  }}
                />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Sleek Responsive Control Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] bg-[#070B14]/95 px-2.5 py-2 sm:px-3.5">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.04] px-2 py-1 font-mono text-[10px] sm:text-[11px] font-semibold text-slate-200">
            <Film size={12} aria-hidden="true" />
            <span>{formatBadge}</span>
          </span>
          {mode === 'blob' && !localFile && (
            <span className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-emerald-400/30 bg-emerald-500/12 px-2 py-1 text-[10.5px] font-medium text-emerald-200">
              <CheckCircle2 size={11} aria-hidden="true" />
              <span>حالت پخش بهینه‌شده</span>
            </span>
          )}
          {mode === 'transcoded' && (
            <span
              data-testid="video-transcoded-badge"
              className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/35 bg-emerald-500/14 px-2 py-1 text-[10.5px] font-medium text-emerald-200"
            >
              <Sparkles size={11} aria-hidden="true" />
              <span>
                {transcodeMethod === 'remux'
                  ? 'بازبسته‌بندی هوشمند (MP4)'
                  : 'تبدیل خودکار (H.264)'}
              </span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={handleCyclePlaybackRate}
            aria-label={`تغییر سرعت پخش (فعلی ${playbackRate} برابر)`}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/[0.12] bg-white/[0.04] px-2.5 text-[11px] font-semibold text-slate-200 transition-colors hover:bg-white/[0.1] hover:text-white"
          >
            <Gauge size={13} aria-hidden="true" />
            <span dir="ltr" className="font-mono">
              {playbackRate}x
            </span>
          </button>

          {mode === 'transcoded' && activeSrc && (
            <a
              href={activeSrc}
              download="demo-web.mp4"
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-emerald-400/35 bg-emerald-500/14 px-2.5 text-[11px] font-semibold text-emerald-200 whitespace-nowrap transition-colors hover:bg-emerald-500/24"
            >
              <Download size={13} aria-hidden="true" />
              <span className="sm:hidden">MP4 بهینه</span>
              <span className="hidden sm:inline">ذخیره MP4 سازگار</span>
            </a>
          )}

          {currentUrl && !localFile && (
            <a
              href={currentUrl}
              download
              className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 sm:px-3 text-[11px] font-semibold whitespace-nowrap transition-colors ${badgeClass}`}
            >
              <Download size={13} aria-hidden="true" />
              <span className="sm:hidden">دانلود</span>
              <span className="hidden sm:inline">دانلود ویدیو</span>
            </a>
          )}

          {localFile && onClearLocalFile && (
            <button
              type="button"
              onClick={onClearLocalFile}
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-white/[0.12] bg-white/[0.04] px-2.5 text-[11px] font-medium text-slate-300 hover:bg-white/[0.1] hover:text-white"
            >
              <X size={13} aria-hidden="true" />
              <span>بستن</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
