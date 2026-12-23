import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface PeacockBirdsIliyaCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Iliya Najafi — Peacock ("آشنایی با پرندگان — دنیای طاووس") Kindergarten Bento Card.
 * Deep Royal Peacock-Teal, Iridescent Sapphire & Gold Eye-Spot aesthetic,
 * 100% isolated from the site's Light/Dark & orange switcher.
 */
export function PeacockBirdsIliyaCard({
  project,
  onOpen,
}: PeacockBirdsIliyaCardProps) {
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
      data-testid="peacock-birds-iliya-bento-card"
      data-project-theme={project.theme?.id ?? 'peacock-iridescent-teal'}
      data-cursor-accent={project.theme?.primaryHex ?? '#14B8A6'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-teal-400/24 bg-gradient-to-b from-[#06181D] via-[#051217] to-[#030A0D] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(2,10,13,0.62)] transition-all duration-300 hover:border-teal-400/54 hover:shadow-[0_20px_54px_rgba(2,10,13,0.74),0_0_40px_rgba(20,184,166,0.2),0_0_26px_rgba(96,165,250,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400/75 cursor-pointer"
    >
      {/* Subtle Feather Starfield */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-36 transition-opacity duration-300 group-hover:opacity-68"
        style={{
          backgroundImage:
            'radial-gradient(rgba(20, 184, 166, 0.18) 1px, transparent 1px)',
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
            'linear-gradient(90deg, transparent 3%, #14B8A6 24%, #60A5FA 52%, #FBBF24 80%, transparent 97%)',
        }}
      />

      {/* Upper Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[88%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.94 : 0.6,
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(20, 184, 166, 0.18) 0%, rgba(96, 165, 250, 0.12) 52%, transparent 74%)',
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
          PEACOCK
        </motion.span>
        <motion.span
          initial={false}
          animate={{ opacity: isHovered ? 0.92 : 0, y: isHovered ? 0 : 6 }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-6 rounded border border-amber-400/42 bg-amber-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-amber-200"
        >
          PLUMAGE
        </motion.span>
      </div>

      {/* Top Row */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-teal-400/38 bg-teal-500/16 px-3 py-1 text-xs font-semibold text-teal-100 shadow-[0_0_16px_rgba(20,184,166,0.2)] whitespace-nowrap">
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
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-teal-400/52 group-hover:bg-teal-500/16 group-hover:text-teal-100 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Stylized Peacock Fanning Iridescent Tail Feathers SVG */}
      <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 264 126"
          className="h-[112px] sm:h-[124px] w-full max-w-[264px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="pea-halo" cx="50%" cy="62%" r="54%">
              <stop offset="0%" stopColor="#14B8A6" stopOpacity="0.22" />
              <stop offset="56%" stopColor="#60A5FA" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#051217" stopOpacity="0" />
            </radialGradient>
          </defs>

          <ellipse cx="132" cy="70" rx="96" ry="46" fill="url(#pea-halo)" />

          {/* Fanning Tail Plumes (7 Iridescent Ocelli) */}
          <g
            style={{
              transformOrigin: '132px 96px',
              transform: isHovered ? 'scale(1.06)' : 'scale(1)',
              transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {[-60, -40, -20, 0, 20, 40, 60].map((angle) => (
              <g key={angle} transform={`rotate(${angle} 132 96)`}>
                <line x1="132" y1="96" x2="132" y2="34" stroke="#14B8A6" strokeWidth="1.4" opacity="0.72" />
                <ellipse cx="132" cy="30" rx="7.5" ry="10" fill="rgba(20, 184, 166, 0.24)" stroke="#2DD4BF" strokeWidth="1.3" />
                <ellipse cx="132" cy="29" rx="4.2" ry="5.5" fill="rgba(251, 191, 36, 0.55)" />
                <circle cx="132" cy="29" r="2.2" fill="#3B82F6" />
              </g>
            ))}
          </g>

          {/* Peacock Royal Blue Body & Crown */}
          <g>
            <path
              d="M 122 102 C 122 86, 128 74, 132 62 C 136 74, 142 86, 142 102 Z"
              fill="#1E3A8A"
              stroke="#60A5FA"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <circle cx="132" cy="58" r="6" fill="#2563EB" stroke="#93C5FD" strokeWidth="1.6" />
            {/* Crown Plumes */}
            <path d="M 130 52 L 127 45 M 132 52 L 132 44 M 134 52 L 137 45" stroke="#FBBF24" strokeWidth="1.3" strokeLinecap="round" />
            {/* Beak */}
            <path d="M 137 58 L 143 60 L 137 62 Z" fill="#FBBF24" />
          </g>
        </svg>

        {/* Sleek Status Pill */}
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full border border-teal-400/28 bg-[#06191F]/92 px-3.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.5)]"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-teal-400"
            style={{
              boxShadow: isHovered
                ? '0 0 10px rgba(20, 184, 166, 0.95)'
                : '0 0 5px rgba(20, 184, 166, 0.55)',
            }}
          />
          <span className="font-mono text-[10.5px] font-semibold tracking-wide text-slate-200">
            Peacock · Feathers · Slides
          </span>
          <span className="rounded border border-amber-400/38 bg-amber-500/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-amber-200">
            PPTX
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
