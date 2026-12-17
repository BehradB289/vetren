import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Download,
  FileText,
  Film,
  Image as ImageIcon,
  Play,
  Presentation,
  Radio,
  X,
  ZoomIn,
} from 'lucide-react';
import type { MediaTabId, ProjectThemeConfig } from '../../types/project';
import { buildProjectMediaManifest, probeMediaAsset } from '../../utils/media';
import { MitraxSimulator } from './MitraxSimulator';

interface MediaShowcaseStageProps {
  slug: string;
  projectTitle: string;
  tabs?: MediaTabId[];
  presentationFormat?: 'pdf' | 'pptx';
  previewTabLabel?: string;
  theme?: ProjectThemeConfig;
}

interface MediaAvailability {
  checked: boolean;
  hasVideo: boolean;
  posterUrl: string | null;
  availableScreenshots: string[];
  hasPdf: boolean;
  hasPptx: boolean;
}

const ALL_MEDIA_TABS: Record<
  MediaTabId,
  { id: MediaTabId; label: string; icon: typeof Film }
> = {
  preview: { id: 'preview', label: 'پیش‌نمایش زنده', icon: Radio },
  video: { id: 'video', label: 'ویدیو', icon: Film },
  gallery: { id: 'gallery', label: 'گالری تصاویر', icon: ImageIcon },
  presentation: {
    id: 'presentation',
    label: 'فایل ارائه / پاورپوینت',
    icon: Presentation,
  },
};

const DEFAULT_TABS: MediaTabId[] = ['video', 'gallery', 'presentation'];

/**
 * Self-themed Project Media Showcase Stage.
 * Automatically adapts to each project's isolated theme configuration
 * and remains 100% unaffected by the main site's Light/Dark or seasonal palette.
 */
export function MediaShowcaseStage({
  slug,
  projectTitle,
  tabs = DEFAULT_TABS,
  presentationFormat = 'pdf',
  previewTabLabel,
  theme,
}: MediaShowcaseStageProps) {
  const visibleTabs = useMemo(
    () =>
      (tabs.length > 0 ? tabs : DEFAULT_TABS).map((id) => {
        const baseTab = ALL_MEDIA_TABS[id];
        if (id === 'preview' && previewTabLabel) {
          return { ...baseTab, label: previewTabLabel };
        }
        return baseTab;
      }),
    [tabs, previewTabLabel],
  );

  const [activeTab, setActiveTab] = useState<MediaTabId>(visibleTabs[0].id);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [videoLoadFailed, setVideoLoadFailed] = useState(false);

  useEffect(() => {
    setActiveTab(visibleTabs[0].id);
  }, [slug, visibleTabs]);

  const manifest = useMemo(() => buildProjectMediaManifest(slug), [slug]);

  const [availability, setAvailability] = useState<MediaAvailability>({
    checked: false,
    hasVideo: false,
    posterUrl: null,
    availableScreenshots: [],
    hasPdf: false,
    hasPptx: false,
  });

  useEffect(() => {
    let cancelled = false;
    setVideoLoadFailed(false);

    const includesVideo = tabs.includes('video');
    const includesGallery = tabs.includes('gallery');
    const includesPresentation = tabs.includes('presentation');

    async function inspectMedia() {
      const [hasVideo, posterChecks, screenshotChecks, hasPdf, hasPptx] =
        await Promise.all([
          includesVideo ? probeMediaAsset(manifest.demoVideo) : Promise.resolve(false),
          includesVideo
            ? Promise.all(manifest.posters.map((url) => probeMediaAsset(url)))
            : Promise.resolve([]),
          includesGallery
            ? Promise.all(manifest.screenshots.map((url) => probeMediaAsset(url)))
            : Promise.resolve([]),
          includesPresentation
            ? probeMediaAsset(manifest.presentationPdf)
            : Promise.resolve(false),
          includesPresentation
            ? probeMediaAsset(manifest.presentationPptx)
            : Promise.resolve(false),
        ]);

      if (cancelled) return;

      const posterIndex = posterChecks.findIndex(Boolean);
      const availableScreenshots = manifest.screenshots.filter(
        (_, index) => screenshotChecks[index],
      );

      setAvailability({
        checked: true,
        hasVideo,
        posterUrl: posterIndex >= 0 ? manifest.posters[posterIndex] : null,
        availableScreenshots,
        hasPdf,
        hasPptx,
      });
    }

    inspectMedia();

    return () => {
      cancelled = true;
    };
  }, [manifest, tabs]);

  useEffect(() => {
    if (!lightboxImage) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        setLightboxImage(null);
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [lightboxImage]);

  const expectedFolder = `public/projects/${slug}`;
  const activeTabClass =
    theme?.activeTabClass ??
    'border-cyan-400/50 bg-gradient-to-l from-cyan-500/32 via-sky-500/24 to-blue-600/32 shadow-[0_0_22px_rgba(56,189,248,0.28)]';
  const rimGradient =
    theme?.rimGradient ??
    'linear-gradient(90deg, transparent, #06B6D4, #38BDF8, #3B82F6, transparent)';
  const videoEmptyClass =
    theme?.videoEmptyClass ??
    'border-cyan-400/25 bg-gradient-to-b from-[#0D1424] to-[#060911]';
  const videoIconBoxClass =
    theme?.videoIconBoxClass ??
    'border-cyan-400/35 bg-cyan-500/14 text-cyan-300 shadow-[0_0_26px_rgba(56,189,248,0.22)]';
  const videoPathBadgeClass =
    theme?.videoPathBadgeClass ?? 'border-cyan-400/25 text-cyan-200';

  return (
    <div className="space-y-4">
      {/* Multi-Tab Selector Bar (only shown when project has multiple media sections) */}
      {visibleTabs.length > 1 && (
        <div
          role="tablist"
          aria-label="بخش‌های نمایش رسانه پروژه"
          className="no-scrollbar flex items-center gap-1.5 overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#04060C]/80 p-1.5"
        >
          {visibleTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`relative z-10 flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={`activeMediaStageTab-${slug}`}
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className={`absolute inset-0 -z-10 rounded-xl border ${activeTabClass}`}
                  />
                )}
                <Icon size={15} aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Media Content Frame */}
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#050810]/92 p-2 sm:p-2.5">
        <AnimatePresence mode="wait" initial={false}>
          {activeTab === 'preview' && slug === 'mitrax' && (
            <motion.div
              key={`media-tab-preview-${slug}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <MitraxSimulator />
            </motion.div>
          )}

          {activeTab === 'video' && (
            <motion.div
              key={`media-tab-video-${slug}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              {availability.hasVideo && !videoLoadFailed ? (
                <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster={availability.posterUrl ?? undefined}
                    onError={() => setVideoLoadFailed(true)}
                    className="h-full w-full object-contain"
                  >
                    <source src={manifest.demoVideo} type="video/mp4" />
                  </video>
                </div>
              ) : (
                <div
                  data-testid="video-empty-state"
                  className={`relative flex aspect-video w-full flex-col items-center justify-center gap-3.5 sm:gap-4 overflow-hidden rounded-xl border border-dashed p-5 sm:p-6 text-center ${videoEmptyClass}`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                    style={{ background: rimGradient }}
                  />
                  <div
                    className={`flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl border ${videoIconBoxClass}`}
                  >
                    <Play size={22} className="ms-0.5" aria-hidden="true" />
                  </div>
                  <div className="max-w-md space-y-1.5">
                    <p className="text-[13px] sm:text-base font-bold text-white">
                      ویدیوی معرفی پروژه آماده بارگذاری است
                    </p>
                    <p className="text-[11.5px] sm:text-[13px] leading-relaxed text-slate-400">
                      کافی است فایل ویدیو را در مسیر زیر قرار دهید تا پخش‌کننده اختصاصی به‌صورت خودکار فعال شود:
                    </p>
                  </div>
                  <span
                    dir="ltr"
                    className={`rounded-xl border bg-black/60 px-3.5 py-1.5 font-mono text-[11px] sm:text-xs ${videoPathBadgeClass}`}
                  >
                    {expectedFolder}/demo.mp4
                  </span>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'gallery' && (
            <motion.div
              key={`media-tab-gallery-${slug}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              {availability.availableScreenshots.length === 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setLightboxImage(availability.availableScreenshots[0])
                  }
                  aria-label={`بزرگ‌نمایی تصویر ${projectTitle}`}
                  className="group relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-xl border border-white/[0.1] bg-black/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/45"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px]"
                    style={{ background: rimGradient }}
                  />
                  <img
                    src={availability.availableScreenshots[0]}
                    alt={`تصویر ${projectTitle}`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-200 group-hover:bg-black/35">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/70 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <ZoomIn size={19} />
                    </span>
                  </span>
                </button>
              ) : availability.availableScreenshots.length > 1 ? (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 p-1">
                  {availability.availableScreenshots.map((src, idx) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setLightboxImage(src)}
                      aria-label={`بزرگ‌نمایی تصویر ${idx + 1} از ${projectTitle}`}
                      className="group relative aspect-video overflow-hidden rounded-xl border border-white/[0.1] bg-black/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/45"
                    >
                      <img
                        src={src}
                        alt={`نمای ${idx + 1} از ${projectTitle}`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-200 group-hover:bg-black/40">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/70 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                          <ZoomIn size={18} />
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <div
                  data-testid="gallery-empty-state"
                  className={`relative flex aspect-video w-full flex-col items-center justify-center gap-3.5 sm:gap-4 overflow-hidden rounded-xl border border-dashed p-5 sm:p-6 text-center ${videoEmptyClass}`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                    style={{ background: rimGradient }}
                  />
                  <div
                    className={`flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl border ${videoIconBoxClass}`}
                  >
                    <ImageIcon size={22} aria-hidden="true" />
                  </div>
                  <div className="max-w-md space-y-1.5">
                    <p className="text-[13px] sm:text-base font-bold text-white">
                      {visibleTabs.length > 1
                        ? 'گالری تصاویر پروژه آماده بارگذاری است'
                        : 'تصویر پروژه آماده بارگذاری است'}
                    </p>
                    <p className="text-[11.5px] sm:text-[13px] leading-relaxed text-slate-400">
                      {visibleTabs.length > 1
                        ? 'تصاویر پروژه را با نام‌های 1.png تا 3.png (یا photo.jpg) در مسیر زیر قرار دهید تا به‌صورت خودکار نمایش داده شوند:'
                        : 'فایل تصویر را در مسیر زیر قرار دهید تا به‌صورت خودکار با قابلیت بزرگ‌نمایی نمایش داده شود:'}
                    </p>
                  </div>
                  <span
                    dir="ltr"
                    className={`rounded-xl border bg-black/60 px-3.5 py-1.5 font-mono text-[11px] sm:text-xs ${videoPathBadgeClass}`}
                  >
                    {visibleTabs.length > 1
                      ? `${expectedFolder}/1.png`
                      : `${expectedFolder}/photo.jpg`}
                  </span>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'presentation' && (
            <motion.div
              key={`media-tab-presentation-${slug}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-3"
            >
              {availability.hasPdf && (
                <div className="relative overflow-hidden rounded-xl border border-white/[0.1] bg-black">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px]"
                    style={{ background: rimGradient }}
                  />
                  <iframe
                    src={manifest.presentationPdf}
                    title={`فایل PDF ${projectTitle}`}
                    className="h-[400px] sm:h-[480px] w-full bg-[#09090B]"
                  />
                </div>
              )}

              {availability.hasPdf || availability.hasPptx ? (
                <div
                  className={
                    !availability.hasPdf && availability.hasPptx
                      ? `relative flex aspect-video w-full flex-col items-center justify-center gap-4 overflow-hidden rounded-xl border p-5 sm:p-6 text-center ${videoEmptyClass}`
                      : 'flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-black/45 p-3.5 sm:p-4'
                  }
                >
                  {!availability.hasPdf && availability.hasPptx && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                      style={{ background: rimGradient }}
                    />
                  )}
                  <div
                    className={
                      !availability.hasPdf && availability.hasPptx
                        ? 'flex flex-col items-center gap-3'
                        : 'flex items-center gap-3'
                    }
                  >
                    <div
                      className={`flex items-center justify-center rounded-2xl border ${videoIconBoxClass} ${
                        !availability.hasPdf && availability.hasPptx
                          ? 'h-14 w-14'
                          : 'h-10 w-10 rounded-xl'
                      }`}
                    >
                      {presentationFormat === 'pptx' && !availability.hasPdf ? (
                        <Presentation size={22} aria-hidden="true" />
                      ) : (
                        <FileText size={18} aria-hidden="true" />
                      )}
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs sm:text-sm font-bold text-white">
                        {!availability.hasPdf && availability.hasPptx
                          ? 'فایل پاورپوینت ارائه پروژه'
                          : 'فایل ارائه پروژه (PDF)'}
                      </p>
                      {!availability.hasPdf && availability.hasPptx && (
                        <p className="text-[11.5px] sm:text-xs text-slate-400">
                          برای مشاهده اسلایدها می‌توانید فایل پاورپوینت را مستقیماً دریافت کنید.
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    {availability.hasPdf && (
                      <>
                        <a
                          href={manifest.presentationPdf}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors ${videoPathBadgeClass} bg-black/50 hover:bg-white/[0.08]`}
                        >
                          <FileText size={14} aria-hidden="true" />
                          <span>مشاهده کامل</span>
                        </a>
                        <a
                          href={manifest.presentationPdf}
                          download
                          className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                            theme?.badgeClass ??
                            'border-cyan-400/45 bg-cyan-500/20 text-cyan-100'
                          }`}
                        >
                          <Download size={14} aria-hidden="true" />
                          <span>دانلود PDF</span>
                        </a>
                      </>
                    )}
                    {availability.hasPptx && (
                      <a
                        href={manifest.presentationPptx}
                        download
                        className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
                          theme?.badgeClass ??
                          'border-cyan-400/45 bg-cyan-500/20 text-cyan-100'
                        }`}
                      >
                        <Download size={15} aria-hidden="true" />
                        <span>دانلود فایل پاورپوینت (PPTX)</span>
                      </a>
                    )}
                  </div>
                </div>
              ) : (
                <div
                  data-testid="presentation-empty-state"
                  className={`relative flex aspect-video w-full flex-col items-center justify-center gap-3.5 sm:gap-4 overflow-hidden rounded-xl border border-dashed p-5 sm:p-6 text-center ${videoEmptyClass}`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                    style={{ background: rimGradient }}
                  />
                  <div
                    className={`flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl border ${videoIconBoxClass}`}
                  >
                    {presentationFormat === 'pptx' ? (
                      <Presentation size={22} aria-hidden="true" />
                    ) : (
                      <FileText size={22} aria-hidden="true" />
                    )}
                  </div>
                  <div className="max-w-md space-y-1.5">
                    <p className="text-[13px] sm:text-base font-bold text-white">
                      {presentationFormat === 'pptx'
                        ? 'فایل پاورپوینت ارائه آماده بارگذاری است'
                        : 'فایل PDF ارائه آماده بارگذاری است'}
                    </p>
                    <p className="text-[11.5px] sm:text-[13px] leading-relaxed text-slate-400">
                      {presentationFormat === 'pptx'
                        ? 'فایل پاورپوینت را در مسیر زیر قرار دهید تا بخش دریافت فایل به‌صورت خودکار فعال شود:'
                        : 'فایل PDF را در مسیر زیر قرار دهید تا نمایشگر و دکمه دانلود به‌صورت خودکار فعال شود:'}
                    </p>
                  </div>
                  <span
                    dir="ltr"
                    className={`rounded-xl border bg-black/60 px-3.5 py-1.5 font-mono text-[11px] sm:text-xs ${videoPathBadgeClass}`}
                  >
                    {expectedFolder}/
                    {presentationFormat === 'pptx'
                      ? 'presentation.pptx'
                      : 'presentation.pdf'}
                  </span>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Lightbox Image Zoom Viewer */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/88 p-4 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="بستن بزرگ‌نمایی تصویر"
              className="absolute top-5 left-5 flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-black/70 text-white transition-colors hover:bg-white/15"
            >
              <X size={20} />
            </button>
            <motion.img
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              src={lightboxImage}
              alt={projectTitle}
              referrerPolicy="no-referrer"
              onClick={(event) => event.stopPropagation()}
              className="max-h-[86vh] max-w-[92vw] rounded-2xl border border-white/15 object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
