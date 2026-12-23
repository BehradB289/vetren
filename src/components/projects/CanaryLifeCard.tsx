import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface CanaryLifeCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Canary Life ("آشنایی با زندگی قناری") Kindergarten Bento Card.
 * Deep Olive-Gold, Sunlit Canary Yellow & Leafy Mint aesthetic,
 * 100% isolated from the site's Light/Dark & orange switcher.
 */
export function CanaryLifeCard({ project, onOpen }: CanaryLifeCardProps) {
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
      data-testid="canary-life-bento-card"
      data-project-theme={project.theme?.id ?? 'canary-sunlit-gold'}
      data-cursor-accent={project.theme?.primaryHex ?? '#FACC15'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-yellow-400/24 bg-gradient-to-b from-[#151307] via-[#0E0D06] to-[#080804] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(12,11,4,0.58)] transition-all duration-300 hover:border-yellow-400/54 hover:shadow-[0_20px_54px_rgba(12,11,4,0.7),0_0_40px_rgba(250,204,21,0.18),0_0_26px_rgba(74,222,128,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400/75 cursor-pointer"
    >
      {/* Subtle Sunlit Meadow Dot Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-38 transition-opacity duration-300 group-hover:opacity-70"
        style={{
          backgroundImage:
            'radial-gradient(rgba(250, 204, 21, 0.14) 1px, transparent 1px), radial-gradient(rgba(74, 222, 128, 0.1) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          backgroundPosition: '0 0, 12px 12px',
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
            'linear-gradient(90deg, transparent 3%, #FACC15 28%, #4ADE80 58%, #FEF08A 84%, transparent 97%)',
        }}
      />

      {/* Soft Upper Sunlit Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[88%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.94 : 0.6,
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(250, 204, 21, 0.17) 0%, rgba(74, 222, 128, 0.09) 52%, transparent 74%)',
        }}
      />

      {/* Hover Micro-Tags */}
      <div aria-hidden="true" className="pointer-events-none">
        <motion.span
          initial={false}
          animate={{ opacity: isHovered ? 0.94 : 0, y: isHovered ? 0 : 6 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] right-6 rounded border border-yellow-400/42 bg-yellow-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-yellow-200"
        >
          CANARY
        </motion.span>
        <motion.span
          initial={false}
          animate={{ opacity: isHovered ? 0.92 : 0, y: isHovered ? 0 : 6 }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-6 rounded border border-green-400/42 bg-green-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-green-200"
        >
          MELODY
        </motion.span>
      </div>

      {/* Top Row */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-yellow-400/38 bg-yellow-500/16 px-3 py-1 text-xs font-semibold text-yellow-100 shadow-[0_0_16px_rgba(250,204,21,0.2)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-green-400/34 bg-green-500/12 px-2.5 py-1 text-[11px] font-medium text-green-200 whitespace-nowrap">
              {project.badgeLabel}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-yellow-400/52 group-hover:bg-yellow-500/16 group-hover:text-yellow-100 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Geometric Singing Canary on a Leafy Twig + Song Waves SVG */}
      <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 264 126"
          className="h-[112px] sm:h-[124px] w-full max-w-[264px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="cn-halo" cx="50%" cy="54%" r="52%">
              <stop offset="0%" stopColor="#FACC15" stopOpacity="0.24" />
              <stop offset="56%" stopColor="#4ADE80" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#0E0D06" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="cn-body" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="60%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#EAB308" />
            </linearGradient>
          </defs>

          <ellipse cx="132" cy="64" rx="92" ry="46" fill="url(#cn-halo)" />

          {/* Leafy Perch Branch */}
          <path
            d="M 54 96 Q 132 88 210 96"
            fill="none"
            stroke="#4ADE80"
            strokeOpacity="0.55"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M 184 92 Q 194 78 206 84 Q 196 94 184 92 Z"
            fill="rgba(74, 222, 128, 0.35)"
            stroke="#4ADE80"
            strokeWidth="1.3"
          />

          {/* Singing Canary Bird */}
          <g
            style={{
              transformOrigin: '132px 72px',
              transform: isHovered ? 'translateY(-3px) rotate(-2deg)' : 'translateY(0) rotate(0deg)',
              transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Tail Feather */}
            <path
              d="M 156 68 L 190 54 L 184 68 L 162 78 Z"
              fill="#1E1B0A"
              stroke="#EAB308"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            {/* Round Canary Body */}
            <path
              d="M 102 68 C 102 44, 126 32, 146 42 C 164 52, 164 78, 142 86 C 122 92, 102 84, 102 68 Z"
              fill="#1E1B08"
              stroke="url(#cn-body)"
              strokeWidth="2.2"
            />
            {/* Folded Wing */}
            <path
              d="M 124 58 C 138 52, 154 60, 150 74 C 138 78, 126 72, 124 58 Z"
              fill="rgba(250, 204, 21, 0.22)"
              stroke="#FEF08A"
              strokeWidth="1.5"
            />
            {/* Beak */}
            <polygon points="103,50 90,54 103,58" fill="#FB923C" />
            {/* Eye */}
            <circle cx="115" cy="50" r="2.6" fill="#FEF9C3" />
            {/* Legs on Twig */}
            <line x1="126" y1="86" x2="124" y2="93" stroke="#FB923C" strokeWidth="2" strokeLinecap="round" />
            <line x1="138" y1="86" x2="140" y2="93" stroke="#FB923C" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* Acoustic Melody Arcs */}
          <g
            fill="none"
            stroke="#FEF08A"
            strokeLinecap="round"
            style={{
              opacity: isHovered ? 0.95 : 0.65,
              transformOrigin: '80px 48px',
              transform: isHovered ? 'translateX(-4px) scale(1.06)' : 'translateX(0) scale(1)',
              transition: 'all 400ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <path d="M 80 42 A 14 14 0 0 0 80 62" strokeWidth="1.8" />
            <path d="M 70 36 A 22 22 0 0 0 70 68" strokeWidth="1.4" strokeOpacity="0.65" />
          </g>
        </svg>

        {/* Sleek Status Pill */}
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full border border-yellow-400/28 bg-[#151307]/92 px-3.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.5)]"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-yellow-400"
            style={{
              boxShadow: isHovered
                ? '0 0 10px rgba(250, 204, 21, 0.95)'
                : '0 0 5px rgba(250, 204, 21, 0.55)',
            }}
          />
          <span className="font-mono text-[10.5px] font-semibold tracking-wide text-slate-200">
            Song · Feathers · Nature
          </span>
          <span className="rounded border border-green-400/38 bg-green-500/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-green-200">
            VIDEO
          </span>
        </div>
      </div>

      {/* Bottom Title & Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="text-[clamp(15px,4vw,20.5px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-yellow-100">
          {project.title}
        </h2>
        <p className="text-[clamp(11px,2.9vw,13.5px)] leading-relaxed text-slate-300/82">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
