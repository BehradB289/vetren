import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface NuclearReactorCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Nuclear Reactor Simulation ("شبیه‌سازی راکتور هسته‌ای") Featured Bento Card.
 * Minimalist Cherenkov Cobalt-Indigo & Turbine Core aesthetic, 100% isolated from
 * the site's Light/Dark & orange switcher. Pure inline SVG + GPU-composited transforms.
 */
export function NuclearReactorCard({
  project,
  onOpen,
}: NuclearReactorCardProps) {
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
      data-testid="nuclear-reactor-bento-card"
      data-project-theme={project.theme?.id ?? 'reactor-cobalt-indigo'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-indigo-300/20 bg-gradient-to-b from-[#0C1024] via-[#080B18] to-[#050710] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(4,6,18,0.3)] transition-all duration-300 hover:border-indigo-400/45 hover:shadow-[0_20px_54px_rgba(4,6,18,0.44),0_0_38px_rgba(129,140,248,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/75 cursor-pointer"
    >
      {/* Clean Subtle Cherenkov Dot Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45 transition-opacity duration-300 group-hover:opacity-75"
        style={{
          backgroundImage:
            'radial-gradient(rgba(129, 140, 248, 0.16) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
          maskImage:
            'radial-gradient(ellipse 80% 78% at 50% 45%, black 30%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 78% at 50% 45%, black 30%, transparent 100%)',
        }}
      />

      {/* Top-Edge Cobalt-Indigo Rim */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
          isHovered ? 'animate-mitrax-aurora opacity-100' : 'opacity-82'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 3%, #4338CA 24%, #818CF8 52%, #C7D2FE 78%, transparent 97%)',
        }}
      />

      {/* Soft Upper Cobalt Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[86%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.92 : 0.58,
          background:
            'radial-gradient(ellipse at 50% 28%, rgba(129, 140, 248, 0.16) 0%, rgba(99, 102, 241, 0.06) 48%, transparent 74%)',
        }}
      />

      {/* Subtle PHOTO Tag Revealed Only on Hover / Touch-Hold */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{
          opacity: isHovered ? 0.9 : 0,
          y: isHovered ? 0 : 6,
        }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        dir="ltr"
        className="pointer-events-none absolute top-[23%] left-6 rounded border border-indigo-400/35 bg-indigo-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-indigo-200"
      >
        PHOTO
      </motion.span>

      {/* Top Row: Category + Simulation Badge + Expand Arrow */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-indigo-400/32 bg-indigo-500/14 px-3 py-1 text-xs font-semibold text-indigo-200 shadow-[0_0_16px_rgba(129,140,248,0.16)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-indigo-300/25 bg-indigo-400/10 px-2.5 py-1 text-[11px] font-medium text-indigo-100 whitespace-nowrap">
              {project.badgeLabel}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-indigo-400/45 group-hover:bg-indigo-500/16 group-hover:text-indigo-200 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Minimalist Reactor Turbine Core SVG */}
      <div className="relative z-10 my-3 flex flex-1 items-center justify-center">
        <svg
          viewBox="0 0 240 150"
          className="h-[132px] sm:h-[146px] w-full max-w-[240px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="nr-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#C7D2FE" stopOpacity="0.58" />
              <stop offset="50%" stopColor="#818CF8" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#4338CA" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Soft Cherenkov Core Glow */}
          <circle
            cx="120"
            cy="75"
            r={isHovered ? '44' : '34'}
            fill="url(#nr-glow)"
            style={{
              opacity: isHovered ? 0.92 : 0.6,
              transition: 'opacity 420ms ease',
            }}
          />

          {/* Outer Containment Ring */}
          <circle
            cx="120"
            cy="75"
            r="46"
            fill="none"
            stroke={isHovered ? 'rgba(129, 140, 248, 0.56)' : 'rgba(129, 140, 248, 0.28)'}
            strokeWidth="1.25"
            strokeDasharray="8 5"
            className="transition-colors duration-300"
          />

          {/* Minimalist 3-Blade Turbine Rotor (Smooth GPU Spin on Hover / Touch-Hold) */}
          <g
            style={{
              transformOrigin: '120px 75px',
              transform: isHovered ? 'rotate(48deg) scale(1.06)' : 'rotate(0deg) scale(1)',
              transition: 'transform 640ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <circle
              cx="120"
              cy="75"
              r="32"
              fill="rgba(129, 140, 248, 0.05)"
              stroke={isHovered ? 'rgba(199, 210, 254, 0.72)' : 'rgba(129, 140, 248, 0.42)'}
              strokeWidth="1.35"
              className="transition-colors duration-300"
            />
            {[0, 120, 240].map((angle) => (
              <path
                key={angle}
                d="M120 65 L127 46 A28 28 0 0 0 113 46 Z"
                fill="rgba(129, 140, 248, 0.2)"
                stroke="#C7D2FE"
                strokeWidth="1.25"
                strokeLinejoin="round"
                transform={`rotate(${angle} 120 75)`}
              />
            ))}
          </g>

          {/* Crisp Central Core Hub */}
          <circle
            cx="120"
            cy="75"
            r="7"
            fill="#0C1024"
            stroke="#C7D2FE"
            strokeWidth="1.8"
          />
          <circle cx="120" cy="75" r="2.4" fill="#EEF2FF" />
        </svg>
      </div>

      {/* Bottom Title & Single-Line Fluid Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="whitespace-nowrap text-[clamp(15px,4.2vw,22px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-indigo-200">
          {project.title}
        </h2>
        <p className="whitespace-nowrap text-[clamp(10.5px,3vw,14px)] leading-relaxed text-indigo-100/70">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
