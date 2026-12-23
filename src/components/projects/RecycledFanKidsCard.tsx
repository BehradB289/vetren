import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface RecycledFanKidsCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Recycled Bottle & Craft-Stick Fan ("دست‌ساخته علمی — پنکه بازیافتی") Kindergarten Bento Card.
 * Deep Breeze-Navy, Cool Sky-Cyan & Warm Wood-Amber aesthetic,
 * 100% isolated from the site's Light/Dark & orange switcher.
 */
export function RecycledFanKidsCard({
  project,
  onOpen,
}: RecycledFanKidsCardProps) {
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
      data-testid="recycled-fan-kids-bento-card"
      data-project-theme={project.theme?.id ?? 'fan-breeze-cyan'}
      data-cursor-accent={project.theme?.primaryHex ?? '#22D3EE'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-cyan-400/24 bg-gradient-to-b from-[#061218] via-[#050C11] to-[#03070A] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(2,9,14,0.58)] transition-all duration-300 hover:border-cyan-400/54 hover:shadow-[0_20px_54px_rgba(2,9,14,0.7),0_0_40px_rgba(34,211,238,0.18),0_0_26px_rgba(253,186,116,0.13)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/75 cursor-pointer"
    >
      {/* Subtle Airflow Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-38 transition-opacity duration-300 group-hover:opacity-72"
        style={{
          backgroundImage:
            'radial-gradient(rgba(34, 211, 238, 0.14) 1px, transparent 1px), radial-gradient(rgba(253, 186, 116, 0.1) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          backgroundPosition: '0 0, 12px 12px',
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
            'linear-gradient(90deg, transparent 3%, #22D3EE 28%, #FDBA74 58%, #38BDF8 84%, transparent 97%)',
        }}
      />

      {/* Soft Upper Breeze Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[88%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.94 : 0.6,
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(34, 211, 238, 0.17) 0%, rgba(253, 186, 116, 0.09) 52%, transparent 74%)',
        }}
      />

      {/* Hover Micro-Tags */}
      <div aria-hidden="true" className="pointer-events-none">
        <motion.span
          initial={false}
          animate={{ opacity: isHovered ? 0.94 : 0, y: isHovered ? 0 : 6 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] right-6 rounded border border-cyan-400/42 bg-cyan-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-cyan-200"
        >
          AIRFLOW
        </motion.span>
        <motion.span
          initial={false}
          animate={{ opacity: isHovered ? 0.92 : 0, y: isHovered ? 0 : 6 }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-6 rounded border border-orange-300/42 bg-orange-400/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-orange-200"
        >
          CRAFT FAN
        </motion.span>
      </div>

      {/* Top Row */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-cyan-400/38 bg-cyan-500/16 px-3 py-1 text-xs font-semibold text-cyan-100 shadow-[0_0_16px_rgba(34,211,238,0.2)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-orange-300/34 bg-orange-400/12 px-2.5 py-1 text-[11px] font-medium text-orange-200 whitespace-nowrap">
              {project.badgeLabel}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-cyan-400/52 group-hover:bg-cyan-500/16 group-hover:text-cyan-100 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Recycled Bottle & Craft-Stick Fan with Spinning Blades + Airflow SVG */}
      <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 264 126"
          className="h-[112px] sm:h-[124px] w-full max-w-[264px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="fn-halo" cx="50%" cy="52%" r="52%">
              <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.24" />
              <stop offset="56%" stopColor="#FDBA74" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#050C11" stopOpacity="0" />
            </radialGradient>
          </defs>

          <ellipse cx="132" cy="62" rx="94" ry="46" fill="url(#fn-halo)" />

          {/* Wooden Craft-Stick Stand (چوب آبسلانگ) */}
          <rect x="127" y="64" width="10" height="36" rx="4" fill="#2A1D12" stroke="#FDBA74" strokeWidth="1.6" />
          <rect x="106" y="96" width="52" height="9" rx="4.5" fill="#2A1D12" stroke="#FDBA74" strokeWidth="1.6" />

          {/* Protective Fan Ring */}
          <circle cx="132" cy="54" r="34" fill="#06141C" stroke="rgba(34, 211, 238, 0.45)" strokeWidth="1.6" />

          {/* 4 Recycled Bottle Fan Blades */}
          <g
            style={{
              transformOrigin: '132px 54px',
              transform: isHovered ? 'rotate(45deg)' : 'rotate(0deg)',
              transition: 'transform 560ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <ellipse cx="132" cy="36" rx="7" ry="14" fill="rgba(34, 211, 238, 0.28)" stroke="#22D3EE" strokeWidth="1.6" />
            <ellipse cx="132" cy="72" rx="7" ry="14" fill="rgba(34, 211, 238, 0.28)" stroke="#22D3EE" strokeWidth="1.6" />
            <ellipse cx="114" cy="54" rx="14" ry="7" fill="rgba(56, 189, 248, 0.25)" stroke="#38BDF8" strokeWidth="1.6" />
            <ellipse cx="150" cy="54" rx="14" ry="7" fill="rgba(56, 189, 248, 0.25)" stroke="#38BDF8" strokeWidth="1.6" />
            <circle cx="132" cy="54" r="6" fill="#0A1E28" stroke="#FDBA74" strokeWidth="2" />
          </g>

          {/* Cool Breeze Streamlines */}
          <g
            fill="none"
            stroke="#67E8F9"
            strokeLinecap="round"
            style={{
              opacity: isHovered ? 0.95 : 0.62,
              transformOrigin: '196px 54px',
              transform: isHovered ? 'translateX(4px)' : 'translateX(0)',
              transition: 'all 400ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <path d="M 176 42 Q 194 38 212 42" strokeWidth="1.7" />
            <path d="M 178 54 Q 200 50 220 54" strokeWidth="1.9" />
            <path d="M 176 66 Q 194 70 210 66" strokeWidth="1.6" strokeOpacity="0.7" />
          </g>
        </svg>

        {/* Sleek Status Pill */}
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full border border-cyan-400/28 bg-[#06131A]/92 px-3.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.5)]"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-cyan-400"
            style={{
              boxShadow: isHovered
                ? '0 0 10px rgba(34, 211, 238, 0.95)'
                : '0 0 5px rgba(34, 211, 238, 0.55)',
            }}
          />
          <span className="font-mono text-[10.5px] font-semibold tracking-wide text-slate-200">
            Bottle · Craft Sticks · Wind
          </span>
          <span className="rounded border border-orange-300/38 bg-orange-400/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-orange-200">
            VIDEO
          </span>
        </div>
      </div>

      {/* Bottom Title & Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="text-[clamp(15px,4vw,20.5px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-cyan-100">
          {project.title}
        </h2>
        <p className="text-[clamp(11px,2.9vw,13.5px)] leading-relaxed text-slate-300/82">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
