import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  AudioLines,
  Compass,
  Eye,
  GraduationCap,
  Layers,
  ShieldCheck,
  User,
  Workflow,
  X,
} from 'lucide-react';
import type { ProjectHighlight, ProjectItem } from '../types/project';
import { MediaShowcaseStage } from './projects/MediaShowcaseStage';
import { ContactLinksRow } from './projects/ContactLinksRow';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const DEFAULT_RIM_GRADIENT =
  'linear-gradient(90deg, transparent 4%, #06B6D4 24%, #38BDF8 50%, #3B82F6 76%, transparent 96%)';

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

  const projectRimGradient = project?.theme?.rimGradient ?? DEFAULT_RIM_GRADIENT;
  const projectModalSurface =
    project?.theme?.modalSurfaceClass ??
    'border-cyan-400/20 bg-[#070A12]/97 shadow-[0_32px_95px_rgba(0,0,0,0.88),0_0_56px_rgba(56,189,248,0.16)]';
  const projectScrollClass =
    project?.theme?.scrollbarClass ?? 'project-scroll-blue';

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
            data-project-theme={project.theme?.id ?? 'default-obsidian-blue'}
            data-cursor-accent={project.theme?.primaryHex ?? '#38BDF8'}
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
            className={`relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border text-slate-100 ${projectModalSurface}`}
          >
            {/* Top-Edge Project Signature Rim Accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px]"
              style={{ background: projectRimGradient }}
            />

            {/* Sticky Modal Header Bar (Single-Line Responsive, Zero Ellipsis) */}
            <div className="relative z-10 flex items-center justify-between gap-2 sm:gap-4 border-b border-white/[0.08] bg-[#070A12]/94 px-3.5 py-3.5 sm:px-7 sm:py-4 backdrop-blur-md">
              <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
                <span className="inline-flex shrink-0 items-center rounded-full border border-cyan-400/35 bg-cyan-500/14 px-2.5 sm:px-3 py-0.5 sm:py-1 text-[10.5px] sm:text-xs font-semibold text-cyan-200 whitespace-nowrap">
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
                className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 hover:border-cyan-400/45 hover:bg-cyan-500/12 hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/75"
              >
                <X size={17} />
              </button>
            </div>

            {/* Scrollable Body with Isolated Project Scrollbar */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.34, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className={`${projectScrollClass} flex-1 space-y-7 sm:space-y-8 overflow-y-auto px-4 py-5 sm:px-7 sm:py-7 [scrollbar-gutter:stable]`}
            >
              {/* A. TOP SECTION — MULTI-TAB MEDIA SHOWCASE STAGE */}
              <MediaShowcaseStage
                slug={project.slug}
                projectTitle={project.title}
                tabs={project.mediaTabs}
              />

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
                    <p className="text-[13px] sm:text-[15px] font-semibold leading-relaxed text-cyan-300">
                      {project.detailHook}
                    </p>
                  </div>

                  {/* Two Punchy Overview Paragraphs */}
                  <div className="space-y-3.5 text-[13.5px] sm:text-[15px] leading-[1.9] text-slate-300">
                    {project.overviewParagraphs.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>

                  {/* 4 Visionary Highlight Cards (2x2 Mini-Grid) */}
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    {project.highlights.map((feature) => (
                      <div
                        key={feature.id}
                        className="rounded-2xl border border-white/[0.08] bg-[#0D1321]/85 p-4 transition-colors duration-200 hover:border-cyan-400/35"
                      >
                        <div className="mb-2.5 flex items-center gap-2.5">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-500/[0.08]">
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

                  {/* High-Level Capability Pills */}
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

                {/* Side Column (Left in RTL): Student Info Card (Obsidian + Cyan/Blue) */}
                <aside className="relative overflow-hidden rounded-2xl border border-cyan-400/20 bg-gradient-to-b from-[#0E1525]/95 to-[#080B13]/95 p-5 sm:p-6 lg:col-span-4">
                  {/* Glowing Cyan/Blue Top Border */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                    style={{ background: projectRimGradient }}
                  />

                  <h3 className="mb-5 text-sm font-bold tracking-tight text-slate-200">
                    اطلاعات دانش‌آموز
                  </h3>

                  {/* Glowing Blue/Cyan Monogram Avatar */}
                  <div className="mb-6 flex flex-col items-center text-center">
                    <div className="relative flex h-20 w-20 items-center justify-center">
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full"
                        style={{
                          background:
                            'radial-gradient(circle, rgba(56,189,248,0.36) 0%, rgba(59,130,246,0.16) 55%, transparent 78%)',
                        }}
                      />
                      <div className="relative flex h-18 w-18 items-center justify-center rounded-full border border-cyan-400/50 bg-gradient-to-br from-[#0F2744] to-[#080F1E] shadow-[0_10px_28px_rgba(56,189,248,0.28)]">
                        <span className="text-3xl font-black text-white">
                          {project.creator.monogram}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Structured Info Rows */}
                  <dl className="space-y-3.5 text-xs sm:text-[13px]">
                    <div className="flex items-center justify-between gap-3">
                      <dt className="flex items-center gap-2 text-slate-400 whitespace-nowrap">
                        <User
                          size={14}
                          className="text-cyan-400"
                          aria-hidden="true"
                        />
                        <span>نام و نام خانوادگی</span>
                      </dt>
                      <dd className="font-bold text-white whitespace-nowrap">
                        {project.creator.fullName}
                      </dd>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <dt className="flex items-center gap-2 text-slate-400 whitespace-nowrap">
                        <GraduationCap
                          size={14}
                          className="text-blue-400"
                          aria-hidden="true"
                        />
                        <span>پایه و رشته</span>
                      </dt>
                      <dd className="font-semibold text-slate-100 whitespace-nowrap">
                        {project.creator.gradeAndMajor}
                      </dd>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <dt className="flex items-center gap-2 text-slate-400 whitespace-nowrap">
                        <Layers
                          size={14}
                          className="text-cyan-400"
                          aria-hidden="true"
                        />
                        <span>بخش جشنواره</span>
                      </dt>
                      <dd>
                        <span className="inline-flex items-center rounded-full border border-cyan-400/40 bg-cyan-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-200 shadow-[0_0_12px_rgba(56,189,248,0.16)] whitespace-nowrap">
                          {project.creator.festivalSection}
                        </span>
                      </dd>
                    </div>

                    <div className="flex items-start justify-between gap-3">
                      <dt className="flex shrink-0 items-center gap-2 text-slate-400 whitespace-nowrap">
                        <Compass
                          size={14}
                          className="text-blue-400"
                          aria-hidden="true"
                        />
                        <span>نقش در پروژه</span>
                      </dt>
                      <dd className="text-end font-semibold text-slate-100">
                        {project.creator.role}
                      </dd>
                    </div>
                  </dl>

                  {/* Short Visionary Bio Line */}
                  <p className="mt-5 border-t border-white/[0.08] pt-4 text-xs leading-relaxed text-slate-400">
                    {project.creator.bio}
                  </p>
                </aside>
              </div>

              {/* C. BOTTOM SECTION — UNIFORM BRANDED CONTACT & LINKS ROW */}
              <ContactLinksRow links={project.contactLinks} />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
