import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface LiquidDensityCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Liquid Density ("بررسی و محاسبه چگالی مایعات") Featured Bento Card.
 * Deep Marine Sapphire, Crystal Hydro-Cyan & Golden Oil Amber aesthetic,
 * 100% isolated from the site's Light/Dark & orange switcher. Pure inline SVG + GPU transforms.
 */
export function LiquidDensityCard({ project, onOpen }: LiquidDensityCardProps) {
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
      data-testid="liquid-density-bento-card"
      data-project-theme={project.theme?.id ?? 'liquid-density-aqua-amber'}
      data-cursor-accent={project.theme?.primaryHex ?? '#FBBF24'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-sky-400/24 bg-gradient-to-b from-[#07182B] via-[#04101E] to-[#020812] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(2,8,18,0.42)] transition-all duration-300 hover:border-amber-300/52 hover:shadow-[0_20px_54px_rgba(2,8,18,0.56),0_0_40px_rgba(56,189,248,0.18),0_0_26px_rgba(251,191,36,0.15)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/75 cursor-pointer"
    >
      {/* Subtle Laboratory Volumetric Calibration Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-42 transition-opacity duration-300 group-hover:opacity-76"
        style={{
          backgroundImage:
            'linear-gradient(rgba(56, 189, 248, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(251, 191, 36, 0.06) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          maskImage:
            'radial-gradient(ellipse 80% 76% at 50% 48%, black 26%, transparent 96%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 76% at 50% 48%, black 26%, transparent 96%)',
        }}
      />

      {/* Top-Edge Two-Phase Signature Rim (Hydro-Cyan -> Sky -> Golden Oil Amber) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
          isHovered ? 'animate-mitrax-aurora opacity-100' : 'opacity-85'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 3%, #0EA5E9 24%, #38BDF8 44%, #FBBF24 74%, transparent 97%)',
        }}
      />

      {/* Soft Upper Two-Tone Fluid Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[88%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.96 : 0.62,
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(251, 191, 36, 0.14) 0%, rgba(56, 189, 248, 0.12) 48%, transparent 74%)',
        }}
      />

      {/* Symmetrical Physics Micro-Tags Revealed on Hover / Touch-Hold */}
      <div aria-hidden="true" className="pointer-events-none">
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.94 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] right-6 rounded border border-amber-300/42 bg-amber-400/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-amber-200"
        >
          ρ = m / V
        </motion.span>
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.9 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-6 rounded border border-sky-400/40 bg-sky-400/12 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-sky-200"
        >
          OIL · H₂O
        </motion.span>
      </div>

      {/* Top Row: Category + Physics Lab Badge + Expand Arrow */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-sky-400/35 bg-sky-500/14 px-3 py-1 text-xs font-semibold text-sky-100 shadow-[0_0_16px_rgba(56,189,248,0.18)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-amber-300/35 bg-amber-400/12 px-2.5 py-1 text-[11px] font-medium text-amber-200 whitespace-nowrap">
              {project.badgeLabel}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-amber-300/50 group-hover:bg-amber-400/14 group-hover:text-amber-100 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Graduated Beaker with Two-Phase Golden Oil Floating on Crystal Water SVG */}
      <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 264 126"
          className="h-[112px] sm:h-[124px] w-full max-w-[264px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="ld-halo" cx="50%" cy="52%" r="52%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.22" />
              <stop offset="52%" stopColor="#FBBF24" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#04101E" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ld-oil" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.92" />
              <stop offset="48%" stopColor="#FBBF24" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#D97706" stopOpacity="0.92" />
            </linearGradient>
            <linearGradient id="ld-water" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.86" />
              <stop offset="55%" stopColor="#0284C7" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#075985" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="ld-glass" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.32" />
              <stop offset="18%" stopColor="#FFFFFF" stopOpacity="0.08" />
              <stop offset="82%" stopColor="#FFFFFF" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0.22" />
            </linearGradient>
            <clipPath id="ld-beaker-inner">
              <path d="M 96 24 L 96 98 Q 96 108 106 108 L 158 108 Q 168 108 168 98 L 168 24 Z" />
            </clipPath>
          </defs>

          {/* Center Radial Glow */}
          <ellipse cx="132" cy="66" rx="92" ry="48" fill="url(#ld-halo)" />

          {/* Lab Bench Baseline */}
          <line
            x1="44"
            y1="112"
            x2="220"
            y2="112"
            stroke="rgba(56, 189, 248, 0.28)"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />

          {/* Beaker Contents (Clipped inside Glass Cylinder) */}
          <g clipPath="url(#ld-beaker-inner)">
            {/* Bottom Layer: Denser Water (H₂O) */}
            <rect x="94" y="68" width="76" height="42" fill="url(#ld-water)" />
            {/* Subtle Water Micro-Bubbles */}
            <circle cx="114" cy="92" r="2.1" fill="#BAE6FD" fillOpacity="0.55" />
            <circle cx="146" cy="84" r="1.7" fill="#E0F2FE" fillOpacity="0.5" />
            <circle cx="128" cy="99" r="1.4" fill="#7DD3FC" fillOpacity="0.45" />

            {/* Top Layer: Less Dense Golden Oil Floating Above Water */}
            <g
              style={{
                transformOrigin: '132px 54px',
                transform: isHovered ? 'translateY(-2px)' : 'translateY(0px)',
                transition: 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <rect x="94" y="42" width="76" height="26" fill="url(#ld-oil)" />
              {/* Top Oil Meniscus Highlight */}
              <ellipse
                cx="132"
                cy="42"
                rx="36"
                ry="3.2"
                fill="#FEF3C7"
                fillOpacity="0.65"
              />
              {/* Oil Specular Droplet Highlights */}
              <circle cx="121" cy="54" r="2.2" fill="#FEF3C7" fillOpacity="0.6" />
              <circle cx="148" cy="57" r="1.6" fill="#FDE68A" fillOpacity="0.5" />
            </g>

            {/* Crisp Oil-Water Phase Separation Meniscus Line */}
            <line
              x1="96"
              y1="68"
              x2="168"
              y2="68"
              stroke="#FEF08A"
              strokeWidth="1.6"
              strokeOpacity="0.88"
            />
          </g>

          {/* Glass Beaker Reflection Overlay */}
          <path
            d="M 96 22 L 96 98 Q 96 108 106 108 L 158 108 Q 168 108 168 98 L 168 22"
            fill="url(#ld-glass)"
            stroke="rgba(186, 230, 253, 0.68)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Top Rim Pouring Lip */}
          <path
            d="M 90 19 Q 96 19 96 24 M 168 24 Q 168 19 173 19"
            fill="none"
            stroke="rgba(224, 242, 254, 0.78)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <line
            x1="96"
            y1="22"
            x2="168"
            y2="22"
            stroke="rgba(186, 230, 253, 0.36)"
            strokeWidth="1.1"
          />

          {/* Graduated Volumetric Scale Marks on Beaker */}
          <g stroke="rgba(224, 242, 254, 0.6)" strokeWidth="1.2" strokeLinecap="round">
            <line x1="154" y1="36" x2="164" y2="36" />
            <line x1="158" y1="48" x2="164" y2="48" />
            <line x1="154" y1="60" x2="164" y2="60" />
            <line x1="158" y1="72" x2="164" y2="72" />
            <line x1="154" y1="84" x2="164" y2="84" />
            <line x1="158" y1="96" x2="164" y2="96" />
          </g>

          {/* Left Callout Pointer -> Oil Layer (Lower Density) */}
          <g
            style={{
              transformOrigin: '60px 54px',
              transform: isHovered ? 'translateX(-3px)' : 'translateX(0px)',
              transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <line
              x1="66"
              y1="54"
              x2="92"
              y2="54"
              stroke="#FBBF24"
              strokeWidth="1.3"
              strokeDasharray="2 2"
            />
            <circle cx="92" cy="54" r="2.4" fill="#FBBF24" />
            <rect
              x="22"
              y="43"
              width="44"
              height="22"
              rx="6"
              fill="#1E1605"
              stroke="rgba(251, 191, 36, 0.55)"
              strokeWidth="1.1"
            />
            <text
              x="44"
              y="57.5"
              textAnchor="middle"
              fill="#FDE68A"
              fontSize="9.5"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
              fontWeight="700"
            >
              ρ₁ OIL
            </text>
          </g>

          {/* Right Callout Pointer -> Water Layer (Higher Density) */}
          <g
            style={{
              transformOrigin: '204px 86px',
              transform: isHovered ? 'translateX(3px)' : 'translateX(0px)',
              transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <line
              x1="172"
              y1="86"
              x2="198"
              y2="86"
              stroke="#38BDF8"
              strokeWidth="1.3"
              strokeDasharray="2 2"
            />
            <circle cx="172" cy="86" r="2.4" fill="#38BDF8" />
            <rect
              x="198"
              y="75"
              width="46"
              height="22"
              rx="6"
              fill="#061A2E"
              stroke="rgba(56, 189, 248, 0.55)"
              strokeWidth="1.1"
            />
            <text
              x="221"
              y="89.5"
              textAnchor="middle"
              fill="#BAE6FD"
              fontSize="9.5"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
              fontWeight="700"
            >
              ρ₂ H₂O
            </text>
          </g>

          {/* Subtle Upward Buoyancy Arrow inside Oil Layer */}
          <path
            d="M 132 61 L 132 49 M 128.5 52.5 L 132 49 L 135.5 52.5"
            fill="none"
            stroke="#FFFBEB"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity={isHovered ? 0.95 : 0.6}
          />
        </svg>

        {/* Sleek Physics Formula Pill (No Media Badge since text/science-only) */}
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full border border-sky-400/28 bg-[#041222]/90 px-3.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.45)]"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-amber-300"
            style={{
              boxShadow: isHovered
                ? '0 0 10px rgba(251, 191, 36, 0.95)'
                : '0 0 5px rgba(251, 191, 36, 0.55)',
            }}
          />
          <span className="font-mono text-[10.5px] font-semibold tracking-wide text-slate-200">
            ρ = m / V · ρ(oil) &lt; ρ(H₂O)
          </span>
          <span className="rounded border border-sky-400/35 bg-sky-500/14 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-sky-200">
            PHYSICS
          </span>
        </div>
      </div>

      {/* Bottom Title & Single-Line Fluid Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="whitespace-nowrap text-[clamp(14px,4vw,21px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-amber-100">
          {project.title}
        </h2>
        <p className="whitespace-nowrap text-[clamp(9.6px,2.65vw,13.5px)] leading-relaxed text-slate-300/82">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
