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
import type { MediaTabId } from '../../types/project';
import { buildProjectMediaManifest, probeMediaAsset } from '../../utils/media';
import { MitraxSimulator } from './MitraxSimulator';

interface MediaShowcaseStageProps {
  slug: string;
  projectTitle: string;
  tabs?: MediaTabId[];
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

export function MediaShowcaseStage({
  slug,
  projectTitle,
  tabs = DEFAULT_TABS,
}: MediaShowcaseStageProps) {
  const visibleTabs = useMemo(
    () => (tabs.length > 0 ? tabs : DEFAULT_TABS).map((id) => ALL_MEDIA_TABS[id]),
    [tabs],
  );

  const [activeTab, setActiveTab] = useState<MediaTabId>(visibleTabs[0].id);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [videoLoadFailed, setVideoLoadFailed] = useState(false);

  // Keep active tab valid if project changes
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

  return (
    <div className="space-y-4">
      {/* Multi-Tab Selector Bar */}
      <div
        role="tablist"
        aria-label="بخش‌های نمایش رسانه پروژه"
        className="no-scrollbar flex items-center gap-1.5 overflow-x-auto rounded-2xl border border-white/[0.08] bg-black/65 p-1.5 backdrop-blur-md"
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
              className={`relative z-10 flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 ${
                isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeMediaStageTab"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute inset-0 -z-10 rounded-xl border border-cyan-400/40 bg-gradient-to-l from-indigo-500/25 via-cyan-500/20 to-emerald-500/15 shadow-[0_0_20px_rgba(56,206,248,0.2)]"
                />
              )}
              <Icon size={15} aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Media Content Frame */}
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#06080F]/90 p-2 sm:p-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
        {/* Dedicated Live Interactive Preview Tab */}
        {activeTab === 'preview' && (
          <motion.div
            key="media-tab-preview"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16 }}
          >
            <MitraxSimulator />
          </motion.div>
        )}

        {/* Dedicated Video Tab */}
        {activeTab === 'video' && (
          <motion.div
            key="media-tab-video"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16 }}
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
                className="relative flex aspect-video w-full flex-col items-center justify-center gap-4 overflow-hidden rounded-xl border border-dashed border-white/[0.12] p-6 text-center"
                style={{
                  background: 'linear-gradient(180deg, #0C101B 0%, #06080E 100%)',
                }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent, #818CF8, #38CEF8, #14D8AE, transparent)',
                  }}
                />
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 shadow-[0_0_24px_rgba(56,206,248,0.18)]">
                  <Play size={24} className="ms-0.5" aria-hidden="true" />
                </div>
                <div className="max-w-md space-y-1.5">
                  <p className="text-sm sm:text-base font-bold text-white">
                    ویدیوی معرفی پروژه آماده بارگذاری است
                  </p>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-zinc-400">
                    کافی است فایل ویدیو را در مسیر زیر قرار دهید تا پخش‌کننده اختصاصی به‌صورت خودکار فعال شود:
                  </p>
                </div>
                <span
                  dir="ltr"
                  className="rounded-xl border border-white/[0.1] bg-black/65 px-3.5 py-1.5 font-mono text-xs text-cyan-200/90"
                >
                  {expectedFolder}/demo.mp4
                </span>
              </div>
            )}
          </motion.div>
        )}

        {/* Optional Gallery Tab (for future projects that opt in) */}
        {activeTab === 'gallery' && (
          <motion.div
            key="media-tab-gallery"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16 }}
          >
            {availability.availableScreenshots.length > 0 ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 p-1">
                {availability.availableScreenshots.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setLightboxImage(src)}
                    aria-label={`بزرگ‌نمایی تصویر ${idx + 1} از ${projectTitle}`}
                    className="group relative aspect-video overflow-hidden rounded-xl border border-white/[0.1] bg-black/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/75"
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
                className="flex min-h-[260px] flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-white/[0.12] bg-[#080B13]/80 p-6 text-center"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                  <ImageIcon size={22} />
                </div>
                <p className="text-sm font-semibold text-zinc-200">
                  هنوز تصویری برای گالری اضافه نشده است
                </p>
              </div>
            )}
          </motion.div>
        )}

        {/* Optional Presentation Tab (for future projects that opt in) */}
        {activeTab === 'presentation' && (
          <motion.div
            key="media-tab-presentation"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16 }}
            className="space-y-4 p-1"
          >
            {availability.hasPdf && (
              <div className="overflow-hidden rounded-xl border border-white/[0.1] bg-black">
                <iframe
                  src={manifest.presentationPdf}
                  title={`پیش‌نمایش فایل ارائه ${projectTitle}`}
                  className="h-[380px] sm:h-[440px] w-full"
                />
              </div>
            )}

            {availability.hasPdf || availability.hasPptx ? (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#090C15]/90 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-500/15 text-indigo-300">
                    <FileText size={18} />
                  </div>
                  <p className="text-sm font-semibold text-white">
                    دانلود فایل ارائه پروژه
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  {availability.hasPdf && (
                    <a
                      href={manifest.presentationPdf}
                      download
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-400/15 px-4 py-2 text-xs font-semibold text-cyan-100"
                    >
                      <Download size={15} />
                      <span>دانلود PDF</span>
                    </a>
                  )}
                  {availability.hasPptx && (
                    <a
                      href={manifest.presentationPptx}
                      download
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-indigo-400/40 bg-indigo-500/15 px-4 py-2 text-xs font-semibold text-indigo-100"
                    >
                      <Download size={15} />
                      <span>دانلود PPTX</span>
                    </a>
                  )}
                </div>
              </div>
            ) : (
              <div
                data-testid="presentation-empty-state"
                className="flex min-h-[260px] flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-white/[0.12] bg-[#080B13]/80 p-6 text-center"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-400/25 bg-indigo-500/10 text-indigo-300">
                  <Presentation size={22} />
                </div>
                <p className="text-sm font-semibold text-zinc-200">
                  فایل ارائه هنوز اضافه نشده است
                </p>
              </div>
            )}
          </motion.div>
        )}
      </div>

      {/* Lightbox Image Zoom Viewer */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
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
