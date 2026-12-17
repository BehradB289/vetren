import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface YeastBubbleCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Yeast Bubble ("مخمر کوچک، حباب بزرگ") Featured Bento Card.
 * Minimalist, uncluttered deep bio-emerald laboratory aesthetic, 100% isolated from
 * the site's Light/Dark & orange switcher. Pure SVG + GPU-composited transforms.
 */
export function YeastBubbleCard({ project, onOpen }: YeastBubbleCardProps) {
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
      data-testid="yeast-bubble-bento-card"
      data-project-theme={project.theme?.id ?? 'yeast-bio-emerald'}
      data-cursor-accent={project.theme?.primaryHex ?? '#34D399'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-emerald-400/20 bg-gradient-to-b from-[#0C2019] via-[#071510] to-[#040B08] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(3,18,12,0.26)] transition-all duration-300 hover:border-emerald-400/50 hover:shadow-[0_20px_54px_rgba(3,18,12,0.38),0_0_36px_rgba(16,185,129,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/75 cursor-pointer"
    >
      {/* Clean Subtle Emerald Dot Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45 transition-opacity duration-300 group-hover:opacity-75"
        style={{
          backgroundImage:
            'radial-gradient(rgba(52, 211, 153, 0.16) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
          maskImage:
            'radial-gradient(ellipse 80% 78% at 50% 45%, black 30%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 78% at 50% 45%, black 30%, transparent 100%)',
        }}
      />

      {/* Top-Edge Bio-Emerald Rim Sheen */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
          isHovered ? 'animate-mitrax-aurora opacity-100' : 'opacity-80'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 3%, #059669 24%, #10B981 50%, #34D399 76%, transparent 97%)',
        }}
      />

      {/* Soft Upper Bio-Emerald Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[86%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.92 : 0.58,
          background:
            'radial-gradient(ellipse at 50% 28%, rgba(52, 211, 153, 0.18) 0%, rgba(16, 185, 129, 0.08) 48%, transparent 74%)',
        }}
      />

      {/* Subtle CO₂ Tag Revealed Only on Hover / Touch-Hold */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{
          opacity: isHovered ? 0.9 : 0,
          y: isHovered ? 0 : 6,
        }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        dir="ltr"
        className="pointer-events-none absolute top-[23%] left-6 rounded border border-emerald-400/40 bg-emerald-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-emerald-200"
      >
        CO₂
      </motion.span>

      {/* Top Row: Category + Bio Badge + Expand Arrow */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-200 shadow-[0_0_16px_rgba(16,185,129,0.18)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-teal-400/30 bg-teal-500/12 px-2.5 py-1 text-[11px] font-medium text-teal-200 whitespace-nowrap">
              {project.badgeLabel}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-emerald-400/50 group-hover:bg-emerald-500/16 group-hover:text-emerald-100 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Minimalist Laboratory Flask & Rising Fermentation Bubbles */}
      <div className="relative z-10 my-3 flex flex-1 items-center justify-center">
        <svg
          viewBox="0 0 220 150"
          className="h-[132px] sm:h-[146px] w-full max-w-[220px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="yb-liquid" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#34D399" stopOpacity="0.62" />
              <stop offset="100%" stopColor="#047857" stopOpacity="0.88" />
            </linearGradient>
            <radialGradient id="yb-bubble" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#ECFDF5" stopOpacity="0.92" />
              <stop offset="55%" stopColor="#34D399" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#059669" stopOpacity="0.14" />
            </radialGradient>
          </defs>

          {/* Soft Ground Halo */}
          <ellipse
            cx="110"
            cy="132"
            rx="50"
            ry="7"
            fill="rgba(16, 185, 129, 0.16)"
          />

          {/* Rising CO₂ Bubbles Above Flask Neck */}
          <g
            style={{
              transform: isHovered ? 'translateY(-11px) scale(1.06)' : 'translateY(0px) scale(1)',
              transformOrigin: '110px 44px',
              transition: 'transform 520ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <circle
              cx="110"
              cy="28"
              r="11"
              fill="url(#yb-bubble)"
              stroke="rgba(167, 243, 208, 0.6)"
              strokeWidth="1"
            />
            <circle
              cx="94"
              cy="44"
              r="6.2"
              fill="url(#yb-bubble)"
              stroke="rgba(167, 243, 208, 0.52)"
              strokeWidth="0.9"
            />
            <circle
              cx="126"
              cy="40"
              r="4.5"
              fill="url(#yb-bubble)"
              stroke="rgba(167, 243, 208, 0.5)"
              strokeWidth="0.8"
            />
          </g>

          {/* Flask Liquid Fill */}
          <path
            d="M 76 104 Q 95 98 110 103 T 144 104 L 152 122 A 10 10 0 0 1 143 132 L 77 132 A 10 10 0 0 1 68 122 Z"
            fill="url(#yb-liquid)"
          />

          {/* Subtle Golden Yeast Foam Rim */}
          <path
            d="M 77 104 Q 94 96 110 102 T 143 104"
            fill="none"
            stroke="#FDE68A"
            strokeOpacity="0.62"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Bubbles Inside Liquid */}
          <g
            style={{
              transform: isHovered ? 'translateY(-7px)' : 'translateY(0px)',
              transition: 'transform 460ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <circle cx="96" cy="118" r="3.4" fill="#D1FAE5" fillOpacity="0.72" />
            <circle cx="116" cy="114" r="4.2" fill="#A7F3D0" fillOpacity="0.7" />
            <circle cx="128" cy="122" r="2.6" fill="#FDE68A" fillOpacity="0.7" />
            <circle cx="106" cy="86" r="3.2" fill="url(#yb-bubble)" />
            <circle cx="116" cy="72" r="4.4" fill="url(#yb-bubble)" />
          </g>

          {/* Clean Glass Erlenmeyer Flask Outline */}
          <path
            d="M 98 54 L 98 76 L 67 121 A 11 11 0 0 0 76 134 L 144 134 A 11 11 0 0 0 153 121 L 122 76 L 122 54"
            fill="none"
            stroke={isHovered ? 'rgba(167, 243, 208, 0.78)' : 'rgba(167, 243, 208, 0.48)'}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-colors duration-300"
          />

          {/* Flask Top Lip */}
          <line
            x1="93"
            y1="54"
            x2="127"
            y2="54"
            stroke={isHovered ? 'rgba(167, 243, 208, 0.85)' : 'rgba(167, 243, 208, 0.55)'}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Bottom Title & Single-Line Fluid Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="whitespace-nowrap text-[clamp(15px,4.4vw,23px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-emerald-100">
          {project.title}
        </h2>
        <p className="whitespace-nowrap text-[clamp(10.5px,3vw,14px)] leading-relaxed text-emerald-100/70">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
