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

function HighlightIcon({ icon }: { icon: ProjectHighlight['icon'] }) {
  switch (icon) {
    case 'eye':
      return <Eye size={18} className="text-cyan-300" aria-hidden="true" />;
    case 'workflow':
      return <Workflow size={18} className="text-indigo-300" aria-hidden="true" />;
    case 'audio':
      return <AudioLines size={18} className="text-emerald-300" aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck size={18} className="text-violet-300" aria-hidden="true" />;
  }
}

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

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-detail-backdrop"
          data-testid="project-detail-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.16 } }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/82 p-3 sm:p-6 backdrop-blur-lg"
        >
          <motion.div
            key={`project-modal-${project.id}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-detail-heading"
            dir="rtl"
            data-testid="project-detail-modal"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8, transition: { duration: 0.16 } }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/[0.12] bg-[#070910]/96 shadow-[0_32px_90px_rgba(0,0,0,0.92),0_0_50px_rgba(56,206,248,0.12)]"
          >
            {/* Top-Edge Aurora Rim Accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px]"
              style={{
                background:
                  'linear-gradient(90deg, transparent 4%, #818CF8 28%, #38CEF8 54%, #14D8AE 78%, transparent 96%)',
              }}
            />

            {/* Sticky Modal Header Bar */}
            <div className="relative z-10 flex items-center justify-between gap-4 border-b border-white/[0.08] bg-[#070910]/90 px-5 py-4 sm:px-7 backdrop-blur-xl">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="inline-flex shrink-0 items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-200">
                  {project.categoryLabel}
                </span>
                <span className="truncate text-sm sm:text-base font-bold text-white">
                  {project.title}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="بستن جزئیات پروژه"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-zinc-300 transition-colors hover:border-white/25 hover:bg-white/[0.1] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/75"
              >
                <X size={18} />
              </button>
            </div>

            {/* Scrollable Body with Sleek Obsidian-Aurora Scrollbar */}
            <div className="vitrine-scroll flex-1 space-y-8 overflow-y-auto px-5 py-6 sm:px-7 sm:py-7 [scrollbar-gutter:stable]">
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
                      className="text-xl sm:text-2xl font-black leading-snug tracking-tight text-white"
                    >
                      {project.detailHeading}
                    </h2>
                    <p className="text-sm sm:text-[15px] font-medium leading-relaxed text-cyan-200/95">
                      {project.detailHook}
                    </p>
                  </div>

                  {/* Two Punchy Overview Paragraphs */}
                  <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.9] text-zinc-300">
                    {project.overviewParagraphs.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>

                  {/* 4 Visionary Highlight Cards (2x2 Mini-Grid) */}
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    {project.highlights.map((feature) => (
                      <div
                        key={feature.id}
                        className="rounded-2xl border border-white/[0.08] bg-[#0B0F1A]/85 p-4 transition-colors duration-200 hover:border-cyan-400/30"
                      >
                        <div className="mb-2.5 flex items-center gap-2.5">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.09] bg-black/55 shadow-[0_0_16px_rgba(56,206,248,0.12)]">
                            <HighlightIcon icon={feature.icon} />
                          </div>
                          <h3 className="text-sm font-bold text-white">
                            {feature.title}
                          </h3>
                        </div>
                        <p className="text-xs sm:text-[13px] leading-relaxed text-zinc-400">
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
                        className="inline-flex items-center rounded-full border border-white/[0.1] bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-200"
                      >
                        {capability}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Side Column (Left in RTL): Student Info Card */}
                <aside className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-gradient-to-b from-[#0E1322]/95 to-[#080B14]/95 p-5 sm:p-6 lg:col-span-4">
                  {/* Glowing Aurora Top Border */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                    style={{
                      background:
                        'linear-gradient(90deg, transparent, #818CF8, #38CEF8, #14D8AE, transparent)',
                    }}
                  />

                  <h3 className="mb-5 text-sm font-bold tracking-tight text-zinc-200">
                    اطلاعات دانش‌آموز
                  </h3>

                  {/* Glowing Obsidian-Aurora Monogram Avatar */}
                  <div className="mb-6 flex flex-col items-center text-center">
                    <div className="relative flex h-20 w-20 items-center justify-center">
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full blur-xl"
                        style={{
                          background:
                            'radial-gradient(circle, rgba(56,206,248,0.34) 0%, rgba(129,140,248,0.28) 55%, transparent 78%)',
                        }}
                      />
                      <div
                        className="relative flex h-18 w-18 items-center justify-center rounded-full border border-cyan-300/40 shadow-[0_0_28px_rgba(56,206,248,0.24)]"
                        style={{
                          background:
                            'radial-gradient(circle at 30% 25%, #1F2944 0%, #0D111E 62%, #070910 100%)',
                        }}
                      >
                        <span className="text-3xl font-black text-white">
                          {project.creator.monogram}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Structured Info Rows */}
                  <dl className="space-y-3.5 text-xs sm:text-[13px]">
                    <div className="flex items-center justify-between gap-3">
                      <dt className="flex items-center gap-2 text-zinc-400">
                        <User size={14} className="text-cyan-300/80" aria-hidden="true" />
                        <span>نام و نام خانوادگی</span>
                      </dt>
                      <dd className="font-bold text-white">
                        {project.creator.fullName}
                      </dd>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <dt className="flex items-center gap-2 text-zinc-400">
                        <GraduationCap
                          size={14}
                          className="text-indigo-300/80"
                          aria-hidden="true"
                        />
                        <span>پایه و رشته</span>
                      </dt>
                      <dd className="font-semibold text-zinc-100">
                        {project.creator.gradeAndMajor}
                      </dd>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <dt className="flex items-center gap-2 text-zinc-400">
                        <Layers
                          size={14}
                          className="text-emerald-300/80"
                          aria-hidden="true"
                        />
                        <span>بخش جشنواره</span>
                      </dt>
                      <dd>
                        <span className="inline-flex items-center rounded-full border border-cyan-400/35 bg-cyan-400/12 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-200 shadow-[0_0_14px_rgba(56,206,248,0.16)]">
                          {project.creator.festivalSection}
                        </span>
                      </dd>
                    </div>

                    <div className="flex items-start justify-between gap-3">
                      <dt className="flex shrink-0 items-center gap-2 text-zinc-400">
                        <Compass
                          size={14}
                          className="text-violet-300/80"
                          aria-hidden="true"
                        />
                        <span>نقش در پروژه</span>
                      </dt>
                      <dd className="text-end font-semibold text-zinc-100">
                        {project.creator.role}
                      </dd>
                    </div>
                  </dl>

                  {/* Short Visionary Bio Line */}
                  <p className="mt-5 border-t border-white/[0.08] pt-4 text-xs leading-relaxed text-zinc-400">
                    {project.creator.bio}
                  </p>
                </aside>
              </div>

              {/* C. BOTTOM SECTION — UNIFORM BRANDED CONTACT & LINKS ROW */}
              <ContactLinksRow links={project.contactLinks} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
