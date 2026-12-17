import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface IdeationGovernanceCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Ideation in Management & Governance ("ایده‌پردازی در مدیریت و حکمرانی") Featured Bento Card.
 * Minimalist Arctic Slate-Teal architectural aesthetic, 100% isolated from the site's
 * Light/Dark & orange switcher. Pure inline SVG + GPU-composited transforms.
 */
export function IdeationGovernanceCard({
  project,
  onOpen,
}: IdeationGovernanceCardProps) {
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
      data-testid="ideation-governance-bento-card"
      data-project-theme={project.theme?.id ?? 'ideation-slate-teal'}
      data-cursor-accent={project.theme?.primaryHex ?? '#2DD4BF'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-teal-400/20 bg-gradient-to-b from-[#0C1B20] via-[#081216] to-[#04090B] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(3,12,15,0.28)] transition-all duration-300 hover:border-teal-400/50 hover:shadow-[0_20px_54px_rgba(3,12,15,0.42),0_0_38px_rgba(45,212,191,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400/75 cursor-pointer"
    >
      {/* Clean Subtle Slate-Teal Dot Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45 transition-opacity duration-300 group-hover:opacity-75"
        style={{
          backgroundImage:
            'radial-gradient(rgba(45, 212, 191, 0.16) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
          maskImage:
            'radial-gradient(ellipse 80% 78% at 50% 45%, black 30%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 78% at 50% 45%, black 30%, transparent 100%)',
        }}
      />

      {/* Top-Edge Arctic Slate-Teal Rim */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
          isHovered ? 'animate-mitrax-aurora opacity-100' : 'opacity-82'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 3%, #0D9488 24%, #2DD4BF 52%, #94A3B8 78%, transparent 97%)',
        }}
      />

      {/* Soft Upper Teal Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[86%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.92 : 0.58,
          background:
            'radial-gradient(ellipse at 50% 28%, rgba(45, 212, 191, 0.15) 0%, rgba(148, 163, 184, 0.06) 48%, transparent 74%)',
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
        className="pointer-events-none absolute top-[23%] left-6 rounded border border-teal-400/40 bg-teal-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-teal-200"
      >
        PPTX
      </motion.span>

      {/* Top Row: Category + Humanities Badge + Expand Arrow */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-teal-400/35 bg-teal-500/14 px-3 py-1 text-xs font-semibold text-teal-200 shadow-[0_0_16px_rgba(45,212,191,0.16)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-slate-300/25 bg-slate-400/10 px-2.5 py-1 text-[11px] font-medium text-slate-200 whitespace-nowrap">
              {project.badgeLabel}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-teal-400/50 group-hover:bg-teal-500/16 group-hover:text-teal-100 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Minimalist Geometric Governance & Strategy Nodes SVG */}
      <div className="relative z-10 my-3 flex flex-1 items-center justify-center">
        <svg
          viewBox="0 0 220 150"
          className="h-[132px] sm:h-[146px] w-full max-w-[220px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="ig-core-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#5EEAD4" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#14B8A6" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0D9488" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ig-diamond" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5EEAD4" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#94A3B8" stopOpacity="0.55" />
            </linearGradient>
          </defs>

          {/* Soft Center Glow */}
          <circle
            cx="110"
            cy="75"
            r={isHovered ? '40' : '30'}
            fill="url(#ig-core-glow)"
            style={{
              opacity: isHovered ? 0.92 : 0.6,
              transition: 'opacity 420ms ease',
            }}
          />

          {/* Outer Architectural Frame (Expands subtly on hover) */}
          <g
            style={{
              transformOrigin: '110px 75px',
              transform: isHovered ? 'scale(1.06) rotate(45deg)' : 'scale(1) rotate(45deg)',
              transition: 'transform 560ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <rect
              x="76"
              y="41"
              width="68"
              height="68"
              rx="12"
              fill="rgba(20, 184, 166, 0.05)"
              stroke="url(#ig-diamond)"
              strokeWidth="1.5"
            />
          </g>

          {/* Inner Counter-Rotated Accent Diamond */}
          <g
            style={{
              transformOrigin: '110px 75px',
              transform: isHovered ? 'scale(0.96)' : 'scale(1)',
              transition: 'transform 520ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <rect
              x="86"
              y="51"
              width="48"
              height="48"
              rx="10"
              fill="none"
              stroke={isHovered ? 'rgba(94, 234, 212, 0.58)' : 'rgba(148, 163, 184, 0.32)'}
              strokeWidth="1.3"
              className="transition-colors duration-300"
            />
          </g>

          {/* Subtle Connection Spokes */}
          <line
            x1="110"
            y1="27"
            x2="110"
            y2="123"
            stroke="rgba(45, 212, 191, 0.24)"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          <line
            x1="62"
            y1="75"
            x2="158"
            y2="75"
            stroke="rgba(45, 212, 191, 0.24)"
            strokeWidth="1"
            strokeDasharray="3 4"
          />

          {/* 4 Strategy Vertex Nodes */}
          <circle cx="110" cy="27" r="3.6" fill="#5EEAD4" />
          <circle cx="158" cy="75" r="3.4" fill="#94A3B8" />
          <circle cx="110" cy="123" r="3.6" fill="#2DD4BF" />
          <circle cx="62" cy="75" r="3.4" fill="#94A3B8" />

          {/* Central Node */}
          <circle
            cx="110"
            cy="75"
            r="7.5"
            fill="#0F2C30"
            stroke="#5EEAD4"
            strokeWidth="2"
          />
          <circle cx="110" cy="75" r="2.6" fill="#CCFBF1" />
        </svg>
      </div>

      {/* Bottom Title & Single-Line Fluid Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="whitespace-nowrap text-[clamp(14px,3.9vw,21px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-teal-100">
          {project.title}
        </h2>
        <p className="whitespace-nowrap text-[clamp(10.5px,3vw,14px)] leading-relaxed text-teal-100/70">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
