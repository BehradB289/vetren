import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface NasaAsteroidSearchCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * NASA Asteroid Search Campaign (IASC) Featured Bento Card.
 * Deep Observatory Navy, Stellar Gold & Astrometry Cyan aesthetic,
 * 100% isolated from the site's Light/Dark & orange switcher. Pure inline SVG + GPU transforms.
 */
export function NasaAsteroidSearchCard({
  project,
  onOpen,
}: NasaAsteroidSearchCardProps) {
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
      data-testid="nasa-asteroid-search-bento-card"
      data-project-theme={project.theme?.id ?? 'nasa-asteroid-cobalt'}
      data-cursor-accent={project.theme?.primaryHex ?? '#38BDF8'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-sky-400/24 bg-gradient-to-b from-[#060D1E] via-[#050914] to-[#03050C] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(2,6,18,0.62)] transition-all duration-300 hover:border-sky-400/54 hover:shadow-[0_20px_54px_rgba(2,6,18,0.74),0_0_40px_rgba(56,189,248,0.18),0_0_26px_rgba(245,158,11,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/75 cursor-pointer"
    >
      {/* Subtle Astrometric Celestial Coordinate Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-38 transition-opacity duration-300 group-hover:opacity-72"
        style={{
          backgroundImage:
            'linear-gradient(rgba(56, 189, 248, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(245, 158, 11, 0.06) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
          maskImage:
            'radial-gradient(ellipse 80% 76% at 50% 48%, black 24%, transparent 96%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 76% at 50% 48%, black 24%, transparent 96%)',
        }}
      />

      {/* Top-Edge Signature Rim (Astrometry Cyan -> Stellar Gold -> Royal Blue) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
          isHovered ? 'animate-mitrax-aurora opacity-100' : 'opacity-85'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 3%, #38BDF8 26%, #F59E0B 54%, #6366F1 82%, transparent 97%)',
        }}
      />

      {/* Soft Upper Observatory Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[88%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.94 : 0.6,
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(56, 189, 248, 0.17) 0%, rgba(245, 158, 11, 0.1) 52%, transparent 74%)',
        }}
      />

      {/* Symmetrical Astrometry HUD Micro-Tags Revealed on Hover / Touch-Hold */}
      <div aria-hidden="true" className="pointer-events-none">
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.94 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] right-6 rounded border border-sky-400/42 bg-sky-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-sky-200"
        >
          NASA · IASC
        </motion.span>
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.92 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-6 rounded border border-amber-400/42 bg-amber-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-amber-200"
        >
          ASTEROID
        </motion.span>
      </div>

      {/* Top Row: Category + Badge + Expand Arrow */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-sky-400/38 bg-sky-500/16 px-3 py-1 text-xs font-semibold text-sky-100 shadow-[0_0_16px_rgba(56,189,248,0.2)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-amber-400/34 bg-amber-500/12 px-2.5 py-1 text-[11px] font-medium text-amber-200 whitespace-nowrap">
              {project.badgeLabel}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-sky-400/52 group-hover:bg-sky-500/16 group-hover:text-sky-100 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Robotic Telescope Astrometric Reticle & Moving Asteroid Track SVG */}
      <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 264 126"
          className="h-[112px] sm:h-[124px] w-full max-w-[264px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="nas-halo" cx="50%" cy="52%" r="52%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.22" />
              <stop offset="56%" stopColor="#F59E0B" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#050914" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="nas-track" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.3" />
              <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="1" />
            </linearGradient>
          </defs>

          <ellipse cx="132" cy="64" rx="98" ry="48" fill="url(#nas-halo)" />

          {/* Background Starfield */}
          <g fill="#E2E8F0">
            <circle cx="42" cy="30" r="1.3" fillOpacity="0.7" />
            <circle cx="72" cy="22" r="1" fillOpacity="0.5" />
            <circle cx="62" cy="96" r="1.4" fillOpacity="0.65" />
            <circle cx="218" cy="28" r="1.5" fillOpacity="0.75" />
            <circle cx="228" cy="86" r="1.1" fillOpacity="0.55" />
            <circle cx="188" cy="102" r="1.3" fillOpacity="0.6" />
            <circle cx="102" cy="104" r="1" fillOpacity="0.45" />
            <circle cx="164" cy="20" r="1.2" fillOpacity="0.55" />
          </g>

          {/* Outer Astrometric Scope Ring */}
          <circle
            cx="132"
            cy="63"
            r="44"
            fill="none"
            stroke="rgba(56, 189, 248, 0.34)"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />
          <circle
            cx="132"
            cy="63"
            r="30"
            fill="none"
            stroke="rgba(56, 189, 248, 0.22)"
            strokeWidth="1"
          />

          {/* Crosshair Ticks */}
          <g stroke="rgba(56, 189, 248, 0.45)" strokeWidth="1.2" strokeLinecap="round">
            <line x1="132" y1="12" x2="132" y2="23" />
            <line x1="132" y1="103" x2="132" y2="114" />
            <line x1="81" y1="63" x2="92" y2="63" />
            <line x1="172" y1="63" x2="183" y2="63" />
          </g>

          {/* Moving Asteroid Multi-Frame Trajectory (F1 -> F2 -> F3) */}
          <path
            d="M 78 86 Q 124 68 176 42"
            fill="none"
            stroke="url(#nas-track)"
            strokeWidth="1.8"
            strokeDasharray="4 3"
          />

          {/* Earlier Detection Frames */}
          <circle cx="88" cy="82" r="3" fill="#38BDF8" fillOpacity="0.45" />
          <circle cx="114" cy="71" r="3.4" fill="#38BDF8" fillOpacity="0.72" />

          {/* Confirmed Preliminary Asteroid Detection inside Target Reticle */}
          <g
            style={{
              transformOrigin: '146px 56px',
              transform: isHovered ? 'translate(5px, -3px) scale(1.06)' : 'translate(0, 0) scale(1)',
              transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Target Bracket Box */}
            <path
              d="M 134 49 L 134 44 L 139 44 M 153 44 L 158 44 L 158 49 M 158 63 L 158 68 L 153 68 M 139 68 L 134 68 L 134 63"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            {/* Irregular Rocky Asteroid Body */}
            <polygon
              points="146,48 153,52 152,60 144,63 139,58 140,51"
              fill="#F59E0B"
              fillOpacity="0.28"
              stroke="#FBBF24"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <circle cx="145" cy="55" r="2" fill="#FEF3C7" />
          </g>

          {/* Frame Label Chip */}
          <rect
            x="176"
            y="24"
            width="44"
            height="18"
            rx="5"
            fill="#071326"
            stroke="rgba(245, 158, 11, 0.45)"
            strokeWidth="1"
          />
          <text
            x="198"
            y="36"
            textAnchor="middle"
            fontFamily="monospace"
            fontSize="7.8"
            fontWeight="700"
            fill="#FDE68A"
          >
            IASC
          </text>
        </svg>

        {/* Sleek Status Pill */}
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full border border-sky-400/28 bg-[#061022]/92 px-3.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.5)]"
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
            AsteroidHunter · IASC
          </span>
          <span className="rounded border border-sky-400/38 bg-sky-500/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-sky-200">
            PHOTOS
          </span>
        </div>
      </div>

      {/* Bottom Title & Fluid Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="text-[clamp(15px,4vw,20.5px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-sky-100">
          {project.title}
        </h2>
        <p className="text-[clamp(11px,2.9vw,13.5px)] leading-relaxed text-slate-300/82">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
