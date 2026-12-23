import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface PangolinLifeCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Pangolin Life ("آشنایی با زندگی پانگولین") Kindergarten Bento Card.
 * Deep Earth-Umber, Warm Bronze-Amber & Forest Sage aesthetic,
 * 100% isolated from the site's Light/Dark & orange switcher.
 */
export function PangolinLifeCard({ project, onOpen }: PangolinLifeCardProps) {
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
      data-testid="pangolin-life-bento-card"
      data-project-theme={project.theme?.id ?? 'pangolin-amber-terra'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-amber-400/24 bg-gradient-to-b from-[#15100A] via-[#0E0B07] to-[#080604] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(12,8,4,0.58)] transition-all duration-300 hover:border-amber-400/54 hover:shadow-[0_20px_54px_rgba(12,8,4,0.7),0_0_40px_rgba(245,158,11,0.18),0_0_26px_rgba(132,204,22,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75 cursor-pointer"
    >
      {/* Subtle Organic Scale-Dot Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-38 transition-opacity duration-300 group-hover:opacity-70"
        style={{
          backgroundImage:
            'radial-gradient(rgba(245, 158, 11, 0.14) 1px, transparent 1px), radial-gradient(rgba(132, 204, 22, 0.11) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          backgroundPosition: '0 0, 12px 12px',
          maskImage:
            'radial-gradient(ellipse 80% 76% at 50% 48%, black 24%, transparent 96%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 76% at 50% 48%, black 24%, transparent 96%)',
        }}
      />

      {/* Top-Edge Signature Rim */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
          isHovered ? 'animate-mitrax-aurora opacity-100' : 'opacity-85'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 3%, #F59E0B 28%, #84CC16 58%, #FBBF24 84%, transparent 97%)',
        }}
      />

      {/* Soft Upper Amber-Terra Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[88%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.94 : 0.6,
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(245, 158, 11, 0.16) 0%, rgba(132, 204, 22, 0.09) 52%, transparent 74%)',
        }}
      />

      {/* Hover Micro-Tags */}
      <div aria-hidden="true" className="pointer-events-none">
        <motion.span
          initial={false}
          animate={{ opacity: isHovered ? 0.94 : 0, y: isHovered ? 0 : 6 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] right-6 rounded border border-amber-400/42 bg-amber-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-amber-200"
        >
          PANGOLIN
        </motion.span>
        <motion.span
          initial={false}
          animate={{ opacity: isHovered ? 0.92 : 0, y: isHovered ? 0 : 6 }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-6 rounded border border-lime-400/42 bg-lime-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-lime-200"
        >
          WILDLIFE
        </motion.span>
      </div>

      {/* Top Row */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-amber-400/38 bg-amber-500/16 px-3 py-1 text-xs font-semibold text-amber-100 shadow-[0_0_16px_rgba(245,158,11,0.2)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-lime-400/34 bg-lime-500/12 px-2.5 py-1 text-[11px] font-medium text-lime-200 whitespace-nowrap">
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

      {/* Centerpiece: Stylized Armored Pangolin with Protective Scales SVG */}
      <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 264 126"
          className="h-[112px] sm:h-[124px] w-full max-w-[264px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="pg-halo" cx="50%" cy="54%" r="52%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.22" />
              <stop offset="56%" stopColor="#84CC16" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#0E0B07" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="pg-shell" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="60%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#84CC16" />
            </linearGradient>
          </defs>

          <ellipse cx="132" cy="66" rx="94" ry="46" fill="url(#pg-halo)" />

          {/* Ground Leafy Line */}
          <line
            x1="46"
            y1="96"
            x2="218"
            y2="96"
            stroke="rgba(132, 204, 22, 0.3)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />

          {/* Stylized Pangolin Body + Curled Armored Tail */}
          <g
            style={{
              transformOrigin: '132px 72px',
              transform: isHovered ? 'translateY(-3px) scale(1.03)' : 'translateY(0) scale(1)',
              transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Armored Arch Back & Tail */}
            <path
              d="M 76 74 C 84 44, 128 34, 162 46 C 186 55, 202 72, 212 88 C 194 92, 174 88, 158 84 L 96 84 C 86 84, 80 80, 76 74 Z"
              fill="#1A130B"
              stroke="url(#pg-shell)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Snout & Head */}
            <path
              d="M 78 72 C 66 72, 56 78, 52 84 C 60 88, 72 88, 84 82"
              fill="#1E160C"
              stroke="#FBBF24"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="71" cy="77" r="2.1" fill="#FEF3C7" />

            {/* Overlapping Geometric Keratin Scales */}
            <g fill="none" stroke="#F59E0B" strokeWidth="1.4" strokeOpacity="0.82">
              <path d="M 96 58 Q 104 68 112 58" />
              <path d="M 112 54 Q 120 64 128 54" />
              <path d="M 128 54 Q 136 64 144 54" />
              <path d="M 144 58 Q 152 68 160 58" />
              <path d="M 104 70 Q 112 79 120 70" />
              <path d="M 120 68 Q 128 78 136 68" />
              <path d="M 136 68 Q 144 78 152 68" />
              <path d="M 152 72 Q 160 80 168 72" />
              <path d="M 170 76 Q 178 84 186 78" />
            </g>

            {/* Little Legs */}
            <line x1="100" y1="84" x2="96" y2="95" stroke="#FBBF24" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="146" y1="84" x2="148" y2="95" stroke="#FBBF24" strokeWidth="2.4" strokeLinecap="round" />
          </g>

          {/* Small Forest Leaf Accents */}
          <path
            d="M 52 54 Q 60 44 68 52 Q 60 58 52 54 Z"
            fill="rgba(132, 204, 22, 0.35)"
            stroke="#A3E635"
            strokeWidth="1.2"
          />
          <circle cx="204" cy="42" r="2" fill="#A3E635" fillOpacity="0.7" />
        </svg>

        {/* Sleek Status Pill */}
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full border border-amber-400/28 bg-[#140F09]/92 px-3.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.5)]"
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
            Scales · Habitat · Nature
          </span>
          <span className="rounded border border-lime-400/38 bg-lime-500/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-lime-200">
            VIDEO
          </span>
        </div>
      </div>

      {/* Bottom Title & Subtitle */}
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
