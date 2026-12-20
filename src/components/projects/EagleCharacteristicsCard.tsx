import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface EagleCharacteristicsCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Eagle Characteristics ("ویژگی‌های عقاب") Kindergarten Featured Bento Card.
 * Deep Alpine Obsidian, Sovereign Amber Gold & Sky-Blue altitude aesthetic,
 * 100% isolated from the site's Light/Dark & orange switcher. Pure inline SVG + GPU transforms.
 */
export function EagleCharacteristicsCard({
  project,
  onOpen,
}: EagleCharacteristicsCardProps) {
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
      data-testid="eagle-characteristics-bento-card"
      data-project-theme={project.theme?.id ?? 'eagle-golden-sky'}
      data-cursor-accent={project.theme?.primaryHex ?? '#F59E0B'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-amber-400/24 bg-gradient-to-b from-[#13100A] via-[#0B0A0D] to-[#06080E] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(8,6,4,0.56)] transition-all duration-300 hover:border-amber-400/54 hover:shadow-[0_20px_54px_rgba(8,6,4,0.68),0_0_40px_rgba(245,158,11,0.18),0_0_26px_rgba(56,189,248,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75 cursor-pointer"
    >
      {/* Subtle Sky Altitude Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-38 transition-opacity duration-300 group-hover:opacity-70"
        style={{
          backgroundImage:
            'linear-gradient(rgba(245, 158, 11, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.07) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
          maskImage:
            'radial-gradient(ellipse 80% 76% at 50% 48%, black 24%, transparent 96%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 76% at 50% 48%, black 24%, transparent 96%)',
        }}
      />

      {/* Top-Edge Signature Rim (Sovereign Gold -> Sky Cyan -> Bronze) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
          isHovered ? 'animate-mitrax-aurora opacity-100' : 'opacity-85'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 3%, #F59E0B 26%, #FDE047 52%, #38BDF8 82%, transparent 97%)',
        }}
      />

      {/* Soft Upper Golden-Sky Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[88%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.94 : 0.6,
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(245, 158, 11, 0.16) 0%, rgba(56, 189, 248, 0.1) 54%, transparent 74%)',
        }}
      />

      {/* Symmetrical Nature Micro-Tags Revealed on Hover / Touch-Hold */}
      <div aria-hidden="true" className="pointer-events-none">
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.94 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] right-6 rounded border border-amber-400/42 bg-amber-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-amber-200"
        >
          EAGLE
        </motion.span>
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.92 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-6 rounded border border-sky-400/42 bg-sky-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-sky-200"
        >
          SKY · VISION
        </motion.span>
      </div>

      {/* Top Row: Category + Kindergarten Badge + Expand Arrow */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-amber-400/38 bg-amber-500/16 px-3 py-1 text-xs font-semibold text-amber-100 shadow-[0_0_16px_rgba(245,158,11,0.2)] whitespace-nowrap">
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
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-amber-400/52 group-hover:bg-amber-500/16 group-hover:text-amber-100 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Minimalist Soaring Golden Eagle over Alpine Peaks SVG */}
      <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 264 126"
          className="h-[112px] sm:h-[124px] w-full max-w-[264px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="eg-halo" cx="50%" cy="48%" r="52%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.24" />
              <stop offset="56%" stopColor="#38BDF8" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#0B0A0D" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="eg-wing" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="50%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>

          <ellipse cx="132" cy="60" rx="96" ry="48" fill="url(#eg-halo)" />

          {/* Sun Halo behind Soaring Eagle */}
          <circle
            cx="132"
            cy="52"
            r="26"
            fill="none"
            stroke="rgba(245, 158, 11, 0.28)"
            strokeWidth="1.2"
            strokeDasharray="3 4"
          />

          {/* Mountain Peaks Silhouette at Base */}
          <path
            d="M 46 106 L 84 74 L 112 96 L 146 66 L 180 94 L 200 80 L 222 106"
            fill="none"
            stroke="rgba(56, 189, 248, 0.36)"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Soaring Eagle Geometric Wings */}
          <g
            style={{
              transformOrigin: '132px 54px',
              transform: isHovered ? 'translateY(-4px) scale(1.04)' : 'translateY(0px) scale(1)',
              transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Outer Swept Wingspan */}
            <path
              d="M 52 44 C 78 24, 108 32, 132 50 C 156 32, 186 24, 212 44 C 188 46, 168 56, 146 68 L 132 78 L 118 68 C 96 56, 76 46, 52 44 Z"
              fill="#15110A"
              stroke="url(#eg-wing)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Inner Feather Accent Lines */}
            <path
              d="M 74 44 C 94 40, 112 48, 126 58"
              fill="none"
              stroke="#FDE047"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeOpacity="0.85"
            />
            <path
              d="M 190 44 C 170 40, 152 48, 138 58"
              fill="none"
              stroke="#FDE047"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeOpacity="0.85"
            />
            {/* Eagle Crest & Tail Diamond */}
            <circle cx="132" cy="48" r="4.5" fill="#FBBF24" />
            <path
              d="M 126 74 L 132 86 L 138 74"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Subtle Wind Flow Arcs */}
          <path
            d="M 60 28 C 76 22, 92 22, 106 26"
            fill="none"
            stroke="rgba(253, 224, 71, 0.42)"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M 158 26 C 172 22, 188 22, 204 28"
            fill="none"
            stroke="rgba(56, 189, 248, 0.42)"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>

        {/* Sleek Status Pill */}
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full border border-amber-400/28 bg-[#120F0A]/92 px-3.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.5)]"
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
            Vision · Wings · Nature
          </span>
          <span className="rounded border border-sky-400/38 bg-sky-500/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-sky-200">
            VIDEO · PPTX
          </span>
        </div>
      </div>

      {/* Bottom Title & Fluid Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="text-[clamp(15px,4vw,20.5px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-amber-100">
          {project.title}
        </h2>
        <p className="text-[clamp(11px,2.9vw,13.5px)] leading-relaxed text-slate-300/82">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
