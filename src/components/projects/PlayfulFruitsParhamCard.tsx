import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface PlayfulFruitsParhamCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Parham Hosseini Fahandazh Saadi — Playful Fruits ("میوه‌های بازیگوش") Bento Card.
 * Deep Espresso-Marine, Citrus Tangerine & Water-Density Aqua aesthetic,
 * 100% isolated from the site's Light/Dark & orange switcher.
 */
export function PlayfulFruitsParhamCard({
  project,
  onOpen,
}: PlayfulFruitsParhamCardProps) {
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
      data-testid="playful-fruits-parham-bento-card"
      data-project-theme={project.theme?.id ?? 'tangerine-buoyancy-amber'}
      data-cursor-accent={project.theme?.primaryHex ?? '#FB923C'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-orange-400/24 bg-gradient-to-b from-[#181108] via-[#100D08] to-[#070708] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(12,7,3,0.6)] transition-all duration-300 hover:border-orange-400/54 hover:shadow-[0_20px_54px_rgba(12,7,3,0.72),0_0_40px_rgba(251,146,60,0.18),0_0_24px_rgba(56,189,248,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400/75 cursor-pointer"
    >
      {/* Subtle Measurement Dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-36 transition-opacity duration-300 group-hover:opacity-68"
        style={{
          backgroundImage:
            'radial-gradient(rgba(251, 146, 60, 0.16) 1px, transparent 1px)',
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
            'linear-gradient(90deg, transparent 3%, #FB923C 28%, #38BDF8 58%, #FDBA74 84%, transparent 97%)',
        }}
      />

      {/* Upper Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[88%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.94 : 0.6,
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(251, 146, 60, 0.17) 0%, rgba(56, 189, 248, 0.11) 52%, transparent 74%)',
        }}
      />

      {/* Hover Micro-Tags */}
      <div aria-hidden="true" className="pointer-events-none">
        <motion.span
          initial={false}
          animate={{ opacity: isHovered ? 0.94 : 0, y: isHovered ? 0 : 6 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] right-6 rounded border border-orange-400/42 bg-orange-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-orange-200"
        >
          BUOYANCY
        </motion.span>
        <motion.span
          initial={false}
          animate={{ opacity: isHovered ? 0.92 : 0, y: isHovered ? 0 : 6 }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-6 rounded border border-sky-400/42 bg-sky-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-sky-200"
        >
          DENSITY
        </motion.span>
      </div>

      {/* Top Row */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-orange-400/38 bg-orange-500/16 px-3 py-1 text-xs font-semibold text-orange-100 shadow-[0_0_16px_rgba(251,146,60,0.2)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-sky-400/34 bg-sky-500/12 px-2.5 py-1 text-[11px] font-medium text-sky-200 whitespace-nowrap">
              {project.badgeLabel}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-orange-400/52 group-hover:bg-orange-500/16 group-hover:text-orange-100 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Water Tank with 3 Tangerines (Float / Mid / Sink) */}
      <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 264 126"
          className="h-[112px] sm:h-[124px] w-full max-w-[264px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="tan-halo" cx="50%" cy="54%" r="52%">
              <stop offset="0%" stopColor="#FB923C" stopOpacity="0.2" />
              <stop offset="56%" stopColor="#38BDF8" stopOpacity="0.11" />
              <stop offset="100%" stopColor="#100D08" stopOpacity="0" />
            </radialGradient>
          </defs>

          <ellipse cx="132" cy="66" rx="96" ry="44" fill="url(#tan-halo)" />

          {/* Glass Water Tank */}
          <rect
            x="48"
            y="24"
            width="168"
            height="84"
            rx="12"
            fill="rgba(56, 189, 248, 0.08)"
            stroke="#38BDF8"
            strokeWidth="1.7"
          />
          {/* Water Fill */}
          <path
            d="M 50 44 Q 92 38 132 44 T 214 44 L 214 96 Q 214 106 204 106 L 60 106 Q 50 106 50 96 Z"
            fill="rgba(56, 189, 248, 0.16)"
          />

          {/* 1) Full-Peel Tangerine Floating on Top (Air Pockets) */}
          <g
            style={{
              transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
              transition: 'transform 360ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <circle cx="86" cy="44" r="14" fill="rgba(251, 146, 60, 0.45)" stroke="#FB923C" strokeWidth="2.2" />
            <circle cx="81" cy="40" r="1.5" fill="#FEF3C7" />
            <circle cx="91" cy="42" r="1.5" fill="#FEF3C7" />
            <circle cx="86" cy="48" r="1.4" fill="#FEF3C7" />
            <path d="M 86 30 Q 91 25 94 28" fill="none" stroke="#4ADE80" strokeWidth="1.8" strokeLinecap="round" />
          </g>

          {/* 2) Partially Peeled Tangerine Suspended in Middle */}
          <g
            style={{
              transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
              transition: 'transform 400ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <circle cx="132" cy="68" r="13" fill="rgba(253, 186, 116, 0.34)" stroke="#FDBA74" strokeWidth="1.8" />
            <path d="M 122 61 A 13 13 0 0 1 142 61" fill="none" stroke="#F97316" strokeWidth="2.4" strokeDasharray="3 2" />
            <circle cx="132" cy="68" r="3" fill="rgba(251, 146, 60, 0.45)" />
          </g>

          {/* 3) Fully Peeled Tangerine Sunk to Bottom */}
          <g
            style={{
              transform: isHovered ? 'translateY(2px)' : 'translateY(0)',
              transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <circle cx="178" cy="91" r="12" fill="rgba(251, 191, 36, 0.32)" stroke="#FBBF24" strokeWidth="1.5" />
            <line x1="178" y1="79" x2="178" y2="103" stroke="rgba(254, 243, 199, 0.45)" strokeWidth="1" />
            <line x1="166" y1="91" x2="190" y2="91" stroke="rgba(254, 243, 199, 0.45)" strokeWidth="1" />
          </g>
        </svg>

        {/* Sleek Status Pill */}
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full border border-orange-400/28 bg-[#171109]/92 px-3.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.5)]"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-orange-400"
            style={{
              boxShadow: isHovered
                ? '0 0 10px rgba(251, 146, 60, 0.95)'
                : '0 0 5px rgba(251, 146, 60, 0.55)',
            }}
          />
          <span className="font-mono text-[10.5px] font-semibold tracking-wide text-slate-200">
            Float · Mid · Sink · Air Pockets
          </span>
          <span className="rounded border border-sky-400/38 bg-sky-500/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-sky-200">
            VIDEO
          </span>
        </div>
      </div>

      {/* Bottom Title & Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="text-[clamp(15px,4vw,20.5px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-orange-100">
          {project.title}
        </h2>
        <p className="text-[clamp(11px,2.9vw,13.5px)] leading-relaxed text-slate-300/82">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
