import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface MagicFeatherRastinCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Rastin Rahavar — Magic Feather ("آزمایش پر جادویی") Kindergarten Bento Card.
 * Deep Sapphire-Violet, Hydrophobic Ice-Cyan & Shimmering Lavender aesthetic,
 * 100% isolated from the site's Light/Dark & orange switcher.
 */
export function MagicFeatherRastinCard({
  project,
  onOpen,
}: MagicFeatherRastinCardProps) {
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
      data-testid="magic-feather-rastin-bento-card"
      data-project-theme={project.theme?.id ?? 'feather-sapphire-ice'}
      data-cursor-accent={project.theme?.primaryHex ?? '#67E8F9'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-cyan-300/24 bg-gradient-to-b from-[#0C1226] via-[#090E1E] to-[#050812] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(4,7,18,0.6)] transition-all duration-300 hover:border-cyan-300/54 hover:shadow-[0_20px_54px_rgba(4,7,18,0.72),0_0_40px_rgba(103,232,249,0.18),0_0_24px_rgba(167,139,250,0.15)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/75 cursor-pointer"
    >
      {/* Subtle Shimmer Dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-36 transition-opacity duration-300 group-hover:opacity-68"
        style={{
          backgroundImage:
            'radial-gradient(rgba(103, 232, 249, 0.16) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
          maskImage:
            'radial-gradient(ellipse 80% 74% at 50% 48%, black 24%, transparent 96%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 74% at 50% 48%, black 24%, transparent 96%)',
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
            'linear-gradient(90deg, transparent 3%, #67E8F9 28%, #A78BFA 58%, #CFFAFE 84%, transparent 97%)',
        }}
      />

      {/* Upper Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[88%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.94 : 0.6,
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(103, 232, 249, 0.16) 0%, rgba(167, 139, 250, 0.12) 52%, transparent 74%)',
        }}
      />

      {/* Hover Micro-Tags */}
      <div aria-hidden="true" className="pointer-events-none">
        <motion.span
          initial={false}
          animate={{ opacity: isHovered ? 0.94 : 0, y: isHovered ? 0 : 6 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] right-6 rounded border border-cyan-300/42 bg-cyan-400/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-cyan-200"
        >
          HYDROPHOBIC
        </motion.span>
        <motion.span
          initial={false}
          animate={{ opacity: isHovered ? 0.92 : 0, y: isHovered ? 0 : 6 }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-6 rounded border border-violet-400/42 bg-violet-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-violet-200"
        >
          WATERPROOF
        </motion.span>
      </div>

      {/* Top Row */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-cyan-300/38 bg-cyan-400/16 px-3 py-1 text-xs font-semibold text-cyan-100 shadow-[0_0_16px_rgba(103,232,249,0.2)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-violet-400/34 bg-violet-500/12 px-2.5 py-1 text-[11px] font-medium text-violet-200 whitespace-nowrap">
              {project.badgeLabel}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-cyan-300/52 group-hover:bg-cyan-400/16 group-hover:text-cyan-100 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Luminous Waterproof Feather with Rolling Water Droplets SVG */}
      <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 264 126"
          className="h-[112px] sm:h-[124px] w-full max-w-[264px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="fea-halo" cx="50%" cy="54%" r="52%">
              <stop offset="0%" stopColor="#67E8F9" stopOpacity="0.2" />
              <stop offset="56%" stopColor="#A78BFA" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#090E1E" stopOpacity="0" />
            </radialGradient>
          </defs>

          <ellipse cx="132" cy="64" rx="94" ry="44" fill="url(#fea-halo)" />

          {/* Graceful Curved Feather */}
          <g
            style={{
              transformOrigin: '132px 66px',
              transform: isHovered ? 'rotate(-4deg) translateY(-3px)' : 'rotate(0deg)',
              transition: 'transform 400ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <path
              d="M 62 92 C 88 52, 134 26, 202 32 C 186 64, 152 84, 102 88 C 86 90, 74 90, 62 92 Z"
              fill="rgba(167, 139, 250, 0.2)"
              stroke="#A78BFA"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            {/* Feather Spine (Rachis) */}
            <path
              d="M 54 96 C 96 68, 146 44, 198 33"
              fill="none"
              stroke="#CFFAFE"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Delicate Barb Lines */}
            <path
              d="M 102 68 L 112 48 M 126 56 L 138 38 M 152 46 L 164 34 M 118 68 L 136 78 M 146 56 L 164 64"
              stroke="#67E8F9"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity="0.7"
            />
          </g>

          {/* Hydrophobic Water Droplets Beading & Rolling Off */}
          <g
            style={{
              transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
              transition: 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <path d="M 118 28 C 118 28 112 37 112 41 A 6 6 0 0 0 124 41 C 124 37 118 28 118 28 Z" fill="rgba(103, 232, 249, 0.45)" stroke="#67E8F9" strokeWidth="1.5" />
            <circle cx="152" cy="40" r="4.5" fill="rgba(103, 232, 249, 0.55)" stroke="#CFFAFE" strokeWidth="1.3" />
            <circle cx="176" cy="54" r="3.5" fill="rgba(103, 232, 249, 0.5)" stroke="#67E8F9" strokeWidth="1.2" />
          </g>

          {/* Subtle Water Surface Below */}
          <path
            d="M 52 104 Q 92 98 132 104 T 212 104"
            fill="none"
            stroke="#67E8F9"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.55"
          />
        </svg>

        {/* Sleek Status Pill */}
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full border border-cyan-300/28 bg-[#0B1226]/92 px-3.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.5)]"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-cyan-300"
            style={{
              boxShadow: isHovered
                ? '0 0 10px rgba(103, 232, 249, 0.95)'
                : '0 0 5px rgba(103, 232, 249, 0.55)',
            }}
          />
          <span className="font-mono text-[10.5px] font-semibold tracking-wide text-slate-200">
            Feather · Oil Gland · Water
          </span>
          <span className="rounded border border-violet-400/38 bg-violet-500/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-violet-200">
            VIDEO
          </span>
        </div>
      </div>

      {/* Bottom Title & Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="text-[clamp(15px,4vw,20.5px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-cyan-100">
          {project.title}
        </h2>
        <p className="text-[clamp(11px,2.9vw,13.5px)] leading-relaxed text-slate-300/82">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
