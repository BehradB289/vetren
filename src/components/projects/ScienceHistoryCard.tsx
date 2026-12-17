import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface ScienceHistoryCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * History of Science & Modern Tech ("تاریخ علم و فناوری نوین") Featured Bento Card.
 * Minimalist Archival Copper-Bronze & Astrolabe Timeline aesthetic, 100% isolated from
 * the site's Light/Dark & orange switcher. Pure inline SVG + GPU-composited transforms.
 */
export function ScienceHistoryCard({ project, onOpen }: ScienceHistoryCardProps) {
  const [pointerHovered, setPointerHovered] = useState(false);
  const { isTouchHolding, consumeLongPress, touchHandlers } = useTouchHoldPreview();
  const isHovered = pointerHovered || isTouchHolding;

  const handleClick = () => {
    if (consumeLongPress()) return;
    onOpen(project);
  };

  return (
    <motion.button
      type="button"
      data-testid="science-history-bento-card"
      data-project-theme={project.theme?.id ?? 'chronicle-copper-bronze'}
      data-cursor-accent={project.theme?.primaryHex ?? '#E2A46B'}
      data-cursor-surface="dark"
      onClick={handleClick}
      onMouseEnter={() => setPointerHovered(true)}
      onMouseLeave={() => setPointerHovered(false)}
      onFocus={() => setPointerHovered(true)}
      onBlur={() => setPointerHovered(false)}
      {...touchHandlers}
      aria-label={`مشاهده جزئیات پروژه ${project.title}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      whileTap={{ scale: 0.992 }}
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-amber-200/20 bg-gradient-to-b from-[#1C120C] via-[#110B08] to-[#080504] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(14,8,4,0.28)] transition-all duration-300 hover:border-amber-300/45 hover:shadow-[0_20px_54px_rgba(14,8,4,0.42),0_0_38px_rgba(226,164,107,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/75 cursor-pointer"
    >
      {/* Clean Subtle Archival Dot Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45 transition-opacity duration-300 group-hover:opacity-75"
        style={{
          backgroundImage:
            'radial-gradient(rgba(226, 164, 107, 0.16) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
          maskImage:
            'radial-gradient(ellipse 80% 78% at 50% 45%, black 30%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 78% at 50% 45%, black 30%, transparent 100%)',
        }}
      />

      {/* Top-Edge Copper-Bronze Rim */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
          isHovered ? 'animate-mitrax-aurora opacity-100' : 'opacity-82'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 3%, #9A5B32 24%, #E2A46B 52%, #F3D1A8 78%, transparent 97%)',
        }}
      />

      {/* Soft Upper Copper Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[86%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.92 : 0.58,
          background:
            'radial-gradient(ellipse at 50% 28%, rgba(226, 164, 107, 0.15) 0%, rgba(194, 120, 73, 0.06) 48%, transparent 74%)',
        }}
      />

      {/* Subtle PPTX Tag Revealed Only on Hover / Touch-Hold */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{
          opacity: isHovered ? 0.9 : 0,
          y: isHovered ? 0 : 6,
        }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        dir="ltr"
        className="pointer-events-none absolute top-[23%] left-6 rounded border border-amber-300/35 bg-amber-500/12 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-amber-100"
      >
        PPTX
      </motion.span>

      {/* Top Row: Category + History Badge + Expand Arrow */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-amber-300/30 bg-amber-500/12 px-3 py-1 text-xs font-semibold text-amber-100 shadow-[0_0_16px_rgba(226,164,107,0.16)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-amber-200/25 bg-amber-400/10 px-2.5 py-1 text-[11px] font-medium text-[#F3D1A8] whitespace-nowrap">
              {project.badgeLabel}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-amber-300/45 group-hover:bg-amber-500/14 group-hover:text-amber-100 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Minimalist Astrolabe & Science Timeline Arc SVG */}
      <div className="relative z-10 my-3 flex flex-1 items-center justify-center">
        <svg
          viewBox="0 0 240 150"
          className="h-[132px] sm:h-[146px] w-full max-w-[240px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="sh-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F3D1A8" stopOpacity="0.62" />
              <stop offset="50%" stopColor="#E2A46B" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#9A5B32" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="sh-arc" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#9A5B32" stopOpacity="0.35" />
              <stop offset="50%" stopColor="#E2A46B" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#F3D1A8" stopOpacity="0.45" />
            </linearGradient>
          </defs>

          {/* Soft Center Astrolabe Glow */}
          <circle
            cx="120"
            cy="75"
            r={isHovered ? '42' : '32'}
            fill="url(#sh-glow)"
            style={{
              opacity: isHovered ? 0.92 : 0.6,
              transition: 'opacity 420ms ease',
            }}
          />

          {/* Horizontal Chronological Axis */}
          <line
            x1="44"
            y1="75"
            x2="196"
            y2="75"
            stroke="url(#sh-arc)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />

          {/* Era Milestone Dots (Ancient -> Classical -> Modern Tech) */}
          <circle cx="54" cy="75" r="3.5" fill="#C27849" />
          <circle cx="186" cy="75" r="3.8" fill="#F3D1A8" />
          <circle
            cx="186"
            cy="75"
            r="8.5"
            fill="none"
            stroke={isHovered ? 'rgba(243, 209, 168, 0.72)' : 'rgba(243, 209, 168, 0.28)'}
            strokeWidth="1.2"
            className="transition-colors duration-300"
          />

          {/* Central Rotating Astrolabe Rings (Smooth GPU Rotation on Hover / Touch-Hold) */}
          <g
            style={{
              transformOrigin: '120px 75px',
              transform: isHovered ? 'rotate(32deg) scale(1.05)' : 'rotate(0deg) scale(1)',
              transition: 'transform 620ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <circle
              cx="120"
              cy="75"
              r="42"
              fill="none"
              stroke={isHovered ? 'rgba(226, 164, 107, 0.72)' : 'rgba(226, 164, 107, 0.36)'}
              strokeWidth="1.4"
              strokeDasharray="6 4"
              className="transition-colors duration-300"
            />
            <circle
              cx="120"
              cy="75"
              r="28"
              fill="rgba(226, 164, 107, 0.05)"
              stroke={isHovered ? 'rgba(243, 209, 168, 0.85)' : 'rgba(226, 164, 107, 0.5)'}
              strokeWidth="1.5"
              className="transition-colors duration-300"
            />
            {/* Astrolabe Meridian Pointers */}
            <line
              x1="120"
              y1="27"
              x2="120"
              y2="41"
              stroke="#E2A46B"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <line
              x1="120"
              y1="109"
              x2="120"
              y2="123"
              stroke="#E2A46B"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </g>

          {/* Crisp Central Compass Star Core */}
          <circle
            cx="120"
            cy="75"
            r="6.5"
            fill="#1C120C"
            stroke="#F3D1A8"
            strokeWidth="1.8"
          />
          <circle cx="120" cy="75" r="2.2" fill="#FEF3C7" />
        </svg>
      </div>

      {/* Bottom Title & Single-Line Fluid Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="whitespace-nowrap text-[clamp(15px,4.2vw,22px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-amber-100">
          {project.title}
        </h2>
        <p className="whitespace-nowrap text-[clamp(10.5px,3vw,14px)] leading-relaxed text-amber-100/70">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
