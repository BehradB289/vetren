import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface SecretOfMotionCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Secret of Motion & Rest ("راز حرکت و سکون") Featured Bento Card.
 * Kinetic Physics-Notebook Graphite & Golden-Amber/Sky aesthetic, 100% isolated from the
 * site's Light/Dark & orange switcher. Pure inline SVG + GPU-composited transforms.
 */
export function SecretOfMotionCard({
  project,
  onOpen,
}: SecretOfMotionCardProps) {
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
      data-testid="secret-of-motion-bento-card"
      data-project-theme={project.theme?.id ?? 'inertia-kinetic-amber'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-amber-300/20 bg-gradient-to-b from-[#0E1622] via-[#090F18] to-[#05080D] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(4,9,18,0.34)] transition-all duration-300 hover:border-amber-300/52 hover:shadow-[0_20px_54px_rgba(4,9,18,0.48),0_0_40px_rgba(251,191,36,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/75 cursor-pointer"
    >
      {/* Physics Notebook Graph-Paper Coordinate Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45 transition-opacity duration-300 group-hover:opacity-80"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148, 163, 184, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.1) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          maskImage:
            'radial-gradient(ellipse 84% 80% at 50% 48%, black 32%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 84% 80% at 50% 48%, black 32%, transparent 100%)',
        }}
      />

      {/* Top-Edge Kinetic Spectrum Rim (Sky-Slate -> Golden Coin Amber -> Warm Gold) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
          isHovered ? 'animate-mitrax-aurora opacity-100' : 'opacity-84'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 3%, #38BDF8 24%, #FBBF24 52%, #F59E0B 78%, transparent 97%)',
        }}
      />

      {/* Soft Upper Equilibrium Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[88%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.95 : 0.6,
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(251, 191, 36, 0.14) 0%, rgba(56, 189, 248, 0.1) 50%, transparent 74%)',
        }}
      />

      {/* Symmetrical Physics HUD Formula Tags Revealed on Hover / Touch-Hold */}
      <div aria-hidden="true" className="pointer-events-none">
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.92 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] right-6 rounded border border-amber-300/40 bg-amber-400/12 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-amber-200"
        >
          ΣF = 0
        </motion.span>
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.88 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-6 rounded border border-sky-300/35 bg-sky-400/12 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-sky-200"
        >
          v = const
        </motion.span>
      </div>

      {/* Top Row: Category + Physics Badge + Expand Arrow */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-amber-300/35 bg-amber-400/14 px-3 py-1 text-xs font-semibold text-amber-100 shadow-[0_0_16px_rgba(251,191,36,0.16)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-sky-300/30 bg-sky-400/12 px-2.5 py-1 text-[11px] font-medium text-sky-200 whitespace-nowrap">
              {project.badgeLabel}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-amber-300/50 group-hover:bg-amber-400/16 group-hover:text-amber-100 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Interactive Inertia Physics Diagram (Coin-Card & Kinetic Rail) */}
      <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 248 124"
          className="h-[112px] sm:h-[124px] w-full max-w-[248px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="som-coin" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="52%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
            <linearGradient id="som-sphere" x1="25%" y1="15%" x2="85%" y2="90%">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="48%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0369A1" />
            </linearGradient>
            <linearGradient id="som-track" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.18" />
              <stop offset="50%" stopColor="#FBBF24" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.18" />
            </linearGradient>
            <radialGradient id="som-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.34" />
              <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle Central Halo */}
          <ellipse
            cx="124"
            cy="64"
            rx="84"
            ry="38"
            fill="url(#som-glow)"
            style={{
              opacity: isHovered ? 0.96 : 0.55,
              transition: 'opacity 360ms ease',
            }}
          />

          {/* Baseline Physics Track */}
          <line
            x1="22"
            y1="98"
            x2="226"
            y2="98"
            stroke="url(#som-track)"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* LEFT EXPERIMENT: Coin-on-Card-over-Glass Inertia Demo */}
          <g>
            {/* Minimalist Glass Cup Outline */}
            <path
              d="M 48 64 L 53 96 C 53.5 97.5 55 98 57 98 L 83 98 C 85 98 86.5 97.5 87 96 L 92 64"
              fill="rgba(56, 189, 248, 0.06)"
              stroke="rgba(186, 230, 253, 0.52)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <ellipse
              cx="70"
              cy="64"
              rx="22"
              ry="4.2"
              fill="rgba(14, 22, 34, 0.72)"
              stroke="rgba(186, 230, 253, 0.45)"
              strokeWidth="1.3"
            />

            {/* Sliding Card (Flicks rapidly sideways on hover while coin stays in place!) */}
            <g
              style={{
                transform: isHovered ? 'translateX(-28px)' : 'translateX(0px)',
                opacity: isHovered ? 0.45 : 0.95,
                transition:
                  'transform 420ms cubic-bezier(0.22, 1, 0.36, 1), opacity 350ms ease',
              }}
            >
              <rect
                x="41"
                y="57"
                width="58"
                height="5"
                rx="2.2"
                fill="#1E293B"
                stroke="#7DD3FC"
                strokeWidth="1.2"
              />
            </g>

            {/* Golden Coin (Remains horizontally stationary due to inertia, drops smoothly into glass on hover) */}
            <g
              style={{
                transform: isHovered ? 'translateY(22px)' : 'translateY(0px)',
                transition:
                  'transform 460ms cubic-bezier(0.34, 1.4, 0.64, 1) 70ms',
              }}
            >
              <ellipse
                cx="70"
                cy="51"
                rx="13.5"
                ry="4.8"
                fill="url(#som-coin)"
                stroke="#FEF3C7"
                strokeWidth="1.1"
              />
              <ellipse
                cx="70"
                cy="49.5"
                rx="10"
                ry="2.6"
                fill="none"
                stroke="rgba(146, 64, 14, 0.48)"
                strokeWidth="1"
              />
            </g>

            {/* Downward Gravity Dashed Guide on Hover */}
            <line
              x1="70"
              y1="56"
              x2="70"
              y2="78"
              stroke="rgba(251, 191, 36, 0.55)"
              strokeWidth="1.2"
              strokeDasharray="2.5 3"
              style={{
                opacity: isHovered ? 0.9 : 0,
                transition: 'opacity 300ms ease',
              }}
            />
          </g>

          {/* CENTER SEPARATOR: Subtle Vertical Equilibrium Axis */}
          <line
            x1="124"
            y1="26"
            x2="124"
            y2="92"
            stroke="rgba(148, 163, 184, 0.18)"
            strokeWidth="1"
            strokeDasharray="3 4"
          />

          {/* RIGHT EXPERIMENT: Constant-Motion Kinetic Sphere & Velocity Vectors */}
          <g>
            {/* Velocity Motion Streaks Behind Rolling Sphere */}
            <g
              style={{
                opacity: isHovered ? 0.92 : 0.35,
                transform: isHovered ? 'translateX(8px)' : 'translateX(0px)',
                transition:
                  'transform 480ms cubic-bezier(0.16, 1, 0.3, 1), opacity 320ms ease',
              }}
            >
              <line
                x1="142"
                y1="68"
                x2="162"
                y2="68"
                stroke="#38BDF8"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <line
                x1="136"
                y1="77"
                x2="158"
                y2="77"
                stroke="#FBBF24"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <line
                x1="146"
                y1="86"
                x2="163"
                y2="86"
                stroke="#7DD3FC"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeOpacity="0.7"
              />
            </g>

            {/* Rolling Physics Sphere (Glides smoothly along rail on hover) */}
            <g
              style={{
                transform: isHovered ? 'translateX(14px)' : 'translateX(0px)',
                transition: 'transform 520ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <circle
                cx="184"
                cy="77"
                r="19.5"
                fill="url(#som-sphere)"
                stroke="rgba(224, 242, 254, 0.72)"
                strokeWidth="1.4"
              />
              {/* Subtle Meridian Arc */}
              <path
                d="M 181 58.2 C 171 66 171 88 181 95.8"
                fill="none"
                stroke="rgba(255, 255, 255, 0.45)"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
              {/* Specular Highlight */}
              <circle
                cx="177.5"
                cy="69"
                r="3.2"
                fill="#FFFFFF"
                fillOpacity="0.65"
              />
              {/* Forward Velocity Arrow */}
              <path
                d="M 208 77 L 222 77 M 217.5 73 L 222 77 L 217.5 81"
                fill="none"
                stroke="#FBBF24"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  opacity: isHovered ? 1 : 0.55,
                  transition: 'opacity 300ms ease',
                }}
              />
            </g>
          </g>
        </svg>

        {/* Subtle Physics Status Pill */}
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full border border-amber-300/24 bg-[#070C14]/86 px-3.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.45)]"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-amber-400"
            style={{
              boxShadow: isHovered
                ? '0 0 10px rgba(251, 191, 36, 0.95)'
                : '0 0 5px rgba(251, 191, 36, 0.55)',
            }}
          />
          <span className="font-mono text-[10.5px] font-semibold tracking-wide text-slate-200">
            Newton&apos;s 1st Law
          </span>
          <span className="rounded border border-sky-300/30 bg-sky-400/12 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-sky-200">
            INERTIA
          </span>
        </div>
      </div>

      {/* Bottom Title & Single-Line Fluid Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="whitespace-nowrap text-[clamp(15px,4.4vw,23px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-amber-100">
          {project.title}
        </h2>
        <p className="whitespace-nowrap text-[clamp(10.5px,3vw,14px)] leading-relaxed text-slate-300/80">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
