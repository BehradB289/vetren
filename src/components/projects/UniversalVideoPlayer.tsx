import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Download,
  Film,
  Gauge,
  Loader2,
  RotateCcw,
  X,
} from 'lucide-react';
import type { ProjectThemeConfig } from '../../types/project';
import {
  detectVideoContainerFromBytes,
  getDisplayExtensionBadge,
  inferPlayableMimeType,
} from '../../utils/videoFormat';

interface UniversalVideoPlayerProps {
  videoUrls: string[];
  localFile?: File | null;
  posterUrl?: string | null;
  projectTitle: string;
  theme?: ProjectThemeConfig;
  onClearLocalFile?: () => void;
}

type PlayerMode = 'direct' | 'fetching-blob' | 'blob' | 'error';

const PLAYBACK_RATES = [1, 1.25, 1.5, 2] as const;

function toPersianDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
}

/**
 * Universal, HandBrake-resilient HTML5 Video Player.
 * - Supports MP4, M4V, WebM, MKV, MOV, OGV, 3GP, and custom filenames without rigid MIME locks.
 * - Automatically falls back to full Blob-buffer + magic-byte MIME normalization when a
 *   5-minute non-Web-Optimized HandBrake video stalls or a server sends the wrong MIME/Range headers.
 * - Detects Git LFS pointers and audio-only HEVC/H.265 codecs with clear Persian guidance & download.
 */
export function UniversalVideoPlayer({
  videoUrls,
  localFile,
  posterUrl,
  projectTitle,
  theme,
  onClearLocalFile,
}: UniversalVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const blobUrlRef = useRef<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const [candidateIndex, setCandidateIndex] = useState(0);
  const [mode, setMode] = useState<PlayerMode>('direct');
  const [activeSrc, setActiveSrc] = useState<string>('');
  const [isBuffering, setIsBuffering] = useState(true);
  const [downloadProgress, setDownloadProgress] = useState<number | null>(null);
  const [errorDetail, setErrorDetail] = useState<string | null>(null);
  const [audioOnlyWarning, setAudioOnlyWarning] = useState(false);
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

  // Reset when project source list or localFile changes
  useEffect(() => {
    cleanupResources();
    setCandidateIndex(0);
    setErrorDetail(null);
    setAudioOnlyWarning(false);
    setDownloadProgress(null);
    setPlaybackRate(1);

    if (localFile) {
      let cancelled = false;
      setIsBuffering(true);
      setMode('fetching-blob');

      (async () => {
        try {
          const headSlice = new Uint8Array(
            await localFile.slice(0, 64).arrayBuffer(),
          );
          if (cancelled) return;
          const mime = inferPlayableMimeType(localFile.name, headSlice);
          const normalizedBlob = new Blob([localFile], { type: mime });
          const objectUrl = URL.createObjectURL(normalizedBlob);
          blobUrlRef.current = objectUrl;
          setActiveSrc(objectUrl);
          setMode('blob');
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

    if (videoUrls[0]) {
      setMode('direct');
      setActiveSrc(videoUrls[0]);
      setIsBuffering(true);
    }

    return cleanupResources;
  }, [videoUrls, localFile, retryCounter, cleanupResources]);

  // Switch candidate URL when candidateIndex advances
  useEffect(() => {
    if (localFile) return;
    const nextUrl = videoUrls[candidateIndex];
    if (!nextUrl) return;
    cleanupResources();
    setMode('direct');
    setActiveSrc(nextUrl);
    setIsBuffering(true);
    setErrorDetail(null);
    setAudioOnlyWarning(false);
    setDownloadProgress(null);
  }, [candidateIndex, videoUrls, localFile, cleanupResources]);

  const startBlobRecovery = useCallback(
    async (targetUrl: string) => {
      if (!targetUrl) return;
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
          if (candidateIndex + 1 < videoUrls.length) {
            setCandidateIndex((prev) => prev + 1);
            return;
          }
          setMode('error');
          setIsBuffering(false);
          setErrorDetail('مسیر فایل ویدیو در هاست یافت نشد.');
          return;
        }

        const mime = inferPlayableMimeType(targetUrl, buffer);
        const blob = new Blob([buffer], { type: mime });
        const objectUrl = URL.createObjectURL(blob);
        blobUrlRef.current = objectUrl;
        setDownloadProgress(100);
        setActiveSrc(objectUrl);
        setMode('blob');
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
    [candidateIndex, cleanupResources, videoUrls.length],
  );

  // If a 5-minute non-Web-Optimized HandBrake video stalls at readyState === 0
  // for >11s in direct stream mode, automatically trigger Blob-stream recovery
  // so random seeking to the end-of-file moov atom succeeds instantly.
  useEffect(() => {
    if (mode !== 'direct' || !currentUrl || localFile) return;
    const stallTimer = window.setTimeout(() => {
      const el = videoRef.current;
      if (el && el.readyState === 0) {
        startBlobRecovery(currentUrl);
      }
    }, 11000);
    return () => window.clearTimeout(stallTimer);
  }, [mode, currentUrl, localFile, startBlobRecovery]);

  const handleVideoError = () => {
    if (mode === 'direct' && currentUrl && !localFile) {
      startBlobRecovery(currentUrl);
      return;
    }

    if (!localFile && candidateIndex + 1 < videoUrls.length) {
      setCandidateIndex((prev) => prev + 1);
      return;
    }

    setMode('error');
    setIsBuffering(false);
    setErrorDetail(
      'مرورگر نتوانست کدک این فایل ویدیو را رمزگشایی کند (معمولاً در خروجی‌های H.265/HEVC ده-بیتی یا فرمت‌های AVI/WMV رخ می‌دهد). در HandBrake کدک را روی H.264 (x264) و گزینه Web Optimized تنظیم کنید، یا فایل را مستقیم دانلود نمایید.',
    );
  };

  const handleLoadedMetadata = () => {
    setIsBuffering(false);
    const el = videoRef.current;
    if (!el) return;
    el.playbackRate = playbackRate;
    if (el.videoWidth === 0 && el.duration > 0) {
      setAudioOnlyWarning(true);
    } else {
      setAudioOnlyWarning(false);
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
            پخش مستقیم این ویدیو در مرورگر با خطا روبه‌رو شد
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
          {currentUrl && !localFile && (
            <a
              href={currentUrl}
              download
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${badgeClass}`}
            >
              <Download size={14} aria-hidden="true" />
              <span>دانلود مستقیم ویدیو ({formatBadge})</span>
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

  return (
    <div
      data-testid="universal-video-player"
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
        {mode !== 'fetching-blob' && activeSrc && (
          <video
            key={`${activeSrc}-${retryCounter}`}
            ref={videoRef}
            src={activeSrc}
            controls
            playsInline
            preload="metadata"
            poster={posterUrl ?? undefined}
            aria-label={`پخش ویدیوی پروژه ${projectTitle}`}
            onLoadedMetadata={handleLoadedMetadata}
            onCanPlay={() => setIsBuffering(false)}
            onWaiting={() => setIsBuffering(true)}
            onPlaying={() => setIsBuffering(false)}
            onError={handleVideoError}
            className="h-full w-full bg-black object-contain"
          />
        )}

        {/* Buffering / Full Blob-Stream Preparation Overlay */}
        {(isBuffering || mode === 'fetching-blob') && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2.5 bg-black/55 px-4 text-center backdrop-blur-[2px]">
            <Loader2
              size={28}
              className="animate-spin text-white"
              aria-hidden="true"
            />
            <p className="text-xs sm:text-sm font-semibold text-white">
              {mode === 'fetching-blob'
                ? downloadProgress !== null && downloadProgress > 0
                  ? `در حال آماده‌سازی کامل ویدیو برای پخش روان... ${toPersianDigits(downloadProgress)}٪`
                  : 'در حال بهینه‌سازی و آماده‌سازی ویدیو برای مرورگر...'
                : 'در حال بارگذاری ویدیو...'}
            </p>
            {mode === 'fetching-blob' &&
              downloadProgress !== null &&
              downloadProgress > 0 && (
                <div className="h-1.5 w-48 max-w-full overflow-hidden rounded-full bg-white/15">
                  <div
                    className="h-full rounded-full transition-all duration-200"
                    style={{
                      width: `${downloadProgress}%`,
                      background: rimGradient,
                    }}
                  />
                </div>
              )}
          </div>
        )}
      </div>

      {/* Audio-Only / HEVC-10bit Diagnostic Bar (if video track couldn't be decoded) */}
      {audioOnlyWarning && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-amber-400/25 bg-amber-500/12 px-3 py-2 text-[11px] sm:text-xs text-amber-100">
          <div className="flex items-center gap-2">
            <AlertTriangle size={14} className="shrink-0 text-amber-300" aria-hidden="true" />
            <span>
              تصویر این کدک (احتمالاً H.265/HEVC) در این مرورگر پشتیبانی نمی‌شود؛ در HandBrake روی H.264 (x264) تنظیم کنید یا فایل را دانلود نمایید.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setAudioOnlyWarning(false)}
            aria-label="بستن هشدار کدک"
            className="text-amber-200 hover:text-white"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* Sleek Responsive Control Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] bg-[#070B14]/95 px-2.5 py-2 sm:px-3.5">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.04] px-2 py-1 font-mono text-[10px] sm:text-[11px] font-semibold text-slate-200">
            <Film size={12} aria-hidden="true" />
            <span>{formatBadge}</span>
          </span>
          {mode === 'blob' && !localFile && (
            <span className="hidden sm:inline-flex items-center rounded-lg border border-emerald-400/30 bg-emerald-500/12 px-2 py-1 text-[10.5px] font-medium text-emerald-200">
              حالت پخش بهینه‌شده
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
