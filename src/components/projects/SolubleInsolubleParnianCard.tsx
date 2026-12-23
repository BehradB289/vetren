import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface SolubleInsolubleParnianCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Parnian Zare Mohazabieh — Soluble & Insoluble Substances ("آزمایش حل‌شونده‌ها و غیرحل‌شونده‌ها") Bento Card.
 * Deep Forest-Obsidian, Citrus Lemon & Emerald Legume-Lab aesthetic,
 * 100% isolated from the site's Light/Dark & orange switcher.
 */
export function SolubleInsolubleParnianCard({
  project,
  onOpen,
}: SolubleInsolubleParnianCardProps) {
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
      data-testid="soluble-insoluble-parnian-bento-card"
      data-project-theme={project.theme?.id ?? 'soluble-parnian-lemon'}
      data-cursor-accent={project.theme?.primaryHex ?? '#FACC15'}
      data-cursor-surface="dark"
      onClick={handleClick}
      onMouseEnter={() => setPointerHovered(true)}
      onMouseLeave={() => setPointerHovered(false)}
      onFocus={() => setPointerHovered(true)}
      onBlur={() => setPointerHovered(false)}
      {...touchHandlers}
      aria-label={`مشاهده جزئیات پروژه ${project.title} — ${project.author}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      whileTap={{ scale: 0.992 }}
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-yellow-400/24 bg-gradient-to-b from-[#091812] via-[#07120E] to-[#040A07] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(3,11,7,0.6)] transition-all duration-300 hover:border-yellow-400/54 hover:shadow-[0_20px_54px_rgba(3,11,7,0.72),0_0_40px_rgba(250,204,21,0.18),0_0_24px_rgba(52,211,153,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400/75 cursor-pointer"
    >
      {/* Subtle Lab Dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-36 transition-opacity duration-300 group-hover:opacity-68"
        style={{
          backgroundImage:
            'radial-gradient(rgba(250, 204, 21, 0.16) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
          maskImage:
            'radial-gradient(ellipse 80% 74% at 50% 48%, black 26%, transparent 96%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 74% at 50% 48%, black 26%, transparent 96%)',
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
            'linear-gradient(90deg, transparent 3%, #FACC15 28%, #34D399 58%, #FEF08A 84%, transparent 97%)',
        }}
      />

      {/* Upper Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[88%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.94 : 0.6,
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(250, 204, 21, 0.16) 0%, rgba(52, 211, 153, 0.1) 52%, transparent 74%)',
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
          CITRUS · MIX
        </motion.span>
        <motion.span
          initial={false}
          animate={{ opacity: isHovered ? 0.92 : 0, y: isHovered ? 0 : 6 }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-6 rounded border border-emerald-400/42 bg-emerald-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-emerald-200"
        >
          SEDIMENT
        </motion.span>
      </div>

      {/* Top Row */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-yellow-400/38 bg-yellow-500/16 px-3 py-1 text-xs font-semibold text-yellow-100 shadow-[0_0_16px_rgba(250,204,21,0.2)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-emerald-400/34 bg-emerald-500/12 px-2.5 py-1 text-[11px] font-medium text-emerald-200 whitespace-nowrap">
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

      {/* Centerpiece: Lemon Juice Solution Glass & Beans/Lentils Sediment Glass */}
      <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 264 126"
          className="h-[112px] sm:h-[124px] w-full max-w-[264px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="par-halo" cx="50%" cy="54%" r="52%">
              <stop offset="0%" stopColor="#FACC15" stopOpacity="0.2" />
              <stop offset="56%" stopColor="#34D399" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#07120E" stopOpacity="0" />
            </radialGradient>
          </defs>

          <ellipse cx="132" cy="66" rx="94" ry="44" fill="url(#par-halo)" />

          {/* Left Glass: Lemon Juice + Dissolved Sugar/Salt */}
          <g
            style={{
              transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
              transition: 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <path
              d="M 56 34 L 63 98 Q 64 104 71 104 L 109 104 Q 116 104 117 98 L 124 34 Z"
              fill="rgba(250, 204, 21, 0.12)"
              stroke="#FACC15"
              strokeWidth="1.8"
            />
            <path
              d="M 60 54 Q 90 50 120 54 L 116 98 Q 115 102 109 102 L 71 102 Q 65 102 64 98 Z"
              fill="rgba(250, 204, 21, 0.28)"
            />
            {/* Lemon slice on rim */}
            <circle cx="118" cy="34" r="10" fill="rgba(250, 204, 21, 0.35)" stroke="#FEF08A" strokeWidth="1.4" />
            <circle cx="84" cy="70" r="2" fill="#FEF9C3" />
            <circle cx="96" cy="82" r="1.8" fill="#FEF08A" />
          </g>

          {/* Right Glass: Beans & Lentils Settled at Bottom */}
          <g
            style={{
              transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
              transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <path
              d="M 140 34 L 147 98 Q 148 104 155 104 L 193 104 Q 200 104 201 98 L 208 34 Z"
              fill="rgba(52, 211, 153, 0.12)"
              stroke="#34D399"
              strokeWidth="1.8"
            />
            <path
              d="M 144 54 Q 174 50 204 54 L 200 98 Q 199 102 193 102 L 155 102 Q 149 102 148 98 Z"
              fill="rgba(56, 189, 248, 0.16)"
            />
            {/* Settled Beans & Lentils */}
            <ellipse cx="160" cy="96" rx="6.5" ry="4" fill="#D97706" stroke="#FCD34D" strokeWidth="1" />
            <ellipse cx="174" cy="97" rx="5.5" ry="3.5" fill="#10B981" stroke="#6EE7B7" strokeWidth="1" />
            <ellipse cx="187" cy="95" rx="6.5" ry="4" fill="#B45309" stroke="#FDE68A" strokeWidth="1" />
            <ellipse cx="168" cy="90" rx="5" ry="3.2" fill="#34D399" />
            <ellipse cx="181" cy="89" rx="5" ry="3.2" fill="#F59E0B" />
          </g>
        </svg>

        {/* Sleek Status Pill */}
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full border border-yellow-400/28 bg-[#091711]/92 px-3.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.5)]"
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
            Lemon · Salt · Beans · Lentils
          </span>
          <span className="rounded border border-emerald-400/38 bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-emerald-200">
            VIDEO
          </span>
        </div>
      </div>

      {/* Bottom Title & Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-[clamp(15px,4vw,20px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-yellow-100">
            {project.title}
          </h2>
          <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-yellow-200">
            {project.author}
          </span>
        </div>
        <p className="text-[clamp(11px,2.9vw,13.5px)] leading-relaxed text-slate-300/82">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
