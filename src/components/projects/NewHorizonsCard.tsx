import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface NewHorizonsCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * New Horizons ("کاوشگر افق‌های نو") Featured Bento Card.
 * Intentionally self-themed (Deep Cosmic Indigo + Celestial Violet & Starlight Gold)
 * and 100% isolated from the site's Light/Dark & seasonal orange switcher.
 * Pure CSS + inline SVG compositor transforms for silky 60fps on every device.
 */
export function NewHorizonsCard({ project, onOpen }: NewHorizonsCardProps) {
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
      data-testid="new-horizons-bento-card"
      data-project-theme={project.theme?.id ?? 'new-horizons-deep-space'}
      data-cursor-accent={project.theme?.primaryHex ?? '#A78BFA'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-indigo-400/20 bg-gradient-to-b from-[#10142C] via-[#090B1C] to-[#050610] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(6,8,24,0.26)] transition-all duration-300 hover:border-violet-400/50 hover:shadow-[0_20px_54px_rgba(6,8,24,0.4),0_0_38px_rgba(167,139,250,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/75 cursor-pointer"
    >
      {/* Crisp Lightweight Multi-Layer Deep-Space Starfield (Zero Canvas Overhead) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-75 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          backgroundImage:
            'radial-gradient(1px 1px at 14% 22%, rgba(255,255,255,0.85), transparent),' +
            'radial-gradient(1.5px 1.5px at 31% 16%, rgba(251,191,36,0.8), transparent),' +
            'radial-gradient(1px 1px at 78% 18%, rgba(196,181,253,0.9), transparent),' +
            'radial-gradient(1px 1px at 88% 42%, rgba(255,255,255,0.75), transparent),' +
            'radial-gradient(1.5px 1.5px at 22% 64%, rgba(167,139,250,0.75), transparent),' +
            'radial-gradient(1px 1px at 66% 72%, rgba(251,191,36,0.7), transparent),' +
            'radial-gradient(1px 1px at 48% 30%, rgba(255,255,255,0.6), transparent),' +
            'radial-gradient(1px 1px at 9% 46%, rgba(199,210,254,0.75), transparent)',
        }}
      />

      {/* Top-Edge Celestial Violet-to-Starlight Gold Rim Sheen */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
          isHovered ? 'animate-mitrax-aurora opacity-100' : 'opacity-80'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 2%, #6366F1 22%, #A78BFA 50%, #FBBF24 78%, transparent 98%)',
        }}
      />

      {/* Soft Upper Cosmic Nebula Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-56 w-[90%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.95 : 0.62,
          background:
            'radial-gradient(ellipse at 50% 28%, rgba(167, 139, 250, 0.2) 0%, rgba(251, 191, 36, 0.08) 46%, transparent 74%)',
        }}
      />

      {/* Precision Astronomy Telemetry Callouts on Hover / Touch-Hold */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.92 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-6 rounded border border-violet-400/40 bg-violet-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-violet-200 tabular-nums"
        >
          −230°C
        </motion.span>

        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.92 : 0,
            y: isHovered ? 0 : -6,
          }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute bottom-[31%] right-6 rounded border border-amber-400/40 bg-amber-400/12 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-amber-200 tabular-nums"
        >
          2015 · PLUTO
        </motion.span>
      </div>

      {/* Top Row: Category + Astronomy Badge + Expand Arrow */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-violet-400/35 bg-violet-500/16 px-3 py-1 text-xs font-semibold text-violet-200 shadow-[0_0_18px_rgba(167,139,250,0.2)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-amber-400/30 bg-amber-400/12 px-2.5 py-1 text-[11px] font-medium text-amber-200 whitespace-nowrap">
              {project.badgeLabel}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-violet-400/50 group-hover:bg-violet-500/16 group-hover:text-violet-100 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Lightweight SVG Pluto, Charon Orbit & New Horizons Flyby */}
      <div className="relative z-10 my-3 flex flex-1 items-center justify-center">
        <svg
          viewBox="0 0 320 154"
          className="h-[136px] sm:h-[152px] w-full max-w-[300px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="nh-pluto-surface" cx="35%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#F5E6D3" />
              <stop offset="42%" stopColor="#C8A98E" />
              <stop offset="76%" stopColor="#7C5E58" />
              <stop offset="100%" stopColor="#2A203A" />
            </radialGradient>
            <radialGradient id="nh-pluto-halo" cx="50%" cy="50%" r="50%">
              <stop offset="58%" stopColor="rgba(167,139,250,0.34)" />
              <stop offset="100%" stopColor="rgba(167,139,250,0)" />
            </radialGradient>
            <linearGradient id="nh-trajectory" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6366F1" stopOpacity="0.15" />
              <stop offset="55%" stopColor="#A78BFA" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#FBBF24" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="nh-scan-cone" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#A78BFA" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Inclined Elliptical Orbit of Pluto / Kuiper Belt Reference Ring */}
          <ellipse
            cx="176"
            cy="78"
            rx="126"
            ry="40"
            transform="rotate(-14 176 78)"
            fill="none"
            stroke="rgba(167, 139, 250, 0.2)"
            strokeWidth="1"
            strokeDasharray="3 5"
          />

          {/* Charon Companion Orbit */}
          <ellipse
            cx="180"
            cy="78"
            rx="66"
            ry="23"
            transform="rotate(-18 180 78)"
            fill="none"
            stroke={isHovered ? 'rgba(196, 181, 253, 0.48)' : 'rgba(167, 139, 250, 0.28)'}
            strokeWidth="1.1"
            className="transition-colors duration-300"
          />

          {/* New Horizons Flyby Trajectory Arc */}
          <path
            d="M 28 128 Q 112 92 178 44 T 296 22"
            fill="none"
            stroke="url(#nh-trajectory)"
            strokeWidth={isHovered ? '1.8' : '1.25'}
            strokeDasharray="4 4"
            className="transition-all duration-300"
          />

          {/* Pluto Atmospheric Glow */}
          <circle cx="180" cy="78" r="46" fill="url(#nh-pluto-halo)" />

          {/* Pluto Dwarf Planet Sphere */}
          <circle
            cx="180"
            cy="78"
            r="31"
            fill="url(#nh-pluto-surface)"
            stroke="rgba(221, 214, 254, 0.42)"
            strokeWidth="0.9"
          />

          {/* Iconic Nitrogen-Ice Tombaugh Regio Heart Highlight on Pluto */}
          <path
            d="M 173 72 C 169 66, 178 63, 182 69 C 186 63, 195 66, 191 73 C 188 78, 183 82, 181 84 C 178 82, 175 77, 173 72 Z"
            fill="rgba(255, 248, 238, 0.56)"
          />

          {/* Subtle Terminator Shadow */}
          <path
            d="M 186 47 A 31 31 0 0 1 186 109 A 22 31 0 0 0 186 47 Z"
            fill="rgba(10, 12, 30, 0.42)"
          />

          {/* Charon Moon */}
          <g
            style={{
              transform: isHovered
                ? 'translate(6px, -4px)'
                : 'translate(0px, 0px)',
              transition: 'transform 520ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <circle
              cx="239"
              cy="61"
              r="7.2"
              fill="#CBD5E1"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="0.8"
            />
            <circle cx="241" cy="60" r="2.2" fill="#94A3B8" opacity="0.65" />
          </g>

          {/* Distant Kuiper Belt Mini-Markers (Nix / Hydra / Arrokoth specks) */}
          <circle cx="118" cy="96" r="2.1" fill="#C4B5FD" opacity="0.75" />
          <circle cx="256" cy="94" r="1.8" fill="#FBBF24" opacity="0.75" />
          <circle cx="288" cy="24" r="2.6" fill="#F87171" opacity="0.82" />

          {/* New Horizons Spacecraft Probe — Glides cleanly along flyby arc on hover */}
          <g
            style={{
              transform: isHovered
                ? 'translate(22px, -11px) rotate(-6deg)'
                : 'translate(0px, 0px) rotate(0deg)',
              transformOrigin: '62px 104px',
              transition: 'transform 540ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Telemetry Scan Cone Activated on Hover */}
            <polygon
              points="74,98 150,62 144,92"
              fill="url(#nh-scan-cone)"
              style={{
                opacity: isHovered ? 0.92 : 0,
                transition: 'opacity 320ms ease',
              }}
            />
            {/* High-Gain Dish */}
            <ellipse
              cx="60"
              cy="101"
              rx="10.5"
              ry="4.2"
              transform="rotate(-28 60 101)"
              fill="#F8FAFC"
              stroke="#E2E8F0"
              strokeWidth="0.8"
            />
            {/* Gold Foil Spacecraft Bus */}
            <polygon
              points="55,105 68,99 72,106 60,111"
              fill="#FBBF24"
              stroke="#FDE68A"
              strokeWidth="0.7"
            />
            {/* RTG Power Boom */}
            <line
              x1="56"
              y1="107"
              x2="42"
              y2="115"
              stroke="#A78BFA"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Dish Feed Pin */}
            <line
              x1="61"
              y1="98"
              x2="65"
              y2="92"
              stroke="#FDE68A"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <circle cx="65.5" cy="91.5" r="1.6" fill="#FBBF24" />
          </g>
        </svg>
      </div>

      {/* Bottom Title & Single-Line Fluid Subtitle (Zero Ellipsis Truncation) */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="whitespace-nowrap text-[clamp(15px,4.4vw,23px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-violet-100">
          {project.title}
        </h2>
        <p className="whitespace-nowrap text-[clamp(10.5px,3vw,14px)] leading-relaxed text-indigo-200/75">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
