import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface SolarSystemKidsCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Solar System ("منظومه شمسی") Kindergarten Featured Bento Card.
 * Deep Cosmic Navy-Obsidian, Solar Amber, Planetary Cyan & Saturn Rose-Gold aesthetic,
 * 100% isolated from the site's Light/Dark & orange switcher. Pure inline SVG + GPU transforms.
 */
export function SolarSystemKidsCard({
  project,
  onOpen,
}: SolarSystemKidsCardProps) {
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
      data-testid="solar-system-kids-bento-card"
      data-project-theme={project.theme?.id ?? 'solar-system-cosmos'}
      data-cursor-accent={project.theme?.primaryHex ?? '#F59E0B'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-amber-400/24 bg-gradient-to-b from-[#070B19] via-[#050813] to-[#03050C] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(3,6,15,0.6)] transition-all duration-300 hover:border-amber-400/54 hover:shadow-[0_20px_54px_rgba(3,6,15,0.72),0_0_40px_rgba(245,158,11,0.18),0_0_28px_rgba(56,189,248,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75 cursor-pointer"
    >
      {/* Subtle Starfield Coordinate Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-38 transition-opacity duration-300 group-hover:opacity-72"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255, 255, 255, 0.16) 1px, transparent 1px), radial-gradient(rgba(56, 189, 248, 0.14) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          backgroundPosition: '0 0, 14px 14px',
          maskImage:
            'radial-gradient(ellipse 80% 76% at 50% 48%, black 24%, transparent 96%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 76% at 50% 48%, black 24%, transparent 96%)',
        }}
      />

      {/* Top-Edge Signature Rim (Solar Amber -> Planetary Cyan -> Saturn Rose) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
          isHovered ? 'animate-mitrax-aurora opacity-100' : 'opacity-85'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 3%, #F59E0B 26%, #38BDF8 54%, #F472B6 82%, transparent 97%)',
        }}
      />

      {/* Soft Upper Solar-Cosmic Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[88%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.94 : 0.6,
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(245, 158, 11, 0.16) 0%, rgba(56, 189, 248, 0.11) 52%, transparent 74%)',
        }}
      />

      {/* Symmetrical Cosmos Micro-Tags Revealed on Hover / Touch-Hold */}
      <div aria-hidden="true" className="pointer-events-none">
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.94 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] right-6 rounded border border-amber-400/42 bg-amber-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-amber-200"
        >
          SOLAR SYSTEM
        </motion.span>
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.92 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-6 rounded border border-sky-400/42 bg-sky-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-sky-200"
        >
          COSMOS
        </motion.span>
      </div>

      {/* Top Row: Category + Kindergarten Badge + Expand Arrow */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-amber-400/38 bg-amber-500/16 px-3 py-1 text-xs font-semibold text-amber-100 shadow-[0_0_16px_rgba(245,158,11,0.2)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-sky-400/34 bg-sky-500/12 px-2.5 py-1 text-[11px] font-medium text-sky-200 whitespace-nowrap">
              {project.badgeLabel}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-amber-400/52 group-hover:bg-amber-500/16 group-hover:text-amber-100 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Clean Glowing Sun & Orbital Planetary System SVG */}
      <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 264 126"
          className="h-[112px] sm:h-[124px] w-full max-w-[264px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="ss-halo" cx="50%" cy="54%" r="52%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.28" />
              <stop offset="56%" stopColor="#38BDF8" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#050813" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="ss-sun" cx="40%" cy="38%" r="60%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="60%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#EA580C" />
            </radialGradient>
          </defs>

          <ellipse cx="132" cy="64" rx="102" ry="48" fill="url(#ss-halo)" />

          {/* Concentric Tilted Planetary Orbits */}
          <g fill="none" transform="rotate(-10 132 64)">
            <ellipse cx="132" cy="64" rx="40" ry="15" stroke="rgba(251, 191, 36, 0.34)" strokeWidth="1.2" />
            <ellipse cx="132" cy="64" rx="68" ry="25" stroke="rgba(56, 189, 248, 0.36)" strokeWidth="1.2" />
            <ellipse cx="132" cy="64" rx="96" ry="36" stroke="rgba(244, 114, 182, 0.34)" strokeWidth="1.2" strokeDasharray="4 4" />
          </g>

          {/* Central Glowing Sun */}
          <circle
            cx="132"
            cy="64"
            r="16"
            fill="url(#ss-sun)"
            style={{
              transformOrigin: '132px 64px',
              transform: isHovered ? 'scale(1.08)' : 'scale(1)',
              transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />

          {/* Orbiting Planets Group */}
          <g
            style={{
              transformOrigin: '132px 64px',
              transform: isHovered ? 'rotate(8deg)' : 'rotate(0deg)',
              transition: 'transform 520ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Inner Warm Planet (Mercury/Venus) */}
            <circle cx="96" cy="59" r="4" fill="#FDBA74" />

            {/* Blue Earth on Middle Orbit */}
            <circle cx="176" cy="42" r="6" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="1.1" />
            <circle cx="174" cy="40" r="1.8" fill="#34D399" />

            {/* Red Mars */}
            <circle cx="84" cy="84" r="4.5" fill="#FB7185" />

            {/* Ringed Saturn on Outer Orbit */}
            <g transform="translate(206, 76) rotate(-18)">
              <ellipse cx="0" cy="0" rx="12" ry="4" fill="none" stroke="#FDE68A" strokeWidth="1.5" />
              <circle cx="0" cy="0" r="6.5" fill="#F472B6" stroke="#FCE7F3" strokeWidth="1" />
            </g>

            {/* Distant Ice Giant (Neptune) */}
            <circle cx="52" cy="46" r="5" fill="#818CF8" stroke="#E0E7FF" strokeWidth="1" />
          </g>

          {/* Crisp Star Dots */}
          <circle cx="62" cy="24" r="1.6" fill="#FEF08A" />
          <circle cx="212" cy="30" r="1.8" fill="#BAE6FD" />
          <circle cx="152" cy="102" r="1.5" fill="#FBCFE8" />
        </svg>

        {/* Sleek Status Pill */}
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full border border-amber-400/28 bg-[#070B18]/92 px-3.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.5)]"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-amber-400"
            style={{
              boxShadow: isHovered
                ? '0 0 10px rgba(245, 158, 11, 0.95)'
                : '0 0 5px rgba(245, 158, 11, 0.55)',
            }}
          />
          <span className="font-mono text-[10.5px] font-semibold tracking-wide text-slate-200">
            Sun · 8 Planets · Orbits
          </span>
          <span className="rounded border border-sky-400/38 bg-sky-500/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-sky-200">
            VIDEO
          </span>
        </div>
      </div>

      {/* Bottom Title & Fluid Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="text-[clamp(15px,4vw,20.5px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-amber-100">
          {project.title}
        </h2>
        <p className="text-[clamp(11px,2.9vw,13.5px)] leading-relaxed text-slate-300/82">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
