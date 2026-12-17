import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface OcuPilotCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * OcuPilot Pro v5.0 Flagship Featured Bento Card.
 * Self-themed Holographic Optical-Mint & Biometric Eye-Tracking HUD aesthetic,
 * 100% isolated from the main site's Light/Dark & seasonal orange switcher.
 * Pure inline SVG + GPU-composited transforms for silky 60fps interaction.
 */
export function OcuPilotCard({ project, onOpen }: OcuPilotCardProps) {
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
      data-testid="ocupilot-bento-card"
      data-project-theme={project.theme?.id ?? 'ocupilot-optic-mint'}
      data-cursor-accent={project.theme?.primaryHex ?? '#2EE6C5'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-teal-400/20 bg-gradient-to-b from-[#071619] via-[#050D10] to-[#030709] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(2,12,14,0.28)] transition-all duration-300 hover:border-[#2EE6C5]/50 hover:shadow-[0_20px_54px_rgba(2,12,14,0.42),0_0_40px_rgba(46,230,197,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EE6C5]/75 cursor-pointer"
    >
      {/* Optical Calibration Dot-Matrix Surface Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-55 transition-opacity duration-300 group-hover:opacity-85"
        style={{
          backgroundImage:
            'radial-gradient(rgba(46, 230, 197, 0.16) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
          maskImage:
            'radial-gradient(ellipse 85% 80% at 50% 45%, black 32%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 80% at 50% 45%, black 32%, transparent 100%)',
        }}
      />

      {/* Top-Edge Holographic Optic-Mint Aurora Rim */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
          isHovered ? 'animate-mitrax-aurora opacity-100' : 'opacity-82'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 2%, #0D9488 22%, #2EE6C5 50%, #22D3EE 78%, transparent 98%)',
        }}
      />

      {/* Soft Upper Holographic Optical Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-56 w-[90%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.95 : 0.62,
          background:
            'radial-gradient(ellipse at 50% 25%, rgba(46, 230, 197, 0.2) 0%, rgba(34, 211, 238, 0.08) 46%, transparent 74%)',
        }}
      />

      {/* Subtle Optical HUD Telemetry Accents Revealed Only on Hover / Touch-Hold */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.9 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-6 rounded border border-[#2EE6C5]/40 bg-[#2EE6C5]/12 px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#99F6E4]"
        >
          6-DOF
        </motion.span>

        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.9 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] right-6 rounded border border-cyan-400/40 bg-cyan-500/12 px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-cyan-200"
        >
          180ms
        </motion.span>
      </div>

      {/* Top Row: Category Pill + Vision Badge + Expand Arrow */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-[#2EE6C5]/35 bg-[#2EE6C5]/12 px-3 py-1 text-xs font-semibold text-[#A7F3D0] shadow-[0_0_18px_rgba(46,230,197,0.18)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-500/12 px-2.5 py-1 text-[11px] font-medium text-cyan-200 whitespace-nowrap">
              {project.badgeLabel}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-[#2EE6C5]/50 group-hover:bg-[#2EE6C5]/14 group-hover:text-[#99F6E4] group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Biometric Iris Tracking Reticle + Miniature Floating Control Pill */}
      <div className="relative z-10 my-2.5 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 260 120"
          className="h-[104px] sm:h-[112px] w-full max-w-[260px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="op-iris-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#99F6E4" stopOpacity="0.65" />
              <stop offset="48%" stopColor="#2EE6C5" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0D9488" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="op-eye-arc" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0D9488" stopOpacity="0.35" />
              <stop offset="50%" stopColor="#2EE6C5" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.45" />
            </linearGradient>
          </defs>

          {/* Soft Optical Ambient Glow */}
          <circle
            cx="130"
            cy="60"
            r={isHovered ? '46' : '34'}
            fill="url(#op-iris-glow)"
            style={{
              opacity: isHovered ? 0.92 : 0.62,
              transition: 'opacity 420ms ease',
            }}
          />

          {/* 5-Point Auto-Calibration Corner Brackets */}
          <g
            stroke={
              isHovered
                ? 'rgba(46, 230, 197, 0.72)'
                : 'rgba(46, 230, 197, 0.28)'
            }
            strokeWidth="1.35"
            fill="none"
            strokeLinecap="round"
            className="transition-colors duration-300"
          >
            <path d="M58 26 H46 V38" />
            <path d="M202 26 H214 V38" />
            <path d="M58 94 H46 V82" />
            <path d="M202 94 H214 V82" />
          </g>

          {/* Biometric Eye Contour */}
          <path
            d="M56 60 Q130 12 204 60 Q130 108 56 60 Z"
            fill="rgba(46, 230, 197, 0.045)"
            stroke="url(#op-eye-arc)"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />

          {/* Rotating Optical Azimuth Reticle Ring */}
          <g
            style={{
              transformOrigin: '130px 60px',
              transform: isHovered
                ? 'rotate(28deg) scale(1.06)'
                : 'rotate(0deg) scale(1)',
              transition: 'transform 560ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <circle
              cx="130"
              cy="60"
              r="30"
              fill="none"
              stroke={
                isHovered
                  ? 'rgba(46, 230, 197, 0.82)'
                  : 'rgba(46, 230, 197, 0.42)'
              }
              strokeWidth="1.25"
              strokeDasharray="5 4"
              className="transition-colors duration-300"
            />
            <line
              x1="130"
              y1="23"
              x2="130"
              y2="31"
              stroke="#99F6E4"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <line
              x1="130"
              y1="89"
              x2="130"
              y2="97"
              stroke="#99F6E4"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </g>

          {/* Gaze-Tracking Iris & Pupil (Subtly Locks onto Target Vector on Hover) */}
          <g
            style={{
              transformOrigin: '130px 60px',
              transform: isHovered
                ? 'translate3d(4px, -2px, 0) scale(1.06)'
                : 'translate3d(0px, 0px, 0) scale(1)',
              transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <circle
              cx="130"
              cy="60"
              r="18"
              fill="rgba(13, 148, 136, 0.24)"
              stroke="#2EE6C5"
              strokeWidth="1.6"
            />
            <circle
              cx="130"
              cy="60"
              r="7.5"
              fill="#041013"
              stroke="#A7F3D0"
              strokeWidth="1.5"
            />
            {/* Anti-Glare Specular Highlight */}
            <circle cx="133.5" cy="56.5" r="2.1" fill="#ECFEFF" />
          </g>

          {/* Subtle Holographic Click-Through Reticle Target Dot */}
          <circle
            cx="176"
            cy="42"
            r="3"
            fill="#22D3EE"
            style={{
              opacity: isHovered ? 0.95 : 0.35,
              transition: 'opacity 300ms ease',
            }}
          />
          <circle
            cx="176"
            cy="42"
            r="7.5"
            fill="none"
            stroke="#2EE6C5"
            strokeWidth="1"
            style={{
              opacity: isHovered ? 0.72 : 0,
              transition: 'opacity 300ms ease',
            }}
          />
        </svg>

        {/* Miniature Floating Control Pill (Echoes OcuPilot Pro's Real HUD Bar) */}
        <div
          dir="ltr"
          className={`flex items-center gap-2 rounded-full border px-3 py-1 transition-all duration-300 ${
            isHovered
              ? 'border-[#2EE6C5]/55 bg-[#041114]/95 shadow-[0_8px_24px_rgba(0,0,0,0.7),0_0_20px_rgba(46,230,197,0.26)]'
              : 'border-white/[0.1] bg-[#040C0F]/90 shadow-[0_6px_18px_rgba(0,0,0,0.6)]'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full transition-colors duration-200 ${
              isHovered
                ? 'bg-[#2EE6C5] shadow-[0_0_8px_#2EE6C5]'
                : 'bg-teal-400/75'
            }`}
          />
          <span className="font-mono text-[10.5px] font-bold tracking-wide text-white whitespace-nowrap">
            {isHovered ? 'OcuPilot • GAZE LOCK' : 'OcuPilot Pro v5.0'}
          </span>
          <span className="rounded bg-[#2EE6C5]/15 px-1.5 py-0.5 font-mono text-[9.5px] font-semibold text-[#99F6E4] whitespace-nowrap">
            60 FPS
          </span>
        </div>
      </div>

      {/* Bottom Title & Single-Line Fluid Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="whitespace-nowrap text-[clamp(13.5px,4vw,22px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-[#A7F3D0]">
          {project.title}
        </h2>
        <p className="whitespace-nowrap text-[clamp(9.8px,2.8vw,13.5px)] leading-relaxed text-slate-400">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
