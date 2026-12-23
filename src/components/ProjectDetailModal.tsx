import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  Activity,
  ArrowUpDown,
  Atom,
  AudioLines,
  BatteryCharging,
  Bell,
  BookMarked,
  BookOpen,
  Box,
  BrainCircuit,
  CarFront,
  Clapperboard,
  Cloud,
  Cog,
  Compass,
  Cpu,
  Crosshair,
  Droplet,
  Ear,
  Eye,
  FileText,
  Film,
  Flame,
  FlaskConical,
  GitBranch,
  Globe,
  GraduationCap,
  History,
  Hourglass,
  Landmark,
  Languages,
  Layers,
  Leaf,
  Lightbulb,
  ListChecks,
  MessageCircle,
  Microscope,
  Moon,
  Orbit,
  Palette,
  PenTool,
  Pill,
  Radio,
  Rocket,
  Scale,
  ScanEye,
  ScanLine,
  Server,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Sprout,
  Telescope,
  Thermometer,
  Trophy,
  User,
  Video,
  Waves,
  Wind,
  Workflow,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import type {
  ProjectHighlight,
  ProjectItem,
  ProjectThemeConfig,
} from '../types/project';
import { MediaShowcaseStage } from './projects/MediaShowcaseStage';
import { ContactLinksRow } from './projects/ContactLinksRow';
import { LiquidDensityShowcase } from './projects/LiquidDensityShowcase';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const DEFAULT_THEME: ProjectThemeConfig = {
  id: 'default-obsidian-blue',
  rimGradient:
    'linear-gradient(90deg, transparent 4%, #06B6D4 24%, #38BDF8 50%, #3B82F6 76%, transparent 96%)',
  primaryHex: '#38BDF8',
  secondaryHex: '#3B82F6',
  modalSurfaceClass:
    'border-cyan-400/20 bg-[#070A12]/97 shadow-[0_32px_95px_rgba(0,0,0,0.88),0_0_56px_rgba(56,189,248,0.16)]',
  modalHeaderClass: 'bg-[#070A12]/94',
  badgeClass:
    'border-cyan-400/35 bg-cyan-500/14 text-cyan-200 shadow-[0_0_12px_rgba(56,189,248,0.16)]',
  closeButtonClass:
    'hover:border-cyan-400/45 hover:bg-cyan-500/12 focus-visible:ring-cyan-400/75',
  hookTextClass: 'text-cyan-300',
  highlightCardClass:
    'border-white/[0.08] bg-[#0D1321]/85 hover:border-cyan-400/35',
  highlightIconBoxClass: 'border-cyan-400/20 bg-cyan-500/[0.08]',
  creatorCardClass:
    'border-cyan-400/20 bg-gradient-to-b from-[#0E1525]/95 to-[#080B13]/95',
  avatarGlowCss:
    'radial-gradient(circle, rgba(56,189,248,0.36) 0%, rgba(59,130,246,0.16) 55%, transparent 78%)',
  avatarCircleClass:
    'border-cyan-400/50 bg-gradient-to-br from-[#0F2744] to-[#080F1E] shadow-[0_10px_28px_rgba(56,189,248,0.28)]',
  metaIconPrimaryClass: 'text-cyan-400',
  metaIconSecondaryClass: 'text-blue-400',
  activeTabClass:
    'border-cyan-400/50 bg-gradient-to-l from-cyan-500/32 via-sky-500/24 to-blue-600/32 shadow-[0_0_22px_rgba(56,189,248,0.28)]',
  videoEmptyClass:
    'border-cyan-400/25 bg-gradient-to-b from-[#0D1424] to-[#060911]',
  videoIconBoxClass:
    'border-cyan-400/35 bg-cyan-500/14 text-cyan-300 shadow-[0_0_26px_rgba(56,189,248,0.22)]',
  videoPathBadgeClass: 'border-cyan-400/25 text-cyan-200',
  contactCardClass:
    'border-white/[0.09] bg-[#0B101D]/90 hover:border-cyan-400/50 hover:bg-cyan-500/[0.08] hover:shadow-[0_0_26px_rgba(56,189,248,0.2)]',
  contactIconBoxClass: 'border-cyan-400/20 bg-black/50 text-cyan-300',
  contactCopyBtnClass:
    'border-white/[0.1] bg-black/60 text-slate-300 hover:border-cyan-400/45 hover:bg-cyan-500/15 hover:text-cyan-200 focus-visible:ring-cyan-400/75',
  contactCopiedBtnClass:
    'border-cyan-400/55 bg-cyan-500/20 text-cyan-100 shadow-[0_0_16px_rgba(56,189,248,0.22)]',
  scrollbarClass: 'project-scroll-blue',
};

function HighlightIcon({ icon }: { icon: ProjectHighlight['icon'] }) {
  switch (icon) {
    case 'eye':
      return <Eye size={18} className="text-cyan-300" aria-hidden="true" />;
    case 'workflow':
      return <Workflow size={18} className="text-blue-300" aria-hidden="true" />;
    case 'audio':
      return <AudioLines size={18} className="text-sky-300" aria-hidden="true" />;
    case 'shield':
      return (
        <ShieldCheck size={18} className="text-emerald-300" aria-hidden="true" />
      );
    case 'orbit':
      return <Orbit size={18} className="text-violet-300" aria-hidden="true" />;
    case 'planet':
      return <Globe size={18} className="text-amber-300" aria-hidden="true" />;
    case 'moons':
      return <Moon size={18} className="text-indigo-300" aria-hidden="true" />;
    case 'telescope':
      return (
        <Telescope size={18} className="text-amber-200" aria-hidden="true" />
      );
    case 'microscope':
      return (
        <Microscope size={18} className="text-emerald-300" aria-hidden="true" />
      );
    case 'flask':
      return (
        <FlaskConical size={18} className="text-teal-300" aria-hidden="true" />
      );
    case 'wind':
      return <Wind size={18} className="text-emerald-200" aria-hidden="true" />;
    case 'sparkles':
      return (
        <Sparkles size={18} className="text-amber-200" aria-hidden="true" />
      );
    case 'leaf':
      return <Leaf size={18} className="text-fuchsia-300" aria-hidden="true" />;
    case 'droplet':
      return <Droplet size={18} className="text-pink-300" aria-hidden="true" />;
    case 'flame':
      return <Flame size={18} className="text-rose-300" aria-hidden="true" />;
    case 'palette':
      return <Palette size={18} className="text-teal-300" aria-hidden="true" />;
    case 'arrowUpDown':
      return (
        <ArrowUpDown size={18} className="text-red-300" aria-hidden="true" />
      );
    case 'rocket':
      return <Rocket size={18} className="text-amber-300" aria-hidden="true" />;
    case 'wrench':
      return <Wrench size={18} className="text-rose-300" aria-hidden="true" />;
    case 'lightbulb':
      return (
        <Lightbulb size={18} className="text-amber-200" aria-hidden="true" />
      );
    case 'atom':
      return <Atom size={18} className="text-yellow-300" aria-hidden="true" />;
    case 'fileText':
      return (
        <FileText size={18} className="text-yellow-200" aria-hidden="true" />
      );
    case 'trophy':
      return <Trophy size={18} className="text-amber-300" aria-hidden="true" />;
    case 'radio':
      return <Radio size={18} className="text-yellow-300" aria-hidden="true" />;
    case 'bookOpen':
      return <BookOpen size={18} className="text-teal-300" aria-hidden="true" />;
    case 'listChecks':
      return (
        <ListChecks size={18} className="text-teal-200" aria-hidden="true" />
      );
    case 'scale':
      return <Scale size={18} className="text-slate-300" aria-hidden="true" />;
    case 'landmark':
      return <Landmark size={18} className="text-teal-300" aria-hidden="true" />;
    case 'hourglass':
      return (
        <Hourglass size={18} className="text-[#E2A46B]" aria-hidden="true" />
      );
    case 'compass':
      return (
        <Compass size={18} className="text-amber-200" aria-hidden="true" />
      );
    case 'cpu':
      return <Cpu size={18} className="text-[#F3D1A8]" aria-hidden="true" />;
    case 'sprout':
      return <Sprout size={18} className="text-lime-300" aria-hidden="true" />;
    case 'film':
      return <Film size={18} className="text-lime-200" aria-hidden="true" />;
    case 'cog':
      return <Cog size={18} className="text-indigo-300" aria-hidden="true" />;
    case 'zap':
      return <Zap size={18} className="text-indigo-200" aria-hidden="true" />;
    case 'scanEye':
      return <ScanEye size={18} className="text-[#2EE6C5]" aria-hidden="true" />;
    case 'crosshair':
      return <Crosshair size={18} className="text-cyan-300" aria-hidden="true" />;
    case 'history':
      return <History size={18} className="text-[#99F6E4]" aria-hidden="true" />;
    case 'activity':
      return <Activity size={18} className="text-cyan-300" aria-hidden="true" />;
    case 'penTool':
      return <PenTool size={18} className="text-purple-300" aria-hidden="true" />;
    case 'box':
      return <Box size={18} className="text-sky-300" aria-hidden="true" />;
    case 'sliders':
      return (
        <SlidersHorizontal
          size={18}
          className="text-fuchsia-300"
          aria-hidden="true"
        />
      );
    case 'languages':
      return (
        <Languages size={18} className="text-[#F5C26B]" aria-hidden="true" />
      );
    case 'brainCircuit':
      return (
        <BrainCircuit size={18} className="text-rose-300" aria-hidden="true" />
      );
    case 'bookMarked':
      return (
        <BookMarked size={18} className="text-amber-200" aria-hidden="true" />
      );
    case 'cloud':
      return <Cloud size={18} className="text-rose-200" aria-hidden="true" />;
    case 'layers':
      return <Layers size={18} className="text-blue-300" aria-hidden="true" />;
    case 'scanLine':
      return <ScanLine size={18} className="text-sky-300" aria-hidden="true" />;
    case 'server':
      return <Server size={18} className="text-emerald-300" aria-hidden="true" />;
    case 'gitBranch':
      return <GitBranch size={18} className="text-slate-200" aria-hidden="true" />;
    case 'car':
      return <CarFront size={18} className="text-amber-300" aria-hidden="true" />;
    case 'pill':
      return <Pill size={18} className="text-rose-300" aria-hidden="true" />;
    case 'clapperboard':
      return (
        <Clapperboard size={18} className="text-teal-300" aria-hidden="true" />
      );
    case 'ear':
      return <Ear size={18} className="text-orange-300" aria-hidden="true" />;
    case 'waves':
      return <Waves size={18} className="text-purple-300" aria-hidden="true" />;
    case 'smartphone':
      return (
        <Smartphone size={18} className="text-cyan-300" aria-hidden="true" />
      );
    case 'messageCircle':
      return (
        <MessageCircle size={18} className="text-blue-300" aria-hidden="true" />
      );
    case 'video':
      return <Video size={18} className="text-sky-300" aria-hidden="true" />;
    case 'thermometer':
      return (
        <Thermometer size={18} className="text-orange-300" aria-hidden="true" />
      );
    case 'bell':
      return <Bell size={18} className="text-amber-300" aria-hidden="true" />;
    case 'batteryCharging':
      return (
        <BatteryCharging
          size={18}
          className="text-teal-300"
          aria-hidden="true"
        />
      );
  }
}

/**
 * Self-contained Project Detail Modal.
 * Renders strictly using the project's own signature theme (independent of site Light/Dark mode)
 * with silky-smooth GPU-composited entrance, exit, and tab transitions.
 */
export function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (typeof document === 'undefined') {
    return null;
  }

  const activeTheme = project?.theme ?? DEFAULT_THEME;

  return createPortal(
    <AnimatePresence mode="wait">
      {project && (
        <motion.div
          key="project-detail-backdrop"
          data-testid="project-detail-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#02040A]/76 p-2.5 sm:p-6 backdrop-blur-md"
        >
          <motion.div
            key={`project-modal-${project.id}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-detail-heading"
            dir="rtl"
            data-testid="project-detail-modal"
            data-project-theme={activeTheme.id}
            data-cursor-accent={activeTheme.primaryHex}
            data-cursor-surface="dark"
            initial={{ opacity: 0, scale: 0.935, y: 22 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{
              opacity: 0,
              scale: 0.96,
              y: 12,
              transition: { duration: 0.22, ease: [0.4, 0, 1, 1] },
            }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            style={{ willChange: 'transform, opacity' }}
            onClick={(event) => event.stopPropagation()}
            className={`relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border text-slate-100 ${activeTheme.modalSurfaceClass}`}
          >
            {/* Top-Edge Project Signature Rim Accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px]"
              style={{ background: activeTheme.rimGradient }}
            />

            {/* Sticky Modal Header Bar (Single-Line Responsive, Zero Ellipsis) */}
            <div
              className={`relative z-10 flex items-center justify-between gap-2 sm:gap-4 border-b border-white/[0.08] px-3.5 py-3.5 sm:px-7 sm:py-4 backdrop-blur-md ${activeTheme.modalHeaderClass}`}
            >
              <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
                <span
                  className={`inline-flex shrink-0 items-center rounded-full border px-2.5 sm:px-3 py-0.5 sm:py-1 text-[10.5px] sm:text-xs font-semibold whitespace-nowrap ${activeTheme.badgeClass}`}
                >
                  {project.categoryLabel}
                </span>
                <span className="whitespace-nowrap text-[clamp(11px,3.1vw,16px)] font-bold text-white">
                  {project.title}
                </span>
              </div>

              <button
                type="button"
                data-testid="close-modal-button"
                onClick={onClose}
                aria-label="بستن جزئیات پروژه"
                className={`flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 ${activeTheme.closeButtonClass}`}
              >
                <X size={17} />
              </button>
            </div>

            {/* Scrollable Body with Isolated Project Scrollbar */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.34, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className={`${activeTheme.scrollbarClass} flex-1 space-y-7 sm:space-y-8 overflow-y-auto px-4 py-5 sm:px-7 sm:py-7 [scrollbar-gutter:stable]`}
            >
              {/* A. TOP SECTION — MULTI-TAB MEDIA SHOWCASE STAGE (Omitted cleanly for text/science-only projects with mediaTabs: []) */}
              {(project.mediaTabs === undefined || project.mediaTabs.length > 0) ? (
                <MediaShowcaseStage
                  slug={project.slug}
                  projectTitle={project.title}
                  tabs={project.mediaTabs}
                  staticGalleryImages={project.staticGalleryImages}
                  gallerySlots={project.gallerySlots}
                  presentationFormat={project.presentationFormat}
                  previewTabLabel={project.previewTabLabel}
                  theme={activeTheme}
                />
              ) : project.slug === 'liquid-density' ? (
                <LiquidDensityShowcase />
              ) : null}

              {/* B. MIDDLE SECTION — TWO-COLUMN GRID (DESCRIPTION + STUDENT INFO) */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
                {/* Main Column (Right in RTL): Flagship Project Overview */}
                <div className="space-y-6 lg:col-span-8">
                  <div className="space-y-2.5">
                    <h2
                      id="project-detail-heading"
                      className="text-[clamp(16px,4.3vw,24px)] font-black leading-snug tracking-tight text-white"
                    >
                      {project.detailHeading}
                    </h2>
                    <p
                      className={`text-[13px] sm:text-[15px] font-semibold leading-relaxed ${activeTheme.hookTextClass}`}
                    >
                      {project.detailHook}
                    </p>
                  </div>

                  {/* Overview Paragraphs */}
                  <div className="space-y-3.5 text-[13.5px] sm:text-[15px] leading-[1.9] text-slate-300">
                    {project.overviewParagraphs.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>

                  {/* 4 Highlight Cards (2x2 Mini-Grid) */}
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    {project.highlights.map((feature) => (
                      <div
                        key={feature.id}
                        className={`rounded-2xl border p-4 transition-colors duration-200 ${activeTheme.highlightCardClass}`}
                      >
                        <div className="mb-2.5 flex items-center gap-2.5">
                          <div
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${activeTheme.highlightIconBoxClass}`}
                          >
                            <HighlightIcon icon={feature.icon} />
                          </div>
                          <h3 className="text-sm font-bold text-white">
                            {feature.title}
                          </h3>
                        </div>
                        <p className="text-xs sm:text-[13px] leading-relaxed text-slate-400">
                          {feature.description}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Key Tags / Capabilities */}
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {project.capabilities.map((capability) => (
                      <span
                        key={capability}
                        className="inline-flex items-center rounded-full border border-white/[0.1] bg-white/[0.05] px-3.5 py-1.5 text-xs font-medium text-slate-200 whitespace-nowrap"
                      >
                        {capability}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Side Column (Left in RTL): Student Info Card (Project Signature Palette) */}
                <aside
                  className={`relative overflow-hidden rounded-2xl border p-5 sm:p-6 lg:col-span-4 ${activeTheme.creatorCardClass}`}
                >
                  {/* Top Signature Rim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                    style={{ background: activeTheme.rimGradient }}
                  />

                  <h3 className="mb-5 text-sm font-bold tracking-tight text-slate-200">
                    اطلاعات دانش‌آموز
                  </h3>

                  {/* Glowing Monogram Avatar */}
                  <div className="mb-6 flex flex-col items-center text-center">
                    <div className="relative flex h-20 w-20 items-center justify-center">
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full"
                        style={{ background: activeTheme.avatarGlowCss }}
                      />
                      <div
                        className={`relative flex h-18 w-18 items-center justify-center rounded-full border ${activeTheme.avatarCircleClass}`}
                      >
                        <span className="text-3xl font-black text-white">
                          {project.creator.monogram}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Structured Info Rows */}
                  <dl className="space-y-3.5 text-xs sm:text-[13px]">
                    <div className="flex items-start justify-between gap-3">
                      <dt className="flex shrink-0 items-center gap-2 text-slate-400 whitespace-nowrap">
                        <User
                          size={14}
                          className={activeTheme.metaIconPrimaryClass}
                          aria-hidden="true"
                        />
                        <span>نام و نام خانوادگی</span>
                      </dt>
                      <dd className="text-end font-bold leading-snug text-white">
                        {project.creator.fullName}
                      </dd>
                    </div>

                    <div className="flex items-start justify-between gap-3">
                      <dt className="flex shrink-0 items-center gap-2 text-slate-400 whitespace-nowrap">
                        <GraduationCap
                          size={14}
                          className={activeTheme.metaIconSecondaryClass}
                          aria-hidden="true"
                        />
                        <span>پایه و مدرسه</span>
                      </dt>
                      <dd className="text-end font-semibold text-slate-100">
                        {project.creator.gradeAndMajor}
                      </dd>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <dt className="flex shrink-0 items-center gap-2 text-slate-400 whitespace-nowrap">
                        <Layers
                          size={14}
                          className={activeTheme.metaIconPrimaryClass}
                          aria-hidden="true"
                        />
                        <span>بخش جشنواره</span>
                      </dt>
                      <dd className="text-end">
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${activeTheme.badgeClass}`}
                        >
                          {project.creator.festivalSection}
                        </span>
                      </dd>
                    </div>

                    <div className="flex items-start justify-between gap-3">
                      <dt className="flex shrink-0 items-center gap-2 text-slate-400 whitespace-nowrap">
                        <Compass
                          size={14}
                          className={activeTheme.metaIconSecondaryClass}
                          aria-hidden="true"
                        />
                        <span>نقش در پروژه</span>
                      </dt>
                      <dd className="text-end font-semibold text-slate-100">
                        {project.creator.role}
                      </dd>
                    </div>
                  </dl>

                  {/* Short Visionary Bio Line (only shown when provided) */}
                  {project.creator.bio && (
                    <p className="mt-5 border-t border-white/[0.08] pt-4 text-xs leading-relaxed text-slate-400">
                      {project.creator.bio}
                    </p>
                  )}
                </aside>
              </div>

              {/* C. BOTTOM SECTION — UNIFORM BRANDED CONTACT & LINKS ROW (only when links exist) */}
              {project.contactLinks.length > 0 && (
                <ContactLinksRow
                  links={project.contactLinks}
                  theme={activeTheme}
                />
              )}
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
