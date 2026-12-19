import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface MicrobialResistanceCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Laboratory Sciences & Antimicrobial Resistance ("علوم آزمایشگاهی و مقاومت میکروبی")
 * Featured Bento Card. Clinical Bio-Lab Slate-Teal & Coral-Rose aesthetic, 100% isolated
 * from the site's Light/Dark & orange switcher. Pure inline SVG + GPU transforms.
 */
export function MicrobialResistanceCard({
  project,
  onOpen,
}: MicrobialResistanceCardProps) {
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
      data-testid="microbial-resistance-bento-card"
      data-project-theme={project.theme?.id ?? 'microbial-coral-mint'}
      data-cursor-accent={project.theme?.primaryHex ?? '#FB7185'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-rose-400/22 bg-gradient-to-b from-[#0A181D] via-[#061014] to-[#04080B] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(3,10,14,0.34)] transition-all duration-300 hover:border-rose-400/52 hover:shadow-[0_20px_54px_rgba(3,10,14,0.48),0_0_40px_rgba(251,113,133,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/75 cursor-pointer"
    >
      {/* Subtle Clinical Laboratory Dot Matrix */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45 transition-opacity duration-300 group-hover:opacity-78"
        style={{
          backgroundImage:
            'radial-gradient(rgba(45, 212, 191, 0.16) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
          maskImage:
            'radial-gradient(ellipse 82% 78% at 50% 48%, black 32%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 82% 78% at 50% 48%, black 32%, transparent 100%)',
        }}
      />

      {/* Top-Edge Clinical Spectrum Rim (Bio-Turquoise -> Coral-Rose -> Soft Blush) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
          isHovered ? 'animate-mitrax-aurora opacity-100' : 'opacity-84'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 3%, #2DD4BF 24%, #FB7185 52%, #FDA4AF 78%, transparent 97%)',
        }}
      />

      {/* Soft Upper Petri-Lab Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[88%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.96 : 0.6,
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(251, 113, 133, 0.16) 0%, rgba(45, 212, 191, 0.1) 50%, transparent 74%)',
        }}
      />

      {/* Symmetrical Lab HUD Micro-Tags Revealed on Hover / Touch-Hold */}
      <div aria-hidden="true" className="pointer-events-none">
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.92 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] right-6 rounded border border-rose-400/40 bg-rose-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-rose-200"
        >
          AMR · LAB
        </motion.span>
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.88 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-6 rounded border border-teal-300/38 bg-teal-400/12 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-teal-200"
        >
          ANIMATION
        </motion.span>
      </div>

      {/* Top Row: Category + Lab Animation Badge + Expand Arrow */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-rose-400/35 bg-rose-500/14 px-3 py-1 text-xs font-semibold text-rose-100 shadow-[0_0_16px_rgba(251,113,133,0.18)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-teal-300/32 bg-teal-400/12 px-2.5 py-1 text-[11px] font-medium text-teal-200 whitespace-nowrap">
              {project.badgeLabel}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-rose-400/50 group-hover:bg-rose-500/16 group-hover:text-rose-100 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Petri Dish Inhibition Zone, Microbes & Antibiotic Capsule SVG */}
      <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 248 126"
          className="h-[112px] sm:h-[124px] w-full max-w-[248px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="mr-dish-bg" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#134E4A" stopOpacity="0.34" />
              <stop offset="68%" stopColor="#0B2228" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#061216" stopOpacity="0.1" />
            </radialGradient>
            <radialGradient id="mr-zone" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.32" />
              <stop offset="65%" stopColor="#2DD4BF" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="mr-microbe" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDA4AF" />
              <stop offset="55%" stopColor="#FB7185" />
              <stop offset="100%" stopColor="#E11D48" />
            </linearGradient>
            <linearGradient id="mr-cap-teal" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#99F6E4" />
              <stop offset="100%" stopColor="#0D9488" />
            </linearGradient>
            <linearGradient id="mr-cap-light" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </linearGradient>
          </defs>

          {/* Outer Petri Dish Rim */}
          <circle
            cx="124"
            cy="63"
            r="52"
            fill="url(#mr-dish-bg)"
            stroke="rgba(94, 234, 212, 0.34)"
            strokeWidth="1.5"
          />
          <circle
            cx="124"
            cy="63"
            r="46"
            fill="none"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          {/* Antibiotic Inhibition Halo (Expands gently on hover) */}
          <circle
            cx="124"
            cy="63"
            r="26"
            fill="url(#mr-zone)"
            stroke="rgba(45, 212, 191, 0.48)"
            strokeWidth="1.2"
            strokeDasharray="3 3"
            style={{
              transformOrigin: '124px 63px',
              transform: isHovered ? 'scale(1.18)' : 'scale(0.95)',
              opacity: isHovered ? 1 : 0.72,
              transition:
                'transform 480ms cubic-bezier(0.16, 1, 0.3, 1), opacity 320ms ease',
            }}
          />

          {/* Resistant Microbe #1 (Top-Left Bacillus) */}
          <g
            style={{
              transformOrigin: '86px 46px',
              transform: isHovered
                ? 'translate(-5px, -4px) rotate(-26deg)'
                : 'translate(0px, 0px) rotate(-20deg)',
              transition: 'transform 520ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <rect
              x="76"
              y="40"
              width="21"
              height="10.5"
              rx="5.25"
              fill="url(#mr-microbe)"
              stroke="#FFE4E6"
              strokeWidth="1"
            />
            <circle cx="82" cy="45.2" r="1.7" fill="#FFF1F2" fillOpacity="0.85" />
            <circle cx="90" cy="45.2" r="1.3" fill="#FFF1F2" fillOpacity="0.65" />
          </g>

          {/* Resistant Microbe #2 (Bottom-Right Bacillus) */}
          <g
            style={{
              transformOrigin: '160px 80px',
              transform: isHovered
                ? 'translate(5px, 4px) rotate(24deg)'
                : 'translate(0px, 0px) rotate(18deg)',
              transition: 'transform 520ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <rect
              x="149"
              y="75"
              width="22"
              height="10.5"
              rx="5.25"
              fill="url(#mr-microbe)"
              stroke="#FFE4E6"
              strokeWidth="1"
            />
            <circle cx="156" cy="80.2" r="1.6" fill="#FFF1F2" fillOpacity="0.85" />
            <circle cx="164" cy="80.2" r="1.4" fill="#FFF1F2" fillOpacity="0.65" />
          </g>

          {/* Microbe Colonies (Small Coral Spores at Perimeter) */}
          <g
            style={{
              opacity: isHovered ? 0.96 : 0.72,
              transition: 'opacity 320ms ease',
            }}
          >
            <circle cx="90" cy="84" r="4.2" fill="#FB7185" fillOpacity="0.85" />
            <circle cx="97" cy="90" r="2.4" fill="#FDA4AF" fillOpacity="0.7" />
            <circle cx="158" cy="41" r="3.8" fill="#FB7185" fillOpacity="0.82" />
            <circle cx="150" cy="34" r="2.1" fill="#FDA4AF" fillOpacity="0.65" />
          </g>

          {/* Center Two-Tone Antibiotic Capsule (Tilts crisply on hover) */}
          <g
            style={{
              transformOrigin: '124px 63px',
              transform: isHovered
                ? 'rotate(-36deg) scale(1.07)'
                : 'rotate(-28deg) scale(1)',
              transition: 'transform 460ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Left Half (Clinical Turquoise) */}
            <path
              d="M 108 55.5 H 124 V 70.5 H 108 A 7.5 7.5 0 0 1 108 55.5 Z"
              fill="url(#mr-cap-teal)"
            />
            {/* Right Half (Clean Clinical White) */}
            <path
              d="M 124 55.5 H 140 A 7.5 7.5 0 0 1 140 70.5 H 124 V 55.5 Z"
              fill="url(#mr-cap-light)"
            />
            {/* Capsule Gloss & Seam */}
            <rect
              x="100.5"
              y="55.5"
              width="47"
              height="15"
              rx="7.5"
              fill="none"
              stroke="rgba(255, 255, 255, 0.65)"
              strokeWidth="1.2"
            />
            <line
              x1="124"
              y1="56"
              x2="124"
              y2="70"
              stroke="rgba(15, 23, 42, 0.3)"
              strokeWidth="1.2"
            />
            <line
              x1="108"
              y1="59.5"
              x2="136"
              y2="59.5"
              stroke="rgba(255, 255, 255, 0.55)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </g>
        </svg>

        {/* Sleek Lab Animation Status Pill */}
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full border border-rose-400/26 bg-[#061115]/88 px-3.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.45)]"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-rose-400"
            style={{
              boxShadow: isHovered
                ? '0 0 10px rgba(251, 113, 133, 0.95)'
                : '0 0 5px rgba(251, 113, 133, 0.55)',
            }}
          />
          <span className="font-mono text-[10.5px] font-semibold tracking-wide text-slate-200">
            AMR Lab Story
          </span>
          <span className="rounded border border-teal-300/32 bg-teal-400/12 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-teal-200">
            VIDEO
          </span>
        </div>
      </div>

      {/* Bottom Title & Single-Line Fluid Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="whitespace-nowrap text-[clamp(14.5px,4.2vw,22px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-rose-100">
          {project.title}
        </h2>
        <p className="whitespace-nowrap text-[clamp(9.4px,2.55vw,13.5px)] leading-relaxed text-slate-300/80">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
