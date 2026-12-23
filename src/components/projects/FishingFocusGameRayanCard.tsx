import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface FishingFocusGameRayanCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Rayan Afrasiabi — Recycled Fishing Focus Game ("دست‌ساخته علمی — بازی ماهیگیری دقت و تمرکز") Bento Card.
 * Deep Lagoon-Teal, Turquoise Pond & Coral Fish aesthetic,
 * 100% isolated from the site's Light/Dark & orange switcher.
 */
export function FishingFocusGameRayanCard({
  project,
  onOpen,
}: FishingFocusGameRayanCardProps) {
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
      data-testid="fishing-focus-game-rayan-bento-card"
      data-project-theme={project.theme?.id ?? 'fishing-lagoon-teal'}
      data-cursor-accent={project.theme?.primaryHex ?? '#2DD4BF'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-teal-400/24 bg-gradient-to-b from-[#07181E] via-[#061217] to-[#030A0D] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(3,10,13,0.6)] transition-all duration-300 hover:border-teal-400/54 hover:shadow-[0_20px_54px_rgba(3,10,13,0.72),0_0_40px_rgba(45,212,191,0.18),0_0_24px_rgba(249,115,22,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400/75 cursor-pointer"
    >
      {/* Subtle Lagoon Dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-36 transition-opacity duration-300 group-hover:opacity-68"
        style={{
          backgroundImage:
            'radial-gradient(rgba(45, 212, 191, 0.16) 1px, transparent 1px)',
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
            'linear-gradient(90deg, transparent 3%, #2DD4BF 28%, #FB923C 58%, #5EEAD4 84%, transparent 97%)',
        }}
      />

      {/* Upper Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[88%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.94 : 0.6,
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(45, 212, 191, 0.16) 0%, rgba(251, 146, 60, 0.1) 52%, transparent 74%)',
        }}
      />

      {/* Hover Micro-Tags */}
      <div aria-hidden="true" className="pointer-events-none">
        <motion.span
          initial={false}
          animate={{ opacity: isHovered ? 0.94 : 0, y: isHovered ? 0 : 6 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] right-6 rounded border border-teal-400/42 bg-teal-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-teal-200"
        >
          FOCUS GAME
        </motion.span>
        <motion.span
          initial={false}
          animate={{ opacity: isHovered ? 0.92 : 0, y: isHovered ? 0 : 6 }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-6 rounded border border-orange-400/42 bg-orange-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-orange-200"
        >
          RECYCLED
        </motion.span>
      </div>

      {/* Top Row */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-teal-400/38 bg-teal-500/16 px-3 py-1 text-xs font-semibold text-teal-100 shadow-[0_0_16px_rgba(45,212,191,0.2)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-orange-400/34 bg-orange-500/12 px-2.5 py-1 text-[11px] font-medium text-orange-200 whitespace-nowrap">
              {project.badgeLabel}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-teal-400/52 group-hover:bg-teal-500/16 group-hover:text-teal-100 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Fishing Rod & Concentration Pond with Geometric Fish SVG */}
      <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 264 126"
          className="h-[112px] sm:h-[124px] w-full max-w-[264px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="fish-halo" cx="50%" cy="62%" r="52%">
              <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.2" />
              <stop offset="56%" stopColor="#FB923C" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#061217" stopOpacity="0" />
            </radialGradient>
          </defs>

          <ellipse cx="132" cy="76" rx="92" ry="38" fill="url(#fish-halo)" />

          {/* Pond Target Ring */}
          <ellipse
            cx="132"
            cy="88"
            rx="78"
            ry="24"
            fill="rgba(45, 212, 191, 0.1)"
            stroke="#2DD4BF"
            strokeWidth="1.6"
          />
          <ellipse
            cx="132"
            cy="88"
            rx="48"
            ry="13"
            fill="none"
            stroke="rgba(94, 234, 212, 0.35)"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />

          {/* Fishing Rod & Magnetic Hook */}
          <g
            style={{
              transformOrigin: '60px 26px',
              transform: isHovered ? 'rotate(4deg)' : 'rotate(0deg)',
              transition: 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <path
              d="M 52 38 Q 92 16 132 24"
              fill="none"
              stroke="#FDBA74"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <line
              x1="132"
              y1="24"
              x2="132"
              y2="62"
              stroke="#CBD5E1"
              strokeWidth="1.4"
              strokeDasharray="2 2"
            />
            <path
              d="M 132 62 L 132 70 C 132 75 125 75 125 70"
              fill="none"
              stroke="#FB923C"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </g>

          {/* 3 Playful Fish Inside Pond */}
          <g
            style={{
              transform: isHovered ? 'translateY(-3px)' : 'translateY(0)',
              transition: 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Center Orange Fish */}
            <ellipse cx="132" cy="88" rx="13" ry="7" fill="rgba(251, 146, 60, 0.36)" stroke="#FB923C" strokeWidth="1.6" />
            <path d="M 145 88 L 154 82 L 154 94 Z" fill="#FB923C" />
            <circle cx="125" cy="87" r="1.6" fill="#FEF3C7" />
            {/* Left Cyan Fish */}
            <ellipse cx="86" cy="91" rx="10" ry="5.5" fill="rgba(45, 212, 191, 0.34)" stroke="#5EEAD4" strokeWidth="1.4" />
            <path d="M 76 91 L 69 86 L 69 96 Z" fill="#5EEAD4" />
            {/* Right Gold Fish */}
            <ellipse cx="176" cy="86" rx="10" ry="5.5" fill="rgba(251, 191, 36, 0.3)" stroke="#FBBF24" strokeWidth="1.4" />
            <path d="M 186 86 L 193 81 L 193 91 Z" fill="#FBBF24" />
          </g>
        </svg>

        {/* Sleek Status Pill */}
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full border border-teal-400/28 bg-[#07191F]/92 px-3.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.5)]"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-teal-400"
            style={{
              boxShadow: isHovered
                ? '0 0 10px rgba(45, 212, 191, 0.95)'
                : '0 0 5px rgba(45, 212, 191, 0.55)',
            }}
          />
          <span className="font-mono text-[10.5px] font-semibold tracking-wide text-slate-200">
            Fishing · Focus · Skill Game
          </span>
          <span className="rounded border border-orange-400/38 bg-orange-500/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-orange-200">
            VIDEO
          </span>
        </div>
      </div>

      {/* Bottom Title & Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="text-[clamp(15px,4vw,20.5px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-teal-100">
          {project.title}
        </h2>
        <p className="text-[clamp(11px,2.9vw,13.5px)] leading-relaxed text-slate-300/82">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
