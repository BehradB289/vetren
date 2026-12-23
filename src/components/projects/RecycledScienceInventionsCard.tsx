import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface RecycledScienceInventionsCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Recycled Science Inventions ("دست‌ساخته‌های علمی با مواد بازیافتی") Kindergarten Bento Card.
 * Deep Eco-Teal, Recycle Emerald & Craft Amber aesthetic,
 * 100% isolated from the site's Light/Dark & orange switcher.
 */
export function RecycledScienceInventionsCard({
  project,
  onOpen,
}: RecycledScienceInventionsCardProps) {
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
      data-testid="recycled-science-inventions-bento-card"
      data-project-theme={project.theme?.id ?? 'recycled-teal-lime'}
      data-cursor-accent={project.theme?.primaryHex ?? '#10B981'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-emerald-400/24 bg-gradient-to-b from-[#061513] via-[#050E0D] to-[#030808] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(2,12,10,0.58)] transition-all duration-300 hover:border-emerald-400/54 hover:shadow-[0_20px_54px_rgba(2,12,10,0.7),0_0_40px_rgba(16,185,129,0.18),0_0_26px_rgba(251,191,36,0.13)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/75 cursor-pointer"
    >
      {/* Eco Blueprint Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-38 transition-opacity duration-300 group-hover:opacity-72"
        style={{
          backgroundImage:
            'linear-gradient(rgba(16, 185, 129, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(251, 191, 36, 0.06) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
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
            'linear-gradient(90deg, transparent 3%, #10B981 26%, #FBBF24 54%, #2DD4BF 82%, transparent 97%)',
        }}
      />

      {/* Soft Upper Eco Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[88%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.94 : 0.6,
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(16, 185, 129, 0.16) 0%, rgba(251, 191, 36, 0.09) 52%, transparent 74%)',
        }}
      />

      {/* Hover Micro-Tags */}
      <div aria-hidden="true" className="pointer-events-none">
        <motion.span
          initial={false}
          animate={{ opacity: isHovered ? 0.94 : 0, y: isHovered ? 0 : 6 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] right-6 rounded border border-emerald-400/42 bg-emerald-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-emerald-200"
        >
          ECO LAB
        </motion.span>
        <motion.span
          initial={false}
          animate={{ opacity: isHovered ? 0.92 : 0, y: isHovered ? 0 : 6 }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-6 rounded border border-amber-400/42 bg-amber-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-amber-200"
        >
          RECYCLE
        </motion.span>
      </div>

      {/* Top Row */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-emerald-400/38 bg-emerald-500/16 px-3 py-1 text-xs font-semibold text-emerald-100 shadow-[0_0_16px_rgba(16,185,129,0.2)] whitespace-nowrap">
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
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-emerald-400/52 group-hover:bg-emerald-500/16 group-hover:text-emerald-100 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Eco Science Kit (Anemometer Cups + Periscope + Kaleidoscope) SVG */}
      <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 264 126"
          className="h-[112px] sm:h-[124px] w-full max-w-[264px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="rc-halo" cx="50%" cy="54%" r="52%">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.22" />
              <stop offset="56%" stopColor="#FBBF24" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#050E0D" stopOpacity="0" />
            </radialGradient>
          </defs>

          <ellipse cx="132" cy="64" rx="96" ry="46" fill="url(#rc-halo)" />

          {/* Left: Periscope (Submarine Camera Tube) */}
          <g
            style={{
              transformOrigin: '68px 66px',
              transform: isHovered ? 'translateY(-3px)' : 'translateY(0)',
              transition: 'transform 400ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <path
              d="M 54 34 L 78 34 L 78 90 L 92 90"
              fill="none"
              stroke="#2DD4BF"
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeOpacity="0.26"
            />
            <path
              d="M 54 34 L 78 34 L 78 90 L 92 90"
              fill="none"
              stroke="#2DD4BF"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Mirror Slants */}
            <line x1="74" y1="30" x2="82" y2="38" stroke="#FBBF24" strokeWidth="2" />
            <line x1="74" y1="86" x2="82" y2="94" stroke="#FBBF24" strokeWidth="2" />
          </g>

          {/* Center: Cup Anemometer (Wind Speed Meter) */}
          <g
            style={{
              transformOrigin: '134px 54px',
              transform: isHovered ? 'scale(1.06)' : 'scale(1)',
              transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <line x1="134" y1="54" x2="134" y2="98" stroke="#34D399" strokeWidth="2.6" strokeLinecap="round" />
            <line x1="118" y1="98" x2="150" y2="98" stroke="#34D399" strokeWidth="2.6" strokeLinecap="round" />
            {/* Rotating Arms */}
            <line x1="106" y1="54" x2="162" y2="54" stroke="#A7F3D0" strokeWidth="2" />
            <circle cx="134" cy="54" r="5" fill="#06211B" stroke="#10B981" strokeWidth="2" />
            {/* Disposable Paper Cups */}
            <path d="M 106 46 A 8 8 0 0 0 106 62 Z" fill="#FBBF24" fillOpacity="0.32" stroke="#FBBF24" strokeWidth="1.8" />
            <path d="M 162 46 A 8 8 0 0 1 162 62 Z" fill="#FBBF24" fillOpacity="0.32" stroke="#FBBF24" strokeWidth="1.8" />
            {/* Wind Arc */}
            <path d="M 118 34 Q 134 26 150 34" fill="none" stroke="rgba(45, 212, 191, 0.65)" strokeWidth="1.5" strokeDasharray="3 3" />
          </g>

          {/* Right: Kaleidoscope Prism */}
          <g
            style={{
              transformOrigin: '198px 64px',
              transform: isHovered ? 'rotate(12deg) scale(1.05)' : 'rotate(0deg) scale(1)',
              transition: 'transform 440ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <polygon
              points="198,38 219,50 219,74 198,86 177,74 177,50"
              fill="#071C18"
              stroke="#10B981"
              strokeWidth="1.8"
            />
            <polygon
              points="198,46 211,68 185,68"
              fill="rgba(251, 191, 36, 0.25)"
              stroke="#FBBF24"
              strokeWidth="1.4"
            />
            <circle cx="198" cy="62" r="4" fill="#2DD4BF" />
          </g>
        </svg>

        {/* Sleek Status Pill */}
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full border border-emerald-400/28 bg-[#061411]/92 px-3.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.5)]"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-emerald-400"
            style={{
              boxShadow: isHovered
                ? '0 0 10px rgba(16, 185, 129, 0.95)'
                : '0 0 5px rgba(16, 185, 129, 0.55)',
            }}
          />
          <span className="font-mono text-[10.5px] font-semibold tracking-wide text-slate-200">
            Wind · Periscope · Eco Craft
          </span>
          <span className="rounded border border-amber-400/38 bg-amber-500/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-amber-200">
            VIDEO
          </span>
        </div>
      </div>

      {/* Bottom Title & Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="text-[clamp(15px,4vw,20.5px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-emerald-100">
          {project.title}
        </h2>
        <p className="text-[clamp(11px,2.9vw,13.5px)] leading-relaxed text-slate-300/82">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
