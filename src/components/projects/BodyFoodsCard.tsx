import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface BodyFoodsCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Body-Supporting Foods ("غذاهای پشتیبان بدن") Featured Bento Card.
 * Minimalist Botanical Olive-Lime & Vitality Shield aesthetic, 100% isolated from
 * the site's Light/Dark & orange switcher. Pure inline SVG + GPU-composited transforms.
 */
export function BodyFoodsCard({ project, onOpen }: BodyFoodsCardProps) {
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
      data-testid="body-foods-bento-card"
      data-project-theme={project.theme?.id ?? 'botanical-olive-lime'}
      data-cursor-accent={project.theme?.primaryHex ?? '#A3E635'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-lime-300/20 bg-gradient-to-b from-[#11190B] via-[#0B1007] to-[#060904] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(6,12,4,0.28)] transition-all duration-300 hover:border-lime-400/45 hover:shadow-[0_20px_54px_rgba(6,12,4,0.42),0_0_38px_rgba(163,230,53,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400/75 cursor-pointer"
    >
      {/* Clean Subtle Botanical Dot Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45 transition-opacity duration-300 group-hover:opacity-75"
        style={{
          backgroundImage:
            'radial-gradient(rgba(163, 230, 53, 0.16) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
          maskImage:
            'radial-gradient(ellipse 80% 78% at 50% 45%, black 30%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 78% at 50% 45%, black 30%, transparent 100%)',
        }}
      />

      {/* Top-Edge Botanical Olive-Lime Rim */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
          isHovered ? 'animate-mitrax-aurora opacity-100' : 'opacity-82'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 3%, #4D7C0F 24%, #A3E635 52%, #D9F99D 78%, transparent 97%)',
        }}
      />

      {/* Soft Upper Botanical Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[86%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.92 : 0.56,
          background:
            'radial-gradient(ellipse at 50% 28%, rgba(163, 230, 53, 0.14) 0%, rgba(101, 163, 13, 0.06) 48%, transparent 74%)',
        }}
      />

      {/* Subtle VIDEO Tag Revealed Only on Hover / Touch-Hold */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{
          opacity: isHovered ? 0.9 : 0,
          y: isHovered ? 0 : 6,
        }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        dir="ltr"
        className="pointer-events-none absolute top-[23%] left-6 rounded border border-lime-400/35 bg-lime-500/12 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-lime-200"
      >
        VIDEO
      </motion.span>

      {/* Top Row: Category + Content Track Badge + Expand Arrow */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-lime-400/30 bg-lime-500/12 px-3 py-1 text-xs font-semibold text-lime-200 shadow-[0_0_16px_rgba(163,230,53,0.14)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-lime-300/25 bg-lime-400/10 px-2.5 py-1 text-[11px] font-medium text-lime-100 whitespace-nowrap">
              {project.badgeLabel}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-lime-400/45 group-hover:bg-lime-500/14 group-hover:text-lime-200 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Minimalist Vitality Shield & Botanical Leaf Reticle SVG */}
      <div className="relative z-10 my-3 flex flex-1 items-center justify-center">
        <svg
          viewBox="0 0 240 150"
          className="h-[132px] sm:h-[146px] w-full max-w-[240px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="bf-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#D9F99D" stopOpacity="0.52" />
              <stop offset="52%" stopColor="#A3E635" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#4D7C0F" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="bf-shield-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D9F99D" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#A3E635" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#65A30D" stopOpacity="0.65" />
            </linearGradient>
          </defs>

          {/* Soft Center Vitality Glow */}
          <circle
            cx="120"
            cy="75"
            r={isHovered ? '44' : '34'}
            fill="url(#bf-glow)"
            style={{
              opacity: isHovered ? 0.92 : 0.58,
              transition: 'opacity 420ms ease',
            }}
          />

          {/* Outer Botanical Petri Reticle (Smooth GPU Rotation on Hover / Touch-Hold) */}
          <g
            style={{
              transformOrigin: '120px 75px',
              transform: isHovered ? 'rotate(20deg) scale(1.05)' : 'rotate(0deg) scale(1)',
              transition: 'transform 560ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <circle
              cx="120"
              cy="75"
              r="46"
              fill="none"
              stroke={isHovered ? 'rgba(163, 230, 53, 0.58)' : 'rgba(163, 230, 53, 0.28)'}
              strokeWidth="1.25"
              strokeDasharray="4 6"
              className="transition-colors duration-300"
            />
            <circle cx="120" cy="29" r="2.6" fill="#D9F99D" />
            <circle cx="166" cy="75" r="2.4" fill="#A3E635" />
            <circle cx="120" cy="121" r="2.4" fill="#84CC16" />
            <circle cx="74" cy="75" r="2.4" fill="#A3E635" />
          </g>

          {/* Central Minimalist Nutrient Shield & Leaf Emblem */}
          <g
            style={{
              transformOrigin: '120px 75px',
              transform: isHovered ? 'translateY(-2px) scale(1.04)' : 'translateY(0) scale(1)',
              transition: 'transform 480ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <path
              d="M120 43 L144 52 V74 C144 90 133.5 101.5 120 107 C106.5 101.5 96 90 96 74 V52 Z"
              fill="rgba(163, 230, 53, 0.07)"
              stroke="url(#bf-shield-stroke)"
              strokeWidth="1.65"
              strokeLinejoin="round"
            />
            {/* Minimalist Organic Leaf Inside Shield */}
            <path
              d="M111 84 C111 69 120 60 131 59 C130 71 124 81 111 84 Z"
              fill="rgba(163, 230, 53, 0.22)"
              stroke="#D9F99D"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path
              d="M108 87 C114 81 120 75 127 66"
              fill="none"
              stroke="#ECFCCB"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </div>

      {/* Bottom Title & Single-Line Fluid Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="whitespace-nowrap text-[clamp(15px,4.2vw,22px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-lime-200">
          {project.title}
        </h2>
        <p className="whitespace-nowrap text-[clamp(10.5px,3vw,14px)] leading-relaxed text-lime-100/70">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
