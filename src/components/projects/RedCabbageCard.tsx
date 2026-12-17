import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface RedCabbageCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Red Cabbage Indicator ("کلم قرمزی، نگهبان رنگی") Featured Bento Card.
 * Minimalist Anthocyanin Plum & pH-Spectrum aesthetic, 100% isolated from the site's
 * Light/Dark & orange switcher. Pure SVG + GPU-composited transforms.
 */
export function RedCabbageCard({ project, onOpen }: RedCabbageCardProps) {
  const [pointerHovered, setPointerHovered] = useState(false);
  const { isTouchHolding, consumeLongPress, touchHandlers } = useTouchHoldPreview();
  const isHovered = pointerHovered || isTouchHolding;

  const handleClick = () => {
    if (consumeLongPress()) return;
    onOpen(project);
  };

  return (
    <motion.button
      type="button"
      data-testid="red-cabbage-bento-card"
      data-project-theme={project.theme?.id ?? 'anthocyanin-magenta'}
      data-cursor-accent={project.theme?.primaryHex ?? '#F472B6'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-fuchsia-400/20 bg-gradient-to-b from-[#1D0B22] via-[#110715] to-[#08040B] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(18,4,22,0.28)] transition-all duration-300 hover:border-pink-400/50 hover:shadow-[0_20px_54px_rgba(18,4,22,0.42),0_0_38px_rgba(217,70,239,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400/75 cursor-pointer"
    >
      {/* Clean Subtle Anthocyanin Dot Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45 transition-opacity duration-300 group-hover:opacity-75"
        style={{
          backgroundImage:
            'radial-gradient(rgba(244, 114, 182, 0.16) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
          maskImage:
            'radial-gradient(ellipse 80% 78% at 50% 45%, black 30%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 78% at 50% 45%, black 30%, transparent 100%)',
        }}
      />

      {/* Top-Edge pH Spectrum Rim (Acid Rose -> Anthocyanin Magenta -> Alkaline Teal) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
          isHovered ? 'animate-mitrax-aurora opacity-100' : 'opacity-82'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 3%, #F43F5E 22%, #D946EF 50%, #14B8A6 78%, transparent 97%)',
        }}
      />

      {/* Soft Upper Anthocyanin Magenta Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[86%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.94 : 0.6,
          background:
            'radial-gradient(ellipse at 50% 28%, rgba(217, 70, 239, 0.18) 0%, rgba(244, 63, 94, 0.09) 48%, transparent 74%)',
        }}
      />

      {/* Subtle pH Tag Revealed Only on Hover / Touch-Hold */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{
          opacity: isHovered ? 0.9 : 0,
          y: isHovered ? 0 : 6,
        }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        dir="ltr"
        className="pointer-events-none absolute top-[23%] left-6 rounded border border-pink-400/40 bg-pink-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-pink-200"
      >
        pH
      </motion.span>

      {/* Top Row: Category + Bio Badge + Expand Arrow */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-fuchsia-400/35 bg-fuchsia-500/15 px-3 py-1 text-xs font-semibold text-fuchsia-200 shadow-[0_0_16px_rgba(217,70,239,0.18)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-pink-400/30 bg-pink-500/12 px-2.5 py-1 text-[11px] font-medium text-pink-200 whitespace-nowrap">
              {project.badgeLabel}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-pink-400/50 group-hover:bg-pink-500/16 group-hover:text-pink-100 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Minimalist 3-Tube Anthocyanin pH Color Shift SVG */}
      <div className="relative z-10 my-3 flex flex-1 items-center justify-center">
        <svg
          viewBox="0 0 240 150"
          className="h-[132px] sm:h-[146px] w-full max-w-[240px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="rc-acid" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FB7185" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#E11D48" stopOpacity="0.9" />
            </linearGradient>
            <linearGradient id="rc-neutral" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#E879F9" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#9333EA" stopOpacity="0.92" />
            </linearGradient>
            <linearGradient id="rc-base" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#0D9488" stopOpacity="0.9" />
            </linearGradient>
          </defs>

          {/* Soft Base Shadow Line */}
          <ellipse
            cx="120"
            cy="132"
            rx="68"
            ry="6.5"
            fill="rgba(217, 70, 239, 0.16)"
          />

          {/* Floating Anthocyanin Droplet Above Center Tube (Descends smoothly on hover) */}
          <g
            style={{
              transform: isHovered ? 'translateY(14px)' : 'translateY(0px)',
              transition: 'transform 480ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <path
              d="M 120 14 C 120 14 127 24 127 29 A 7 7 0 0 1 113 29 C 113 24 120 14 120 14 Z"
              fill="#F472B6"
              fillOpacity={isHovered ? '0.96' : '0.82'}
            />
            <circle cx="118" cy="27.5" r="1.8" fill="#FDF2F8" fillOpacity="0.8" />
          </g>

          {/* Tube 1 (Left): Acidic — Rose Pink / Red */}
          <g
            style={{
              transform: isHovered ? 'translateY(-4px)' : 'translateY(0px)',
              transition: 'transform 460ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <rect
              x="60"
              y="82"
              width="22"
              height="44"
              rx="11"
              fill="url(#rc-acid)"
            />
            <rect
              x="58"
              y="48"
              width="26"
              height="80"
              rx="13"
              fill="none"
              stroke={isHovered ? 'rgba(251, 113, 133, 0.78)' : 'rgba(244, 204, 235, 0.42)'}
              strokeWidth="1.6"
              className="transition-colors duration-300"
            />
            <line
              x1="54"
              y1="48"
              x2="88"
              y2="48"
              stroke="rgba(244, 204, 235, 0.55)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>

          {/* Tube 2 (Center): Neutral Red Cabbage Extract — Anthocyanin Purple */}
          <g>
            <rect
              x="109"
              y="72"
              width="22"
              height="54"
              rx="11"
              fill="url(#rc-neutral)"
            />
            <rect
              x="107"
              y="42"
              width="26"
              height="86"
              rx="13"
              fill="none"
              stroke={isHovered ? 'rgba(232, 121, 249, 0.85)' : 'rgba(244, 204, 235, 0.5)'}
              strokeWidth="1.7"
              className="transition-colors duration-300"
            />
            <line
              x1="103"
              y1="42"
              x2="137"
              y2="42"
              stroke="rgba(244, 204, 235, 0.62)"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
          </g>

          {/* Tube 3 (Right): Alkaline / Base — Teal Blue-Green */}
          <g
            style={{
              transform: isHovered ? 'translateY(-4px)' : 'translateY(0px)',
              transition: 'transform 460ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <rect
              x="158"
              y="82"
              width="22"
              height="44"
              rx="11"
              fill="url(#rc-base)"
            />
            <rect
              x="156"
              y="48"
              width="26"
              height="80"
              rx="13"
              fill="none"
              stroke={isHovered ? 'rgba(45, 212, 191, 0.78)' : 'rgba(244, 204, 235, 0.42)'}
              strokeWidth="1.6"
              className="transition-colors duration-300"
            />
            <line
              x1="152"
              y1="48"
              x2="186"
              y2="48"
              stroke="rgba(244, 204, 235, 0.55)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </div>

      {/* Bottom Title & Single-Line Fluid Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="whitespace-nowrap text-[clamp(15px,4.4vw,23px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-pink-100">
          {project.title}
        </h2>
        <p className="whitespace-nowrap text-[clamp(10.5px,3vw,14px)] leading-relaxed text-fuchsia-100/72">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
