import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface SolubleInsolubleSofiaCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Sofia Moradi — Soluble & Insoluble Substances ("آزمایش حل‌شونده‌ها و غیرحل‌شونده‌ها") Bento Card.
 * Deep Aqua-Chemistry Navy, Crystal Cyan & Amber Stone-Chocolate aesthetic,
 * 100% isolated from the site's Light/Dark & orange switcher.
 */
export function SolubleInsolubleSofiaCard({
  project,
  onOpen,
}: SolubleInsolubleSofiaCardProps) {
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
      data-testid="soluble-insoluble-sofia-bento-card"
      data-project-theme={project.theme?.id ?? 'soluble-sofia-aqua'}
      data-cursor-accent={project.theme?.primaryHex ?? '#38BDF8'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-sky-400/24 bg-gradient-to-b from-[#071520] via-[#061019] to-[#04090F] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(3,9,16,0.58)] transition-all duration-300 hover:border-sky-400/54 hover:shadow-[0_20px_54px_rgba(3,9,16,0.7),0_0_40px_rgba(56,189,248,0.18),0_0_24px_rgba(251,191,36,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/75 cursor-pointer"
    >
      {/* Subtle Lab Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-38 transition-opacity duration-300 group-hover:opacity-70"
        style={{
          backgroundImage:
            'radial-gradient(rgba(56, 189, 248, 0.16) 1px, transparent 1px)',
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
            'linear-gradient(90deg, transparent 3%, #38BDF8 28%, #FBBF24 58%, #7DD3FC 84%, transparent 97%)',
        }}
      />

      {/* Upper Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[88%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.94 : 0.6,
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(56, 189, 248, 0.16) 0%, rgba(251, 191, 36, 0.1) 54%, transparent 74%)',
        }}
      />

      {/* Hover Micro-Tags */}
      <div aria-hidden="true" className="pointer-events-none">
        <motion.span
          initial={false}
          animate={{ opacity: isHovered ? 0.94 : 0, y: isHovered ? 0 : 6 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] right-6 rounded border border-sky-400/42 bg-sky-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-sky-200"
        >
          SOLVENT · H₂O
        </motion.span>
        <motion.span
          initial={false}
          animate={{ opacity: isHovered ? 0.92 : 0, y: isHovered ? 0 : 6 }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-6 rounded border border-amber-400/42 bg-amber-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-amber-200"
        >
          LAB DEMO
        </motion.span>
      </div>

      {/* Top Row */}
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

      {/* Centerpiece: Three Beakers (Salt/Sugar Dissolved, Oil Floating, Stone Chocolate Settled) */}
      <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 264 126"
          className="h-[112px] sm:h-[124px] w-full max-w-[264px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="sof-halo" cx="50%" cy="54%" r="52%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.2" />
              <stop offset="56%" stopColor="#FBBF24" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#061019" stopOpacity="0" />
            </radialGradient>
          </defs>

          <ellipse cx="132" cy="66" rx="98" ry="44" fill="url(#sof-halo)" />

          {/* Glass 1: Dissolved Salt & Sugar (Sparkling Clear Solution) */}
          <g
            style={{
              transform: isHovered ? 'translateY(-3px)' : 'translateY(0)',
              transition: 'transform 360ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <path
              d="M 42 36 L 48 96 Q 49 102 55 102 L 83 102 Q 89 102 90 96 L 96 36 Z"
              fill="rgba(14, 165, 233, 0.14)"
              stroke="#38BDF8"
              strokeWidth="1.6"
            />
            <path
              d="M 46 54 Q 69 50 92 54 L 89 96 Q 88 100 83 100 L 55 100 Q 50 100 49 96 Z"
              fill="rgba(56, 189, 248, 0.22)"
            />
            <circle cx="62" cy="68" r="2" fill="#E0F2FE" />
            <circle cx="76" cy="76" r="1.8" fill="#BAE6FD" />
            <circle cx="68" cy="86" r="1.5" fill="#7DD3FC" />
            {/* Stirring Spoon */}
            <line
              x1="74"
              y1="22"
              x2="65"
              y2="88"
              stroke="#E2E8F0"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>

          {/* Glass 2: Floating Oil Layer */}
          <g
            style={{
              transform: isHovered ? 'translateY(-5px)' : 'translateY(0)',
              transition: 'transform 400ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <path
              d="M 106 34 L 112 96 Q 113 102 119 102 L 145 102 Q 151 102 152 96 L 158 34 Z"
              fill="rgba(14, 165, 233, 0.12)"
              stroke="#7DD3FC"
              strokeWidth="1.6"
            />
            {/* Water base */}
            <path
              d="M 111 64 L 153 64 L 151 96 Q 150 100 145 100 L 119 100 Q 114 100 113 96 Z"
              fill="rgba(56, 189, 248, 0.2)"
            />
            {/* Floating Oil Layer */}
            <rect
              x="110"
              y="52"
              width="44"
              height="12"
              rx="4"
              fill="rgba(251, 191, 36, 0.55)"
              stroke="#FBBF24"
              strokeWidth="1.2"
            />
          </g>

          {/* Glass 3: Settled Stone Chocolates */}
          <g
            style={{
              transform: isHovered ? 'translateY(-3px)' : 'translateY(0)',
              transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <path
              d="M 170 36 L 176 96 Q 177 102 183 102 L 211 102 Q 217 102 218 96 L 224 36 Z"
              fill="rgba(14, 165, 233, 0.12)"
              stroke="#38BDF8"
              strokeWidth="1.6"
            />
            <path
              d="M 174 56 Q 197 53 220 56 L 217 96 Q 216 100 211 100 L 183 100 Q 178 100 177 96 Z"
              fill="rgba(56, 189, 248, 0.18)"
            />
            {/* Settled Stone-Chocolates */}
            <ellipse cx="187" cy="94" rx="6" ry="3.8" fill="#F59E0B" />
            <ellipse cx="199" cy="95" rx="6.5" ry="3.8" fill="#FB7185" />
            <ellipse cx="208" cy="93" rx="5.5" ry="3.5" fill="#A78BFA" />
          </g>
        </svg>

        {/* Sleek Status Pill */}
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full border border-sky-400/28 bg-[#071521]/92 px-3.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.5)]"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-sky-400"
            style={{
              boxShadow: isHovered
                ? '0 0 10px rgba(56, 189, 248, 0.95)'
                : '0 0 5px rgba(56, 189, 248, 0.55)',
            }}
          />
          <span className="font-mono text-[10.5px] font-semibold tracking-wide text-slate-200">
            Salt · Sugar · Oil · Candy
          </span>
          <span className="rounded border border-amber-400/38 bg-amber-500/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-amber-200">
            VIDEO
          </span>
        </div>
      </div>

      {/* Bottom Title & Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-[clamp(15px,4vw,20px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-sky-100">
            {project.title}
          </h2>
          <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-sky-200">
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
