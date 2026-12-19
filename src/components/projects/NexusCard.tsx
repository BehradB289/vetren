import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface NexusCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Nexus ("نکسوس — پیام‌رسان و شبکه اجتماعی") Featured Bento Card.
 * Deep Obsidian Black & Electric Royal Cobalt Blue aesthetic,
 * 100% isolated from the site's Light/Dark & orange switcher. Pure inline SVG + GPU transforms.
 */
export function NexusCard({ project, onOpen }: NexusCardProps) {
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
      data-testid="nexus-bento-card"
      data-project-theme={project.theme?.id ?? 'nexus-obsidian-cobalt'}
      data-cursor-accent={project.theme?.primaryHex ?? '#3B82F6'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-blue-500/24 bg-gradient-to-b from-[#070D1D] via-[#040711] to-[#020308] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(2,4,12,0.52)] transition-all duration-300 hover:border-blue-400/60 hover:shadow-[0_20px_56px_rgba(2,4,12,0.68),0_0_44px_rgba(59,130,246,0.24)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/75 cursor-pointer"
    >
      {/* Precision Obsidian Mesh Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45 transition-opacity duration-300 group-hover:opacity-80"
        style={{
          backgroundImage:
            'linear-gradient(rgba(59, 130, 246, 0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(37, 99, 235, 0.08) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          maskImage:
            'radial-gradient(ellipse 80% 76% at 50% 48%, black 26%, transparent 96%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 76% at 50% 48%, black 26%, transparent 96%)',
        }}
      />

      {/* Top-Edge Electric Cobalt Rim (Deep Royal Blue -> Cobalt -> Ice Blue) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
          isHovered ? 'animate-mitrax-aurora opacity-100' : 'opacity-88'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 3%, #1D4ED8 24%, #3B82F6 50%, #93C5FD 78%, transparent 97%)',
        }}
      />

      {/* Soft Upper Cobalt Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[88%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.96 : 0.6,
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(59, 130, 246, 0.18) 0%, rgba(37, 99, 235, 0.1) 48%, transparent 74%)',
        }}
      />

      {/* Symmetrical Platform HUD Micro-Tags Revealed on Hover / Touch-Hold */}
      <div aria-hidden="true" className="pointer-events-none">
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.94 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] right-6 rounded border border-blue-400/45 bg-blue-600/18 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-blue-200"
        >
          FLUTTER · D1
        </motion.span>
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.9 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-6 rounded border border-blue-300/38 bg-blue-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-blue-100"
        >
          NEXUS MEET
        </motion.span>
      </div>

      {/* Top Row: Category + Social Platform Badge + Expand Arrow */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-blue-500/40 bg-blue-600/18 px-3 py-1 text-xs font-semibold text-blue-100 shadow-[0_0_16px_rgba(59,130,246,0.22)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-blue-400/30 bg-slate-900/80 px-2.5 py-1 text-[11px] font-medium text-blue-200 whitespace-nowrap">
              {project.badgeLabel}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-blue-400/55 group-hover:bg-blue-500/18 group-hover:text-blue-100 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Nexus Connected Ecosystem SVG (Central N-Core + Chat + Meet Call + Short Reels) */}
      <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 264 126"
          className="h-[112px] sm:h-[124px] w-full max-w-[264px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="nx-halo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.3" />
              <stop offset="55%" stopColor="#1D4ED8" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#020308" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="nx-core" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="50%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#1E3A8A" />
            </linearGradient>
            <linearGradient id="nx-glass" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0F172A" stopOpacity="0.96" />
              <stop offset="100%" stopColor="#050814" stopOpacity="0.98" />
            </linearGradient>
          </defs>

          {/* Center Radial Halo */}
          <ellipse cx="132" cy="64" rx="96" ry="50" fill="url(#nx-halo)" />

          {/* Connecting Cobalt Signal Arcs */}
          <g
            stroke="#3B82F6"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
            strokeOpacity={isHovered ? 0.9 : 0.52}
            style={{ transition: 'stroke-opacity 320ms ease' }}
          >
            {/* Core -> Right Chat Module */}
            <path d="M 155 62 C 172 62, 178 44, 192 44" strokeDasharray="3 3" />
            {/* Core -> Bottom-Right Voice/Channel Module */}
            <path d="M 153 72 C 170 74, 176 88, 192 88" strokeDasharray="3 3" />
            {/* Core -> Left Meet/Reels Modules */}
            <path d="M 109 62 C 92 62, 86 44, 72 44" strokeDasharray="3 3" />
            <path d="M 111 72 C 94 74, 88 88, 72 88" strokeDasharray="3 3" />
          </g>

          {/* Left Top Module: Nexus Meet Live Video & Screen Share Tile */}
          <g
            style={{
              transformOrigin: '48px 42px',
              transform: isHovered ? 'translate(-3px, -2px)' : 'translate(0, 0)',
              transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <rect
              x="22"
              y="26"
              width="50"
              height="34"
              rx="8"
              fill="url(#nx-glass)"
              stroke="rgba(96, 165, 250, 0.52)"
              strokeWidth="1.3"
            />
            {/* Video Call Window Header Dots */}
            <circle cx="30" cy="33" r="1.8" fill="#60A5FA" />
            <circle cx="36" cy="33" r="1.8" fill="#2563EB" />
            {/* Camera Lens Icon Inside */}
            <rect
              x="31"
              y="39"
              width="18"
              height="13"
              rx="3"
              fill="rgba(59, 130, 246, 0.2)"
              stroke="#60A5FA"
              strokeWidth="1.2"
            />
            <polygon points="50,42 58,39 58,52 50,49" fill="#3B82F6" />
          </g>

          {/* Left Bottom Module: Short Reels / Explore Play Card */}
          <g
            style={{
              transformOrigin: '48px 88px',
              transform: isHovered ? 'translate(-3px, 2px)' : 'translate(0, 0)',
              transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <rect
              x="22"
              y="72"
              width="50"
              height="34"
              rx="8"
              fill="url(#nx-glass)"
              stroke="rgba(59, 130, 246, 0.45)"
              strokeWidth="1.3"
            />
            <circle
              cx="47"
              cy="89"
              r="9.5"
              fill="rgba(37, 99, 235, 0.25)"
              stroke="#60A5FA"
              strokeWidth="1.2"
            />
            <polygon points="44.5,84.5 52,89 44.5,93.5" fill="#DBEAFE" />
          </g>

          {/* Right Top Module: Private / Group Chat Bubbles */}
          <g
            style={{
              transformOrigin: '216px 42px',
              transform: isHovered ? 'translate(3px, -2px)' : 'translate(0, 0)',
              transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <rect
              x="192"
              y="26"
              width="50"
              height="34"
              rx="8"
              fill="url(#nx-glass)"
              stroke="rgba(96, 165, 250, 0.52)"
              strokeWidth="1.3"
            />
            {/* Outgoing Cobalt Bubble */}
            <rect x="206" y="33" width="28" height="8" rx="4" fill="#2563EB" />
            {/* Incoming Slate Bubble */}
            <rect
              x="199"
              y="45"
              width="24"
              height="8"
              rx="4"
              fill="rgba(147, 197, 253, 0.2)"
              stroke="rgba(147, 197, 253, 0.45)"
              strokeWidth="0.9"
            />
          </g>

          {/* Right Bottom Module: Voice Message Waveform */}
          <g
            style={{
              transformOrigin: '216px 88px',
              transform: isHovered ? 'translate(3px, 2px)' : 'translate(0, 0)',
              transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <rect
              x="192"
              y="72"
              width="50"
              height="34"
              rx="8"
              fill="url(#nx-glass)"
              stroke="rgba(59, 130, 246, 0.45)"
              strokeWidth="1.3"
            />
            <g stroke="#60A5FA" strokeWidth="2.2" strokeLinecap="round">
              <line x1="202" y1="86" x2="202" y2="92" />
              <line x1="208" y1="82" x2="208" y2="96" />
              <line x1="214" y1="79" x2="214" y2="99" stroke="#93C5FD" />
              <line x1="220" y1="83" x2="220" y2="95" />
              <line x1="226" y1="81" x2="226" y2="97" stroke="#93C5FD" />
              <line x1="232" y1="86" x2="232" y2="92" />
            </g>
          </g>

          {/* Centerpiece: Obsidian & Cobalt Nexus Core Emblem */}
          <g
            style={{
              transformOrigin: '132px 64px',
              transform: isHovered ? 'scale(1.06)' : 'scale(1)',
              transition: 'transform 440ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Outer Orbital Ring */}
            <circle
              cx="132"
              cy="64"
              r="30"
              fill="none"
              stroke="rgba(59, 130, 246, 0.32)"
              strokeWidth="1.3"
              strokeDasharray="6 5"
            />
            {/* Core Obsidian Disk */}
            <circle
              cx="132"
              cy="64"
              r="22"
              fill="#030712"
              stroke="url(#nx-core)"
              strokeWidth="2.2"
            />
            {/* Stylized Monogram "N" */}
            <path
              d="M 123 73 V 55 L 141 73 V 55"
              fill="none"
              stroke="#DBEAFE"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Live Signal Dot */}
            <circle cx="151" cy="48" r="3.4" fill="#3B82F6" stroke="#030712" strokeWidth="1.5" />
          </g>
        </svg>

        {/* Sleek Nexus Platform Status Pill */}
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-[#030712]/90 px-3.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.55)]"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-blue-400"
            style={{
              boxShadow: isHovered
                ? '0 0 10px rgba(96, 165, 250, 0.95)'
                : '0 0 5px rgba(59, 130, 246, 0.6)',
            }}
          />
          <span className="font-mono text-[10.5px] font-semibold tracking-wide text-slate-200">
            Chat · Meet · Reels
          </span>
          <span className="rounded border border-blue-400/38 bg-blue-500/16 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-blue-200">
            VIDEO
          </span>
        </div>
      </div>

      {/* Bottom Title & Single-Line Fluid Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="whitespace-nowrap text-[clamp(13.5px,3.8vw,20.5px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-blue-200">
          {project.title}
        </h2>
        <p className="whitespace-nowrap text-[clamp(10px,2.7vw,13.5px)] leading-relaxed text-slate-300/82">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
