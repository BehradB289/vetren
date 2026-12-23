import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Film,
  Play,
  Sparkles,
  Upload,
} from 'lucide-react';
import type { ProjectThemeConfig } from '../types/project';
import {
  buildProjectMediaManifest,
  probeAvailableAssets,
  probeMediaAsset,
} from '../utils/media';
import {
  getCorruptedProjectFiles,
  getDiscoveredProjectFiles,
} from '../utils/mediaIndex';
import { isVideoFilename } from '../utils/videoFormat';
import { UniversalVideoPlayer } from './projects/UniversalVideoPlayer';

export const RESEARCH_WEEK_INTRO_SLUG = 'research-week-intro';

const RESEARCH_WEEK_THEME: ProjectThemeConfig = {
  id: 'research-week-cinema-amber',
  rimGradient:
    'linear-gradient(90deg, transparent 4%, #F59E0B 26%, #FB923C 52%, #38BDF8 78%, transparent 96%)',
  primaryHex: '#F59E0B',
  secondaryHex: '#38BDF8',
  modalSurfaceClass:
    'border-amber-400/25 bg-[#09080E]/97 shadow-[0_24px_70px_rgba(0,0,0,0.68)]',
  modalHeaderClass: 'bg-[#09080E]/94',
  badgeClass:
    'border-amber-400/35 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25',
  closeButtonClass:
    'hover:border-amber-400/45 hover:bg-amber-500/12 focus-visible:ring-amber-400/75',
  hookTextClass: 'text-amber-300',
  highlightCardClass:
    'border-white/[0.08] bg-[#131018]/85 hover:border-amber-400/35',
  highlightIconBoxClass: 'border-amber-400/25 bg-amber-500/[0.08]',
  creatorCardClass:
    'border-amber-400/20 bg-gradient-to-b from-[#16111B]/95 to-[#0A090F]/95',
  avatarGlowCss:
    'radial-gradient(circle, rgba(245,158,11,0.38) 0%, rgba(251,146,60,0.16) 55%, transparent 78%)',
  avatarCircleClass:
    'border-amber-400/50 bg-gradient-to-br from-[#2B1B0A] to-[#0E0B12]',
  metaIconPrimaryClass: 'text-amber-400',
  metaIconSecondaryClass: 'text-sky-400',
  activeTabClass:
    'border-amber-400/50 bg-gradient-to-l from-amber-500/30 via-orange-500/24 to-sky-500/24',
  videoEmptyClass:
    'border-amber-400/25 bg-gradient-to-b from-[#131018] to-[#07060B]',
  videoIconBoxClass:
    'border-amber-400/40 bg-amber-500/14 text-amber-300 shadow-[0_0_26px_rgba(245,158,11,0.22)]',
  videoPathBadgeClass: 'border-amber-400/25 text-amber-200',
  contactCardClass: 'border-white/[0.09] bg-[#120F17]/90',
  contactIconBoxClass: 'border-amber-400/20 bg-black/50 text-amber-300',
  contactCopyBtnClass: 'border-white/[0.1] bg-black/60 text-slate-300',
  contactCopiedBtnClass: 'border-amber-400/50 bg-amber-500/20 text-amber-200',
  scrollbarClass: '',
};

interface KindergartenResearchWeekSpotlightProps {
  /** Pauses spotlight playback automatically when a project detail modal opens */
  pausedExternal?: boolean;
}

/**
 * Lightweight, cinema-grade featured intro video spotlight rendered exclusively
 * above the project grid when the «کودکستان و ابتدایی» grade filter is selected.
 */
export function KindergartenResearchWeekSpotlight({
  pausedExternal = false,
}: KindergartenResearchWeekSpotlightProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [localVideoFile, setLocalVideoFile] = useState<File | null>(null);

  const discoveredFiles = useMemo(
    () => getDiscoveredProjectFiles(RESEARCH_WEEK_INTRO_SLUG),
    [],
  );
  const corruptedVideoFile = useMemo(
    () =>
      getCorruptedProjectFiles(RESEARCH_WEEK_INTRO_SLUG).find((entry) =>
        isVideoFilename(entry.name),
      ) ?? null,
    [],
  );
  const manifest = useMemo(
    () =>
      buildProjectMediaManifest(
        RESEARCH_WEEK_INTRO_SLUG,
        undefined,
        discoveredFiles,
      ),
    [discoveredFiles],
  );

  const [availability, setAvailability] = useState<{
    checked: boolean;
    availableVideos: string[];
    posterUrl: string | null;
  }>({
    checked: manifest.discoveredVideos.length > 0,
    availableVideos: manifest.discoveredVideos,
    posterUrl: null,
  });

  useEffect(() => {
    let cancelled = false;

    async function inspectSpotlightMedia() {
      const [probedVideos, posterChecks] = await Promise.all([
        manifest.discoveredVideos.length > 0
          ? Promise.resolve(manifest.discoveredVideos)
          : probeAvailableAssets(manifest.videoCandidates),
        Promise.all(manifest.posters.map((url) => probeMediaAsset(url))),
      ]);

      if (cancelled) return;
      const posterIndex = posterChecks.findIndex(Boolean);
      setAvailability({
        checked: true,
        availableVideos: probedVideos,
        posterUrl: posterIndex >= 0 ? manifest.posters[posterIndex] : null,
      });
    }

    inspectSpotlightMedia();

    return () => {
      cancelled = true;
    };
  }, [manifest]);

  const hasPlayableVideo =
    Boolean(localVideoFile) || availability.availableVideos.length > 0;

  return (
    <motion.section
      data-testid="kindergarten-research-week-spotlight"
      aria-label="ویدیوی معرفی هفته پژوهش — امیرطاها زارع"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto w-full max-w-7xl px-4 pb-6 sm:px-6 sm:pb-7 lg:px-8"
    >
      <div className="relative overflow-hidden rounded-3xl border border-amber-400/25 bg-[#09080E] text-white shadow-[0_18px_52px_rgba(15,23,42,0.22),0_0_32px_rgba(245,158,11,0.09)] dark:border-amber-400/22 dark:shadow-[0_22px_60px_rgba(0,0,0,0.65),0_0_36px_rgba(245,158,11,0.12)]">
        {/* Top Signature Amber-Orange-Sky Rim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
          style={{ background: RESEARCH_WEEK_THEME.rimGradient }}
        />

        {/* Ultra-lightweight Pure Radial Ambient Glows (Zero Heavy Blur Filters) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 opacity-85"
          style={{
            background:
              'radial-gradient(circle, rgba(245,158,11,0.2) 0%, rgba(251,146,60,0.06) 48%, transparent 72%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 opacity-75"
          style={{
            background:
              'radial-gradient(circle, rgba(56,189,248,0.16) 0%, rgba(14,165,233,0.04) 50%, transparent 72%)',
          }}
        />

        {isCollapsed ? (
          /* Compact 1-Line Collapsed Bar */
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-400/35 bg-amber-500/15 text-amber-300">
                <Film size={16} aria-hidden="true" />
              </span>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                <span className="text-sm font-black text-white">
                  معرفی هفته پژوهش
                </span>
                <span className="text-xs font-medium text-amber-300/90">
                  امیرطاها زارع
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsCollapsed(false)}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-amber-400/35 bg-amber-500/14 px-3.5 py-1.5 text-xs font-bold text-amber-200 transition-colors hover:bg-amber-500/24 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <span>نمایش ویدیو</span>
              <ChevronDown size={14} aria-hidden="true" />
            </button>
          </div>
        ) : (
          /* Full Cinema Split Spotlight */
          <div className="relative z-10 grid grid-cols-1 items-center gap-5 p-4 sm:p-6 lg:grid-cols-12 lg:gap-7">
            {/* Editorial Info Side (RTL Right / 5 cols) */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/12 px-3 py-1 text-[11px] font-bold text-amber-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.9)]" />
                    <span>ویژه‌برنامه کودکستان و ابتدایی</span>
                  </span>

                  <button
                    type="button"
                    onClick={() => setIsCollapsed(true)}
                    aria-label="جمع کردن کادر ویدیوی معرفی هفته پژوهش"
                    className="inline-flex h-8 items-center gap-1 rounded-xl border border-white/[0.1] bg-white/[0.04] px-2.5 text-[11px] font-medium text-slate-300 transition-colors hover:border-amber-400/35 hover:bg-amber-500/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  >
                    <span>جمع کردن</span>
                    <ChevronUp size={13} aria-hidden="true" />
                  </button>
                </div>

                <div className="space-y-1.5">
                  <h2 className="text-xl font-black tracking-tight text-white sm:text-2xl lg:text-[1.65rem] leading-snug">
                    معرفی هفته پژوهش
                  </h2>
                  <p className="text-xs font-bold text-amber-300/95 sm:text-sm">
                    جشن کشف، کنجکاوی و ایده‌های درخشان پژوهشگران کوچک
                  </p>
                </div>

                <p className="text-xs leading-relaxed text-slate-300/85 sm:text-[13.5px]">
                  ویدیوی آغازین بخش کودکستان و ابتدایی به مناسبت هفته پژوهش؛ همراه با معرفی روحیه پرسشگری، آزمایش‌های علمی و دست‌ساخته‌های خلاقانه نوآموزان.
                </p>
              </div>

              {/* Presenter Attribution Strip */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-amber-400/20 bg-white/[0.03] px-3.5 py-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-amber-400/45 bg-gradient-to-br from-[#2B1B0A] to-[#0D0B14] text-sm font-black text-amber-200 shadow-[0_0_18px_rgba(245,158,11,0.22)]">
                    ا
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-medium text-slate-400">
                      ارائه‌دهنده ویدیو
                    </div>
                    <div className="truncate text-sm font-extrabold text-white sm:text-[15px]">
                      امیرطاها زارع
                    </div>
                  </div>
                </div>

                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-sky-400/30 bg-sky-500/12 px-2.5 py-1.5 text-[11px] font-bold text-sky-200">
                  <Sparkles size={12} aria-hidden="true" />
                  <span>هفته پژوهش</span>
                </span>
              </div>
            </div>

            {/* Cinema Video Stage (RTL Left / 7 cols) */}
            <div className="lg:col-span-7">
              {hasPlayableVideo ? (
                <UniversalVideoPlayer
                  videoUrls={availability.availableVideos}
                  localFile={localVideoFile}
                  posterUrl={availability.posterUrl}
                  projectTitle="معرفی هفته پژوهش — امیرطاها زارع"
                  theme={RESEARCH_WEEK_THEME}
                  autoPlay
                  pausedExternal={pausedExternal}
                  onClearLocalFile={() => setLocalVideoFile(null)}
                  onSelectLocalFile={(file) => setLocalVideoFile(file)}
                />
              ) : (
                <div
                  data-testid="research-week-video-empty"
                  className="relative flex min-h-[260px] sm:aspect-video w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-dashed border-amber-400/30 bg-gradient-to-b from-[#13101B] to-[#06060B] px-4 py-6 text-center sm:gap-3.5 sm:px-6"
                >
                  {/* Lightweight Geometric Cinema Crest */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 360 180"
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
                    fill="none"
                  >
                    <circle
                      cx="180"
                      cy="90"
                      r="68"
                      stroke="#F59E0B"
                      strokeWidth="0.8"
                      strokeDasharray="4 6"
                    />
                    <circle
                      cx="180"
                      cy="90"
                      r="110"
                      stroke="#38BDF8"
                      strokeWidth="0.6"
                      strokeDasharray="3 8"
                    />
                  </svg>

                  <div className="relative z-10 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-2xl border border-amber-400/40 bg-amber-500/15 text-amber-300 shadow-[0_0_24px_rgba(245,158,11,0.22)]">
                    <Play size={20} className="translate-x-0.5" aria-hidden="true" />
                  </div>

                  <div className="relative z-10 max-w-md space-y-1">
                    <p className="text-xs font-bold text-white sm:text-sm">
                      {availability.checked
                        ? 'ویدیوی معرفی هفته پژوهش آماده بارگذاری است'
                        : 'در حال بررسی فایل ویدیوی معرفی هفته پژوهش...'}
                    </p>
                    <p className="text-[11px] leading-relaxed text-slate-300/80 sm:text-xs">
                      فایل ویدیو را با هر فرمتی (MP4, M4V, MKV, WebM, MOV) در پوشه زیر قرار دهید تا هنگام انتخاب «کودکستان و ابتدایی» بالای صفحه پخش شود:
                    </p>
                  </div>

                  {corruptedVideoFile && (
                    <div className="relative z-10 flex max-w-md items-start gap-2 rounded-xl border border-amber-400/35 bg-amber-500/12 px-3 py-2 text-right text-[11px] leading-relaxed text-amber-100">
                      <AlertTriangle
                        size={14}
                        className="mt-0.5 shrink-0 text-amber-300"
                        aria-hidden="true"
                      />
                      <span>
                        فایل <code dir="ltr">{corruptedVideoFile.name}</code> خالی یا ناقص است؛ لطفاً نسخه سالم ویدیو را جایگزین کنید.
                      </span>
                    </div>
                  )}

                  <div className="relative z-10 flex w-full flex-col items-center justify-center gap-2 sm:w-auto sm:flex-row sm:flex-wrap">
                    <code
                      dir="ltr"
                      className="max-w-full break-all rounded-xl border border-amber-400/25 bg-black/55 px-3 py-1.5 font-mono text-[10px] text-amber-200 sm:break-normal sm:text-xs"
                    >
                      public/projects/{RESEARCH_WEEK_INTRO_SLUG}/demo.mp4
                    </code>

                    <label className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[11px] font-semibold text-slate-100 transition-colors hover:border-amber-400/40 hover:bg-amber-500/15 hover:text-white sm:text-xs">
                      <Upload size={13} aria-hidden="true" />
                      <span>اجرای آزمایشی ویدیو از دستگاه</span>
                      <input
                        type="file"
                        accept="video/*,.mp4,.m4v,.mkv,.webm,.mov,.ogv,.avi,.3gp,.wmv,.flv,.ts,.m2ts,.mpg,.mpeg"
                        className="sr-only"
                        onChange={(event) => {
                          const picked = event.target.files?.[0] ?? null;
                          if (picked) setLocalVideoFile(picked);
                          event.target.value = '';
                        }}
                      />
                    </label>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </motion.section>
  );
}
