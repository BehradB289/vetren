import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface RecycledElevatorKidsCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Recycled Elevator / Lift ("دست‌ساخته علمی — آسانسور و بالابر") Kindergarten Bento Card.
 * Deep Shaft-Indigo, Lift Violet & Signal Coral aesthetic,
 * 100% isolated from the site's Light/Dark & orange switcher.
 */
export function RecycledElevatorKidsCard({
  project,
  onOpen,
}: RecycledElevatorKidsCardProps) {
  const [pointerHovered, setPointerHovered] = useState(false);
  const { isTouchHolding, consumeLongPress, touchHandlers } =
    useTouchHoldPreview();
  const isHovered = pointerHovered || isTouchHolding;

  const handleClick = () => {
    if (consumeLongPress()) return;
    onOpen(project);
  };

  return (
    <motion.button
      type="button"
      data-testid="recycled-elevator-kids-bento-card"
      data-project-theme={project.theme?.id ?? 'elevator-indigo-coral'}
      data-cursor-accent={project.theme?.primaryHex ?? '#818CF8'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-indigo-400/24 bg-gradient-to-b from-[#0E0C1C] via-[#090813] to-[#05050B] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(6,5,16,0.58)] transition-all duration-300 hover:border-indigo-400/54 hover:shadow-[0_20px_54px_rgba(6,5,16,0.7),0_0_40px_rgba(129,140,248,0.18),0_0_26px_rgba(251,113,133,0.13)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/75 cursor-pointer"
    >
      {/* Vertical Shaft Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-38 transition-opacity duration-300 group-hover:opacity-72"
        style={{
          backgroundImage:
            'linear-gradient(rgba(129, 140, 248, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(251, 113, 133, 0.06) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          maskImage:
            'radial-gradient(ellipse 80% 76% at 50% 48%, black 24%, transparent 96%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 76% at 50% 48%, black 24%, transparent 96%)',
        }}
      />

      {/* Top Rim */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
          isHovered ? 'animate-mitrax-aurora opacity-100' : 'opacity-85'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 3%, #818CF8 28%, #FB7185 58%, #C4B5FD 84%, transparent 97%)',
        }}
      />

      {/* Upper Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[88%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.94 : 0.6,
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(129, 140, 248, 0.17) 0%, rgba(251, 113, 133, 0.09) 52%, transparent 74%)',
        }}
      />

      {/* Hover Micro-Tags */}
      <div aria-hidden="true" className="pointer-events-none">
        <motion.span
          initial={false}
          animate={{ opacity: isHovered ? 0.94 : 0, y: isHovered ? 0 : 6 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] right-6 rounded border border-indigo-400/42 bg-indigo-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-indigo-200"
        >
          PULLEY
        </motion.span>
        <motion.span
          initial={false}
          animate={{ opacity: isHovered ? 0.92 : 0, y: isHovered ? 0 : 6 }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-6 rounded border border-rose-400/42 bg-rose-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-rose-200"
        >
          LIFT CABIN
        </motion.span>
      </div>

      {/* Top Row */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-indigo-400/38 bg-indigo-500/16 px-3 py-1 text-xs font-semibold text-indigo-100 shadow-[0_0_16px_rgba(129,140,248,0.2)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-rose-400/34 bg-rose-500/12 px-2.5 py-1 text-[11px] font-medium text-rose-200 whitespace-nowrap">
              {project.badgeLabel}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-indigo-400/52 group-hover:bg-indigo-500/16 group-hover:text-indigo-100 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Elevator Shaft, Pulley Wheel & Moving Lift Cabin SVG */}
      <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 264 126"
          className="h-[112px] sm:h-[124px] w-full max-w-[264px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="el-halo" cx="50%" cy="54%" r="52%">
              <stop offset="0%" stopColor="#818CF8" stopOpacity="0.22" />
              <stop offset="56%" stopColor="#FB7185" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#090813" stopOpacity="0" />
            </radialGradient>
          </defs>

          <ellipse cx="132" cy="64" rx="92" ry="46" fill="url(#el-halo)" />

          {/* Outer Elevator Shaft Frame */}
          <rect
            x="96"
            y="18"
            width="72"
            height="92"
            rx="8"
            fill="#0D0C1D"
            stroke="rgba(129, 140, 248, 0.45)"
            strokeWidth="1.7"
          />

          {/* Top Pulley Wheel */}
          <circle cx="132" cy="28" r="7" fill="#171530" stroke="#FB7185" strokeWidth="1.8" />
          <circle cx="132" cy="28" r="2.2" fill="#FDA4AF" />

          {/* Guide Rails & Lifting Cable */}
          <line x1="106" y1="22" x2="106" y2="106" stroke="rgba(129, 140, 248, 0.25)" strokeWidth="1.2" />
          <line x1="158" y1="22" x2="158" y2="106" stroke="rgba(129, 140, 248, 0.25)" strokeWidth="1.2" />
          <line x1="132" y1="35" x2="132" y2="62" stroke="#C4B5FD" strokeWidth="1.6" />

          {/* Moving Lift Cabin */}
          <g
            style={{
              transformOrigin: '132px 76px',
              transform: isHovered ? 'translateY(-12px)' : 'translateY(0px)',
              transition: 'transform 460ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <rect
              x="110"
              y="60"
              width="44"
              height="34"
              rx="6"
              fill="#191636"
              stroke="#818CF8"
              strokeWidth="2"
            />
            <line x1="132" y1="60" x2="132" y2="94" stroke="rgba(196, 181, 253, 0.45)" strokeWidth="1.2" />
            <rect x="116" y="66" width="12" height="14" rx="2" fill="rgba(129, 140, 248, 0.22)" />
            <rect x="136" y="66" width="12" height="14" rx="2" fill="rgba(129, 140, 248, 0.22)" />
          </g>

          {/* Up / Down Indicator Arrows */}
          <g fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 184 54 L 190 46 L 196 54" stroke="#FB7185" />
            <path d="M 184 70 L 190 78 L 196 70" stroke="#818CF8" strokeOpacity="0.7" />
          </g>
        </svg>

        {/* Sleek Status Pill */}
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full border border-indigo-400/28 bg-[#0D0B1B]/92 px-3.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.5)]"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-indigo-400"
            style={{
              boxShadow: isHovered
                ? '0 0 10px rgba(129, 140, 248, 0.95)'
                : '0 0 5px rgba(129, 140, 248, 0.55)',
            }}
          />
          <span className="font-mono text-[10.5px] font-semibold tracking-wide text-slate-200">
            Pulley · Cabin · Lift
          </span>
          <span className="rounded border border-rose-400/38 bg-rose-500/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-rose-200">
            VIDEO
          </span>
        </div>
      </div>

      {/* Bottom Title & Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="text-[clamp(15px,4vw,20.5px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-indigo-100">
          {project.title}
        </h2>
        <p className="text-[clamp(11px,2.9vw,13.5px)] leading-relaxed text-slate-300/82">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
