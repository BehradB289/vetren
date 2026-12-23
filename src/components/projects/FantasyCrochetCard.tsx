import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface FantasyCrochetCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Fantasy Crochet Crafts ("هنر خلق دست‌سازه‌های فانتزی") Featured Bento Card.
 * Warm Plum-Velvet Obsidian, Rose-Coral & Warm Peach handmade yarn aesthetic,
 * 100% isolated from the site's Light/Dark & orange switcher. Pure inline SVG + GPU transforms.
 */
export function FantasyCrochetCard({
  project,
  onOpen,
}: FantasyCrochetCardProps) {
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
      data-testid="fantasy-crochet-crafts-bento-card"
      data-project-theme={project.theme?.id ?? 'crochet-warm-yarn'}
      data-cursor-accent={project.theme?.primaryHex ?? '#FB7185'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-rose-400/24 bg-gradient-to-b from-[#160C14] via-[#0F0910] to-[#09060A] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(10,5,9,0.52)] transition-all duration-300 hover:border-rose-400/52 hover:shadow-[0_20px_54px_rgba(10,5,9,0.66),0_0_40px_rgba(251,113,133,0.18),0_0_26px_rgba(253,186,116,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/75 cursor-pointer"
    >
      {/* Delicate Woven Dot-Stitch Background Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40 transition-opacity duration-300 group-hover:opacity-72"
        style={{
          backgroundImage:
            'radial-gradient(rgba(251, 113, 133, 0.16) 1px, transparent 1px), radial-gradient(rgba(253, 186, 116, 0.12) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
          backgroundPosition: '0 0, 11px 11px',
          maskImage:
            'radial-gradient(ellipse 80% 76% at 50% 48%, black 24%, transparent 96%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 76% at 50% 48%, black 24%, transparent 96%)',
        }}
      />

      {/* Top-Edge Signature Rim (Rose-Coral -> Warm Peach -> Soft Lavender) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
          isHovered ? 'animate-mitrax-aurora opacity-100' : 'opacity-85'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 3%, #FB7185 26%, #FDBA74 54%, #C084FC 80%, transparent 97%)',
        }}
      />

      {/* Soft Upper Warm Rose-Peach Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[88%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.94 : 0.6,
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(251, 113, 133, 0.16) 0%, rgba(253, 186, 116, 0.1) 52%, transparent 74%)',
        }}
      />

      {/* Symmetrical Craft Micro-Tags Revealed on Hover / Touch-Hold */}
      <div aria-hidden="true" className="pointer-events-none">
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.94 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] right-6 rounded border border-rose-400/40 bg-rose-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-rose-200"
        >
          CROCHET
        </motion.span>
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.92 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-6 rounded border border-amber-300/40 bg-amber-400/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-amber-200"
        >
          HANDMADE
        </motion.span>
      </div>

      {/* Top Row: Category + Craft Badge + Expand Arrow */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-rose-400/38 bg-rose-500/16 px-3 py-1 text-xs font-semibold text-rose-100 shadow-[0_0_16px_rgba(251,113,133,0.2)] whitespace-nowrap">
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
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-rose-400/52 group-hover:bg-rose-500/16 group-hover:text-rose-100 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Minimalist Yarn Ball, Crochet Hook & Stitch Chain SVG */}
      <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 264 126"
          className="h-[112px] sm:h-[124px] w-full max-w-[264px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="cr-halo" cx="50%" cy="54%" r="52%">
              <stop offset="0%" stopColor="#FB7185" stopOpacity="0.24" />
              <stop offset="56%" stopColor="#FDBA74" stopOpacity="0.11" />
              <stop offset="100%" stopColor="#0F0910" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="cr-yarn-sphere" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDA4AF" stopOpacity="0.28" />
              <stop offset="55%" stopColor="#FB7185" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#C084FC" stopOpacity="0.24" />
            </linearGradient>
            <linearGradient id="cr-hook" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FDBA74" />
              <stop offset="55%" stopColor="#FED7AA" />
              <stop offset="100%" stopColor="#FB7185" />
            </linearGradient>
            <linearGradient id="cr-strand" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FB7185" />
              <stop offset="55%" stopColor="#FDBA74" />
              <stop offset="100%" stopColor="#C084FC" />
            </linearGradient>
          </defs>

          {/* Soft Radial Aura */}
          <ellipse cx="132" cy="66" rx="92" ry="48" fill="url(#cr-halo)" />

          {/* Flowing Unwound Yarn Strand + Three Clean Stitch Loops */}
          <path
            d="M 140 94 C 160 104, 176 94, 186 84 C 194 76, 206 76, 212 84 C 218 92, 228 92, 236 82"
            fill="none"
            stroke="url(#cr-strand)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <g
            fill="none"
            stroke="#FDBA74"
            strokeWidth="1.6"
            strokeOpacity="0.82"
            style={{
              transformOrigin: '198px 86px',
              transform: isHovered ? 'translateX(3px)' : 'translateX(0px)',
              transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <ellipse cx="184" cy="86" rx="7" ry="4" transform="rotate(-18 184 86)" />
            <ellipse cx="201" cy="83" rx="7" ry="4" transform="rotate(14 201 83)" />
            <ellipse cx="218" cy="85" rx="7" ry="4" transform="rotate(-14 218 85)" />
          </g>

          {/* Left Gentle Yarn Loop Accent */}
          <path
            d="M 42 78 C 52 62, 68 62, 78 74 C 84 81, 90 82, 96 76"
            fill="none"
            stroke="rgba(192, 132, 252, 0.55)"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeDasharray="3 4"
          />

          {/* Diagonal Crochet Hook Needle */}
          <g
            style={{
              transformOrigin: '132px 62px',
              transform: isHovered
                ? 'translate(3px, -3px) rotate(4deg)'
                : 'translate(0px, 0px) rotate(0deg)',
              transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <line
              x1="78"
              y1="98"
              x2="178"
              y2="24"
              stroke="url(#cr-hook)"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            {/* Crochet Hook Tip */}
            <path
              d="M 178 24 C 184 19, 190 24, 185 30 C 183 32, 180 31, 179 29"
              fill="none"
              stroke="#FED7AA"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            {/* Ergonomic Handle Grip */}
            <line
              x1="82"
              y1="95"
              x2="104"
              y2="79"
              stroke="#FB7185"
              strokeWidth="5.4"
              strokeLinecap="round"
            />
          </g>

          {/* Central Geometric Yarn Ball */}
          <g
            style={{
              transformOrigin: '126px 64px',
              transform: isHovered ? 'scale(1.04)' : 'scale(1)',
              transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <circle
              cx="126"
              cy="64"
              r="34"
              fill="#140B13"
              stroke="#FB7185"
              strokeWidth="2"
            />
            <circle cx="126" cy="64" r="32" fill="url(#cr-yarn-sphere)" />

            {/* Crossed Yarn Ribbons */}
            <path
              d="M 98 48 C 114 40, 140 44, 155 58"
              fill="none"
              stroke="#FDA4AF"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <path
              d="M 94 60 C 112 52, 140 56, 158 72"
              fill="none"
              stroke="#FB7185"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <path
              d="M 98 76 C 115 69, 138 72, 153 84"
              fill="none"
              stroke="#FDBA74"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M 118 31 C 106 48, 106 76, 118 96"
              fill="none"
              stroke="#FDBA74"
              strokeWidth="1.7"
              strokeOpacity="0.86"
              strokeLinecap="round"
            />
            <path
              d="M 134 31 C 122 50, 122 76, 135 96"
              fill="none"
              stroke="#C084FC"
              strokeWidth="1.7"
              strokeOpacity="0.84"
              strokeLinecap="round"
            />
          </g>

          {/* Subtle Decorative Sparkle Dots */}
          <circle cx="72" cy="36" r="2.2" fill="#FDBA74" fillOpacity="0.8" />
          <circle cx="196" cy="48" r="2" fill="#C084FC" fillOpacity="0.8" />
        </svg>

        {/* Sleek Craft Status Pill */}
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full border border-rose-400/28 bg-[#140B13]/90 px-3.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.5)]"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-rose-400"
            style={{
              boxShadow: isHovered
                ? '0 0 10px rgba(251, 113, 133, 0.95)'
                : '0 0 5px rgba(251, 113, 133, 0.55)',
            }}
          />
          <span className="font-mono text-[10.5px] font-semibold tracking-wide text-slate-200">
            Yarn · Stitch · Handmade
          </span>
          <span className="rounded border border-amber-300/38 bg-amber-400/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-amber-200">
            5 PHOTOS
          </span>
        </div>
      </div>

      {/* Bottom Title & Fluid Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="text-[clamp(15px,4vw,20.5px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-rose-100">
          {project.title}
        </h2>
        <p className="text-[clamp(11px,2.9vw,13.5px)] leading-relaxed text-slate-300/82">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
