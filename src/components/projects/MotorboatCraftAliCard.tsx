import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface MotorboatCraftAliCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Ali Abdollahi — Recycled Bottle Motorboat ("دست‌ساخته علمی — قایق موتوری بازیافتی") Bento Card.
 * Deep Maritime Navy, Wave Sky-Cyan & Coral Propeller aesthetic,
 * 100% isolated from the site's Light/Dark & orange switcher.
 */
export function MotorboatCraftAliCard({
  project,
  onOpen,
}: MotorboatCraftAliCardProps) {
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
      data-testid="motorboat-craft-ali-bento-card"
      data-project-theme={project.theme?.id ?? 'motorboat-navy-coral'}
      data-cursor-accent={project.theme?.primaryHex ?? '#38BDF8'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-sky-400/24 bg-gradient-to-b from-[#081526] via-[#06101D] to-[#030811] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(3,8,18,0.6)] transition-all duration-300 hover:border-sky-400/54 hover:shadow-[0_20px_54px_rgba(3,8,18,0.72),0_0_40px_rgba(56,189,248,0.18),0_0_24px_rgba(251,113,133,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/75 cursor-pointer"
    >
      {/* Blueprint Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-36 transition-opacity duration-300 group-hover:opacity-70"
        style={{
          backgroundImage:
            'linear-gradient(rgba(56, 189, 248, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(251, 113, 133, 0.06) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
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
            'linear-gradient(90deg, transparent 3%, #38BDF8 28%, #FB7185 58%, #7DD3FC 84%, transparent 97%)',
        }}
      />

      {/* Upper Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[88%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.94 : 0.6,
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(56, 189, 248, 0.16) 0%, rgba(251, 113, 133, 0.1) 52%, transparent 74%)',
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
          HYDRO CRAFT
        </motion.span>
        <motion.span
          initial={false}
          animate={{ opacity: isHovered ? 0.92 : 0, y: isHovered ? 0 : 6 }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-6 rounded border border-rose-400/42 bg-rose-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-rose-200"
        >
          PROPELLER
        </motion.span>
      </div>

      {/* Top Row */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-sky-400/38 bg-sky-500/16 px-3 py-1 text-xs font-semibold text-sky-100 shadow-[0_0_16px_rgba(56,189,248,0.2)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-rose-400/34 bg-rose-500/12 px-2.5 py-1 text-[11px] font-medium text-rose-200 whitespace-nowrap">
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

      {/* Centerpiece: Recycled Bottle Motorboat SVG */}
      <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 264 126"
          className="h-[112px] sm:h-[124px] w-full max-w-[264px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="boat-halo" cx="50%" cy="54%" r="52%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.2" />
              <stop offset="56%" stopColor="#FB7185" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#06101D" stopOpacity="0" />
            </radialGradient>
          </defs>

          <ellipse cx="132" cy="68" rx="96" ry="44" fill="url(#boat-halo)" />

          {/* Boat Hull & Bottle Body */}
          <g
            style={{
              transform: isHovered ? 'translateX(6px) translateY(-2px)' : 'translateX(0)',
              transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Plastic Bottle Hull */}
            <path
              d="M 76 62 L 164 62 C 180 62 192 68 198 76 L 198 80 L 76 80 Z"
              fill="rgba(56, 189, 248, 0.2)"
              stroke="#38BDF8"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Bottle Cap Nose */}
            <rect x="196" y="71" width="8" height="8" rx="2" fill="#FB7185" />
            {/* Deck Motor Module */}
            <rect
              x="104"
              y="46"
              width="38"
              height="16"
              rx="4"
              fill="#0E2238"
              stroke="#FB7185"
              strokeWidth="1.6"
            />
            <line x1="114" y1="54" x2="132" y2="54" stroke="#FDA4AF" strokeWidth="1.8" strokeLinecap="round" />
            {/* Rear Propeller Shaft & Spinning Blades */}
            <line x1="76" y1="70" x2="58" y2="70" stroke="#E2E8F0" strokeWidth="2.2" strokeLinecap="round" />
            <ellipse cx="56" cy="61" rx="3.5" ry="9" fill="rgba(251, 113, 133, 0.55)" stroke="#FB7185" strokeWidth="1.4" />
            <ellipse cx="56" cy="79" rx="3.5" ry="9" fill="rgba(251, 113, 133, 0.55)" stroke="#FB7185" strokeWidth="1.4" />
            {/* Wake Splash Lines */}
            <path d="M 38 72 L 48 72 M 34 79 L 46 79" stroke="#7DD3FC" strokeWidth="1.6" strokeLinecap="round" opacity="0.8" />
          </g>

          {/* Animated Water Wave */}
          <path
            d="M 40 90 Q 64 82 88 90 T 136 90 T 184 90 T 226 90"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.82"
          />
          <path
            d="M 56 100 Q 80 94 104 100 T 152 100 T 208 100"
            fill="none"
            stroke="#7DD3FC"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.45"
          />
        </svg>

        {/* Sleek Status Pill */}
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full border border-sky-400/28 bg-[#071626]/92 px-3.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.5)]"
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
            Bottle · Propeller · Float
          </span>
          <span className="rounded border border-rose-400/38 bg-rose-500/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-rose-200">
            VIDEO
          </span>
        </div>
      </div>

      {/* Bottom Title & Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="text-[clamp(15px,4vw,20.5px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-sky-100">
          {project.title}
        </h2>
        <p className="text-[clamp(11px,2.9vw,13.5px)] leading-relaxed text-slate-300/82">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
