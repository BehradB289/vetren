import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface CitadelGameCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Citadel of Magic & Knowledge ("ارگ جادو و دانش") Featured Bento Card.
 * Deep Arcane Indigo-Obsidian, Mystic Amethyst & Starlight Gold aesthetic,
 * 100% isolated from the site's Light/Dark & orange switcher. Pure inline SVG + GPU transforms.
 */
export function CitadelGameCard({ project, onOpen }: CitadelGameCardProps) {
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
      data-testid="citadel-of-magic-knowledge-bento-card"
      data-project-theme={project.theme?.id ?? 'citadel-violet-gold'}
      data-cursor-accent={project.theme?.primaryHex ?? '#A855F7'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-purple-400/24 bg-gradient-to-b from-[#120A1E] via-[#0B0714] to-[#06050D] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(7,4,15,0.56)] transition-all duration-300 hover:border-purple-400/54 hover:shadow-[0_20px_54px_rgba(7,4,15,0.68),0_0_40px_rgba(168,85,247,0.2),0_0_26px_rgba(251,191,36,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400/75 cursor-pointer"
    >
      {/* Subtle Arcane Starlight Blueprint Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-38 transition-opacity duration-300 group-hover:opacity-72"
        style={{
          backgroundImage:
            'linear-gradient(rgba(168, 85, 247, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(251, 191, 36, 0.06) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
          maskImage:
            'radial-gradient(ellipse 80% 76% at 50% 48%, black 24%, transparent 96%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 76% at 50% 48%, black 24%, transparent 96%)',
        }}
      />

      {/* Top-Edge Signature Rim (Mystic Amethyst -> Starlight Gold -> Indigo) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
          isHovered ? 'animate-mitrax-aurora opacity-100' : 'opacity-85'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 3%, #A855F7 26%, #FBBF24 54%, #818CF8 82%, transparent 97%)',
        }}
      />

      {/* Soft Upper Amethyst-Gold Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[88%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.94 : 0.6,
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(168, 85, 247, 0.18) 0%, rgba(251, 191, 36, 0.09) 52%, transparent 74%)',
        }}
      />

      {/* Symmetrical Game Dev Micro-Tags Revealed on Hover / Touch-Hold */}
      <div aria-hidden="true" className="pointer-events-none">
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.94 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] right-6 rounded border border-purple-400/42 bg-purple-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-purple-200"
        >
          GAME DEV
        </motion.span>
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.92 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-6 rounded border border-amber-300/42 bg-amber-400/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-amber-200"
        >
          EDU-QUEST
        </motion.span>
      </div>

      {/* Top Row: Category + Educational Game Badge + Expand Arrow */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-purple-400/38 bg-purple-500/16 px-3 py-1 text-xs font-semibold text-purple-100 shadow-[0_0_16px_rgba(168,85,247,0.22)] whitespace-nowrap">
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
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-purple-400/52 group-hover:bg-purple-500/16 group-hover:text-purple-100 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Geometric Arcane Citadel, Illuminated Book & Starlight Crest SVG */}
      <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 264 126"
          className="h-[112px] sm:h-[124px] w-full max-w-[264px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="ct-halo" cx="50%" cy="54%" r="52%">
              <stop offset="0%" stopColor="#A855F7" stopOpacity="0.24" />
              <stop offset="56%" stopColor="#FBBF24" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#0B0714" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ct-spire" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="55%" stopColor="#C084FC" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
          </defs>

          <ellipse cx="132" cy="66" rx="94" ry="48" fill="url(#ct-halo)" />

          {/* Citadel Ground Line */}
          <line
            x1="44"
            y1="108"
            x2="220"
            y2="108"
            stroke="rgba(168, 85, 247, 0.34)"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />

          {/* Floating 4-Point Knowledge Star Crest Above Spire */}
          <g
            style={{
              transformOrigin: '132px 17px',
              transform: isHovered ? 'translateY(-3px) scale(1.12)' : 'translateY(0px) scale(1)',
              transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <path
              d="M 132 7 L 135 14 L 142 17 L 135 20 L 132 27 L 129 20 L 122 17 L 129 14 Z"
              fill="#FBBF24"
            />
          </g>

          {/* Left Turret */}
          <path
            d="M 74 108 L 74 64 L 84 48 L 94 64 L 94 108 Z"
            fill="#120B21"
            stroke="rgba(168, 85, 247, 0.56)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <rect x="82" y="72" width="4" height="10" rx="2" fill="#FBBF24" fillOpacity="0.85" />

          {/* Right Turret */}
          <path
            d="M 170 108 L 170 64 L 180 48 L 190 64 L 190 108 Z"
            fill="#120B21"
            stroke="rgba(168, 85, 247, 0.56)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <rect x="178" y="72" width="4" height="10" rx="2" fill="#FBBF24" fillOpacity="0.85" />

          {/* Central Citadel Keep */}
          <path
            d="M 94 108 L 94 58 L 116 58 L 116 44 L 132 29 L 148 44 L 148 58 L 170 58 L 170 108 Z"
            fill="#160E28"
            stroke="url(#ct-spire)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />

          {/* Glowing Arcane Archway */}
          <path
            d="M 118 108 L 118 82 A 14 14 0 0 1 146 82 L 146 108 Z"
            fill="#0B0714"
            stroke="#C084FC"
            strokeWidth="1.4"
          />

          {/* Open Illuminated Book of Knowledge inside Archway */}
          <g
            style={{
              transformOrigin: '132px 92px',
              transform: isHovered ? 'translateY(-2px) scale(1.06)' : 'translateY(0px) scale(1)',
              transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <path
              d="M 132 98 C 127 94, 121 94, 117 96 L 117 85 C 121 83, 127 83, 132 87 C 137 83, 143 83, 147 85 L 147 96 C 143 94, 137 94, 132 98 Z"
              fill="#1E1338"
              stroke="#FBBF24"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <line
              x1="132"
              y1="87"
              x2="132"
              y2="98"
              stroke="#FBBF24"
              strokeWidth="1.2"
            />
          </g>

          {/* Subtle Starlight Dust */}
          <circle cx="62" cy="38" r="1.8" fill="#FBBF24" fillOpacity="0.82" />
          <circle cx="204" cy="40" r="2" fill="#C084FC" fillOpacity="0.82" />
          <circle cx="102" cy="30" r="1.5" fill="#E9D5FF" fillOpacity="0.7" />
          <circle cx="164" cy="32" r="1.5" fill="#FDE68A" fillOpacity="0.7" />
        </svg>

        {/* Sleek Game Status Pill */}
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full border border-purple-400/28 bg-[#0E081A]/92 px-3.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.5)]"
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
            Quest · Learn · Play
          </span>
          <span className="rounded border border-purple-400/38 bg-purple-500/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-purple-200">
            VIDEO
          </span>
        </div>
      </div>

      {/* Bottom Title & Fluid Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="text-[clamp(15px,4vw,20.5px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-purple-100">
          {project.title}
        </h2>
        <p className="text-[clamp(11px,2.9vw,13.5px)] leading-relaxed text-slate-300/82">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
