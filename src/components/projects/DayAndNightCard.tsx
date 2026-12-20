import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface DayAndNightCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Day and Night ("شب و روز") Kindergarten Featured Bento Card.
 * Twilight Indigo-Obsidian, Sunlight Gold & Midnight Periwinkle duality aesthetic,
 * 100% isolated from the site's Light/Dark & orange switcher. Pure inline SVG + GPU transforms.
 */
export function DayAndNightCard({ project, onOpen }: DayAndNightCardProps) {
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
      data-testid="day-and-night-bento-card"
      data-project-theme={project.theme?.id ?? 'day-night-duality'}
      data-cursor-accent={project.theme?.primaryHex ?? '#FBBF24'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-indigo-400/24 bg-gradient-to-b from-[#0E1022] via-[#090B17] to-[#060711] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(6,7,17,0.58)] transition-all duration-300 hover:border-amber-300/52 hover:shadow-[0_20px_54px_rgba(6,7,17,0.7),0_0_40px_rgba(251,191,36,0.16),0_0_28px_rgba(129,140,248,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75 cursor-pointer"
    >
      {/* Subtle Celestial Meridian Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-38 transition-opacity duration-300 group-hover:opacity-70"
        style={{
          backgroundImage:
            'linear-gradient(rgba(129, 140, 248, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(251, 191, 36, 0.07) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
          maskImage:
            'radial-gradient(ellipse 80% 76% at 50% 48%, black 24%, transparent 96%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 76% at 50% 48%, black 24%, transparent 96%)',
        }}
      />

      {/* Top-Edge Signature Rim (Sunlight Gold -> Twilight Indigo -> Starlight) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
          isHovered ? 'animate-mitrax-aurora opacity-100' : 'opacity-85'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 3%, #FBBF24 26%, #FB923C 48%, #818CF8 78%, transparent 97%)',
        }}
      />

      {/* Soft Upper Split Gold-Indigo Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[88%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.94 : 0.6,
          background:
            'radial-gradient(ellipse at 38% 30%, rgba(251, 191, 36, 0.15) 0%, rgba(129, 140, 248, 0.14) 54%, transparent 76%)',
        }}
      />

      {/* Symmetrical Celestial Micro-Tags Revealed on Hover / Touch-Hold */}
      <div aria-hidden="true" className="pointer-events-none">
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.94 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] right-6 rounded border border-amber-300/42 bg-amber-400/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-amber-200"
        >
          DAY · NIGHT
        </motion.span>
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.92 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-6 rounded border border-indigo-400/42 bg-indigo-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-indigo-200"
        >
          EARTH
        </motion.span>
      </div>

      {/* Top Row: Category + Kindergarten Badge + Expand Arrow */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-indigo-400/38 bg-indigo-500/16 px-3 py-1 text-xs font-semibold text-indigo-100 shadow-[0_0_16px_rgba(129,140,248,0.2)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-amber-300/34 bg-amber-400/12 px-2.5 py-1 text-[11px] font-medium text-amber-200 whitespace-nowrap">
              {project.badgeLabel}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-amber-300/52 group-hover:bg-amber-400/16 group-hover:text-amber-100 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Split Sun & Crescent Moon Celestial Duality SVG */}
      <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 264 126"
          className="h-[112px] sm:h-[124px] w-full max-w-[264px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="dn-halo" cx="50%" cy="54%" r="52%">
              <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.2" />
              <stop offset="56%" stopColor="#818CF8" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#090B17" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="dn-ring" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="50%" stopColor="#FB923C" />
              <stop offset="100%" stopColor="#818CF8" />
            </linearGradient>
          </defs>

          <ellipse cx="132" cy="63" rx="94" ry="48" fill="url(#dn-halo)" />

          {/* Outer Celestial Orbit Ring */}
          <circle
            cx="132"
            cy="63"
            r="44"
            fill="#0B0E1D"
            stroke="url(#dn-ring)"
            strokeWidth="1.8"
          />

          {/* Subtle Meridian Split Line */}
          <line
            x1="132"
            y1="21"
            x2="132"
            y2="105"
            stroke="rgba(255, 255, 255, 0.22)"
            strokeWidth="1.1"
            strokeDasharray="3 3"
          />

          {/* Left Half: Warm Radiant Sun */}
          <g
            style={{
              transformOrigin: '108px 63px',
              transform: isHovered ? 'scale(1.06) rotate(12deg)' : 'scale(1) rotate(0deg)',
              transition: 'transform 460ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <circle cx="108" cy="63" r="11" fill="#FBBF24" />
            <g stroke="#FDE68A" strokeWidth="1.8" strokeLinecap="round">
              <line x1="108" y1="45" x2="108" y2="49" />
              <line x1="108" y1="77" x2="108" y2="81" />
              <line x1="90" y1="63" x2="94" y2="63" />
              <line x1="122" y1="63" x2="126" y2="63" />
              <line x1="95" y1="50" x2="98" y2="53" />
              <line x1="118" y1="73" x2="121" y2="76" />
              <line x1="118" y1="53" x2="121" y2="50" />
              <line x1="95" y1="76" x2="98" y2="73" />
            </g>
          </g>

          {/* Right Half: Crescent Moon & Stars */}
          <g
            style={{
              transformOrigin: '155px 63px',
              transform: isHovered ? 'scale(1.06) translateY(-2px)' : 'scale(1) translateY(0px)',
              transition: 'transform 460ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <path
              d="M 157 48 A 14 14 0 1 0 165 74 A 11 11 0 1 1 157 48 Z"
              fill="#A5B4FC"
            />
            <circle cx="163" cy="52" r="2" fill="#FDE68A" />
            <circle cx="146" cy="46" r="1.4" fill="#E0E7FF" />
            <circle cx="164" cy="82" r="1.5" fill="#C7D2FE" />
          </g>

          {/* Outer Floating Twinkling Star Dots */}
          <circle cx="64" cy="42" r="2" fill="#FBBF24" fillOpacity="0.82" />
          <circle cx="200" cy="44" r="2" fill="#A5B4FC" fillOpacity="0.85" />
          <circle cx="192" cy="88" r="1.6" fill="#FDE68A" fillOpacity="0.78" />
        </svg>

        {/* Sleek Status Pill */}
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full border border-indigo-400/28 bg-[#0A0C1A]/92 px-3.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.5)]"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-amber-400"
            style={{
              boxShadow: isHovered
                ? '0 0 10px rgba(251, 191, 36, 0.95)'
                : '0 0 5px rgba(251, 191, 36, 0.55)',
            }}
          />
          <span className="font-mono text-[10.5px] font-semibold tracking-wide text-slate-200">
            Sun · Moon · Earth Rotation
          </span>
          <span className="rounded border border-indigo-400/38 bg-indigo-500/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-indigo-200">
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
