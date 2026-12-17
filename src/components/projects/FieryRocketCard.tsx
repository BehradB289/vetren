import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface FieryRocketCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Fiery Rocket ("راکت آتشین") Featured Bento Card.
 * Minimalist Launchpad Charcoal & Crimson-Gold Ignition aesthetic, 100% isolated from the
 * site's Light/Dark & orange switcher. Pure inline SVG + GPU-composited transforms.
 */
export function FieryRocketCard({ project, onOpen }: FieryRocketCardProps) {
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
      data-testid="fiery-rocket-bento-card"
      data-project-theme={project.theme?.id ?? 'rocket-ignition-crimson'}
      data-cursor-accent={project.theme?.primaryHex ?? '#F87171'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-red-400/20 bg-gradient-to-b from-[#1E0A0D] via-[#120608] to-[#080304] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(20,4,6,0.28)] transition-all duration-300 hover:border-red-400/50 hover:shadow-[0_20px_54px_rgba(20,4,6,0.42),0_0_38px_rgba(239,68,68,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400/75 cursor-pointer"
    >
      {/* Clean Subtle Telemetry Grid Dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45 transition-opacity duration-300 group-hover:opacity-75"
        style={{
          backgroundImage:
            'radial-gradient(rgba(248, 113, 113, 0.16) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
          maskImage:
            'radial-gradient(ellipse 80% 78% at 50% 45%, black 30%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 78% at 50% 45%, black 30%, transparent 100%)',
        }}
      />

      {/* Top-Edge Ignition Spectrum Rim (Crimson -> Rose -> Ignition Gold) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
          isHovered ? 'animate-mitrax-aurora opacity-100' : 'opacity-82'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 3%, #DC2626 22%, #FB7185 48%, #FBBF24 76%, transparent 97%)',
        }}
      />

      {/* Soft Upper Launchpad Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[86%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.94 : 0.6,
          background:
            'radial-gradient(ellipse at 50% 28%, rgba(239, 68, 68, 0.18) 0%, rgba(251, 191, 36, 0.08) 48%, transparent 74%)',
        }}
      />

      {/* Subtle Newton 3rd Law Tag Revealed Only on Hover / Touch-Hold */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{
          opacity: isHovered ? 0.92 : 0,
          y: isHovered ? 0 : 6,
        }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        dir="ltr"
        className="pointer-events-none absolute top-[23%] left-6 rounded border border-red-400/40 bg-red-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-amber-200"
      >
        F = −F
      </motion.span>

      {/* Top Row: Category + Physics/Aerospace Badge + Expand Arrow */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-red-400/35 bg-red-500/15 px-3 py-1 text-xs font-semibold text-red-200 shadow-[0_0_16px_rgba(239,68,68,0.18)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-amber-400/30 bg-amber-500/12 px-2.5 py-1 text-[11px] font-medium text-amber-200 whitespace-nowrap">
              {project.badgeLabel}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-red-400/50 group-hover:bg-red-500/16 group-hover:text-red-100 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Minimalist Rocket & Newton Ignition Flame SVG */}
      <div className="relative z-10 my-3 flex flex-1 items-center justify-center">
        <svg
          viewBox="0 0 220 156"
          className="h-[136px] sm:h-[150px] w-full max-w-[220px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="fr-hull" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF1F2" stopOpacity="0.96" />
              <stop offset="55%" stopColor="#FECDD3" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#FDA4AF" stopOpacity="0.78" />
            </linearGradient>
            <linearGradient id="fr-nose" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FB7185" stopOpacity="0.96" />
              <stop offset="100%" stopColor="#DC2626" stopOpacity="0.94" />
            </linearGradient>
            <linearGradient id="fr-flame-outer" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.96" />
              <stop offset="55%" stopColor="#EF4444" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#991B1B" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="fr-flame-inner" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FEF9C3" stopOpacity="0.98" />
              <stop offset="65%" stopColor="#FBBF24" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#F87171" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="fr-pad-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.52" />
              <stop offset="55%" stopColor="#EF4444" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle Launchpad Base Line & Ignition Exhaust Glow */}
          <ellipse
            cx="110"
            cy="136"
            rx={isHovered ? '62' : '44'}
            ry={isHovered ? '11' : '6'}
            fill="url(#fr-pad-glow)"
            style={{
              opacity: isHovered ? 1 : 0.55,
              transition: 'opacity 420ms ease',
            }}
          />
          <line
            x1="64"
            y1="138"
            x2="156"
            y2="138"
            stroke="rgba(252, 165, 165, 0.28)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Subtle Thrust Sparks on Hover */}
          <g
            style={{
              opacity: isHovered ? 0.9 : 0,
              transform: isHovered ? 'translateY(4px)' : 'translateY(-4px)',
              transition: 'transform 480ms cubic-bezier(0.16, 1, 0.3, 1), opacity 320ms ease',
            }}
          >
            <circle cx="88" cy="128" r="2" fill="#FBBF24" />
            <circle cx="132" cy="126" r="1.8" fill="#FB7185" />
            <circle cx="96" cy="134" r="1.4" fill="#FDE68A" />
            <circle cx="124" cy="133" r="1.5" fill="#FCA5A5" />
          </g>

          {/* Rocket Assembly (Smooth GPU Ascent on Hover / Touch-Hold) */}
          <g
            style={{
              transform: isHovered ? 'translateY(-11px)' : 'translateY(0px)',
              transition: 'transform 520ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Layered Ignition Exhaust Flame (Expands smoothly on hover) */}
            <g
              style={{
                transformOrigin: '110px 97px',
                transform: isHovered ? 'scaleY(1.26) scaleX(1.08)' : 'scaleY(0.74) scaleX(0.92)',
                opacity: isHovered ? 1 : 0.78,
                transition: 'transform 460ms cubic-bezier(0.16, 1, 0.3, 1), opacity 300ms ease',
              }}
            >
              <path
                d="M 99 97 Q 96 117 110 138 Q 124 117 121 97 Z"
                fill="url(#fr-flame-outer)"
              />
              <path
                d="M 104 97 Q 103 111 110 125 Q 117 111 116 97 Z"
                fill="url(#fr-flame-inner)"
              />
            </g>

            {/* Left & Right Aerodynamic Fins */}
            <path
              d="M 94 74 L 77 95 C 76 96.5 77 98.5 79 98 L 95 92 Z"
              fill="url(#fr-nose)"
            />
            <path
              d="M 126 74 L 143 95 C 144 96.5 143 98.5 141 98 L 125 92 Z"
              fill="url(#fr-nose)"
            />

            {/* Engine Nozzle */}
            <path
              d="M 101 92 L 119 92 L 122 98 L 98 98 Z"
              fill="#3F151B"
              stroke="rgba(252, 165, 165, 0.45)"
              strokeWidth="1.2"
            />

            {/* Main Rocket Fuselage */}
            <path
              d="M 110 22 C 122 36 126 56 126 84 C 126 89 123 93 118 93 L 102 93 C 97 93 94 89 94 84 C 94 56 98 36 110 22 Z"
              fill="url(#fr-hull)"
              stroke="rgba(255, 228, 230, 0.75)"
              strokeWidth="1.4"
            />

            {/* Crimson Nosecone Tip */}
            <path
              d="M 110 22 C 117 30 121.2 40 123.2 48 L 96.8 48 C 98.8 40 103 30 110 22 Z"
              fill="url(#fr-nose)"
            />

            {/* Circular Porthole Window */}
            <circle
              cx="110"
              cy="64"
              r="8.5"
              fill="#1E0B0E"
              stroke="#FB7185"
              strokeWidth="2"
            />
            <circle cx="107.6" cy="61.8" r="2.2" fill="#FDE68A" fillOpacity="0.85" />
          </g>
        </svg>
      </div>

      {/* Bottom Title & Single-Line Fluid Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="whitespace-nowrap text-[clamp(15px,4.4vw,23px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-red-100">
          {project.title}
        </h2>
        <p className="whitespace-nowrap text-[clamp(10.5px,3vw,14px)] leading-relaxed text-red-100/72">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
