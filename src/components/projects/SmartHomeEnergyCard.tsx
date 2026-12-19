import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface SmartHomeEnergyCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Smart Home Energy Management ("سامانه هوشمند مدیریت انرژی خانگی") Featured Bento Card.
 * Warm Charcoal Slate, Thermal Sunset Orange & Rainwater Turquoise aesthetic,
 * 100% isolated from the site's Light/Dark & orange switcher. Pure inline SVG + GPU transforms.
 */
export function SmartHomeEnergyCard({
  project,
  onOpen,
}: SmartHomeEnergyCardProps) {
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
      data-testid="smart-home-energy-bento-card"
      data-project-theme={project.theme?.id ?? 'smart-energy-thermal-rain'}
      data-cursor-accent={project.theme?.primaryHex ?? '#FB923C'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-orange-400/24 bg-gradient-to-b from-[#17110D] via-[#0E0B09] to-[#06090B] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(8,6,4,0.48)] transition-all duration-300 hover:border-teal-300/52 hover:shadow-[0_20px_54px_rgba(8,6,4,0.62),0_0_40px_rgba(251,146,60,0.18),0_0_28px_rgba(45,212,191,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400/75 cursor-pointer"
    >
      {/* Subtle Architectural Smart-Home Blueprint Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-42 transition-opacity duration-300 group-hover:opacity-76"
        style={{
          backgroundImage:
            'linear-gradient(rgba(45, 212, 191, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(251, 146, 60, 0.07) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          maskImage:
            'radial-gradient(ellipse 80% 76% at 50% 48%, black 26%, transparent 96%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 76% at 50% 48%, black 26%, transparent 96%)',
        }}
      />

      {/* Top-Edge Signature Rim (Rainwater Turquoise -> Thermal Amber -> Backup Gold) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
          isHovered ? 'animate-mitrax-aurora opacity-100' : 'opacity-85'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 3%, #2DD4BF 24%, #FB923C 54%, #FDE047 80%, transparent 97%)',
        }}
      />

      {/* Soft Upper Dual Thermal-Aqua Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[88%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.96 : 0.62,
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(251, 146, 60, 0.16) 0%, rgba(45, 212, 191, 0.11) 50%, transparent 74%)',
        }}
      />

      {/* Symmetrical Smart-Energy HUD Micro-Tags Revealed on Hover / Touch-Hold */}
      <div aria-hidden="true" className="pointer-events-none">
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.94 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] right-6 rounded border border-teal-300/42 bg-teal-400/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-teal-200"
        >
          RAIN · H₂O
        </motion.span>
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.92 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-6 rounded border border-orange-400/42 bg-orange-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-orange-200"
        >
          THERMAL · UPS
        </motion.span>
      </div>

      {/* Top Row: Category + Smart Home Badge + Expand Arrow */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-orange-400/38 bg-orange-500/16 px-3 py-1 text-xs font-semibold text-orange-100 shadow-[0_0_16px_rgba(251,146,60,0.2)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-teal-300/34 bg-teal-400/12 px-2.5 py-1 text-[11px] font-medium text-teal-200 whitespace-nowrap">
              {project.badgeLabel}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-orange-400/52 group-hover:bg-orange-500/16 group-hover:text-orange-100 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Smart House with Rainwater Collector, Thermal Tank, Window Alert & Backup Battery SVG */}
      <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 264 126"
          className="h-[112px] sm:h-[124px] w-full max-w-[264px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="she-halo" cx="50%" cy="54%" r="52%">
              <stop offset="0%" stopColor="#FB923C" stopOpacity="0.22" />
              <stop offset="55%" stopColor="#2DD4BF" stopOpacity="0.11" />
              <stop offset="100%" stopColor="#0E0B09" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="she-roof" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2DD4BF" />
              <stop offset="52%" stopColor="#FB923C" />
              <stop offset="100%" stopColor="#FDE047" />
            </linearGradient>
            <linearGradient id="she-tank" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FB923C" stopOpacity="0.92" />
              <stop offset="55%" stopColor="#EA580C" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0.92" />
            </linearGradient>
          </defs>

          {/* Center Radial Halo */}
          <ellipse cx="132" cy="68" rx="94" ry="48" fill="url(#she-halo)" />

          {/* Ground Baseline */}
          <line
            x1="34"
            y1="108"
            x2="230"
            y2="108"
            stroke="rgba(251, 146, 60, 0.28)"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />

          {/* Falling Raindrops onto Rooftop Collector */}
          <g
            stroke="#2DD4BF"
            strokeWidth="1.7"
            strokeLinecap="round"
            style={{
              transformOrigin: '100px 26px',
              transform: isHovered ? 'translateY(3px)' : 'translateY(0px)',
              transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <line x1="88" y1="12" x2="84" y2="21" strokeOpacity="0.85" />
            <line x1="106" y1="9" x2="102" y2="18" strokeOpacity="0.95" />
            <line x1="124" y1="12" x2="120" y2="21" strokeOpacity="0.78" />
            <line x1="142" y1="10" x2="138" y2="19" strokeOpacity="0.85" />
          </g>

          {/* Smart Home Architectural Frame */}
          <g>
            {/* House Body */}
            <path
              d="M 80 56 L 80 106 L 184 106 L 184 56"
              fill="#120F0D"
              fillOpacity="0.92"
              stroke="rgba(251, 146, 60, 0.42)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            {/* Pitched Smart Roof */}
            <path
              d="M 68 60 L 132 24 L 196 60"
              fill="none"
              stroke="url(#she-roof)"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Rainwater Downspout Pipe (Left Roof Edge -> Tank) */}
            <path
              d="M 76 58 L 76 76 Q 76 82 84 82 L 98 82"
              fill="none"
              stroke="#2DD4BF"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="98" cy="82" r="2.2" fill="#5EEAD4" />

            {/* Left Interior: Thermal Hot-Water Tank with Temperature Fill */}
            <rect
              x="98"
              y="64"
              width="28"
              height="36"
              rx="6"
              fill="#0B1215"
              stroke="rgba(45, 212, 191, 0.55)"
              strokeWidth="1.4"
            />
            <rect
              x="101"
              y="72"
              width="22"
              height="25"
              rx="3.5"
              fill="url(#she-tank)"
            />
            {/* Thermometer Icon Line inside Tank */}
            <line
              x1="112"
              y1="75"
              x2="112"
              y2="89"
              stroke="#FFF7ED"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="112" cy="90" r="3" fill="#FEF08A" />

            {/* Right Interior: Smart Window Open/Alert Sensor */}
            <g
              style={{
                transformOrigin: '154px 77px',
                transform: isHovered ? 'scale(1.05)' : 'scale(1)',
                transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <rect
                x="138"
                y="64"
                width="32"
                height="26"
                rx="4"
                fill="#0D161A"
                stroke="#FB923C"
                strokeWidth="1.4"
              />
              <line
                x1="154"
                y1="64"
                x2="154"
                y2="90"
                stroke="rgba(251, 146, 60, 0.55)"
                strokeWidth="1.1"
              />
              <line
                x1="138"
                y1="77"
                x2="170"
                y2="77"
                stroke="rgba(251, 146, 60, 0.55)"
                strokeWidth="1.1"
              />
              {/* Alert Sensor Beacon Dot */}
              <circle cx="166" cy="68" r="2.6" fill="#FDE047" />
            </g>

            {/* Right Side External Module: Backup Battery Pack (UPS) */}
            <g
              style={{
                transformOrigin: '214px 86px',
                transform: isHovered ? 'translateX(3px)' : 'translateX(0px)',
                transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <line
                x1="184"
                y1="88"
                x2="198"
                y2="88"
                stroke="#FDE047"
                strokeWidth="1.4"
                strokeDasharray="2 2"
              />
              <rect
                x="198"
                y="70"
                width="26"
                height="34"
                rx="5"
                fill="#14110B"
                stroke="rgba(253, 224, 71, 0.58)"
                strokeWidth="1.4"
              />
              <rect x="206" y="66" width="10" height="4" rx="1.5" fill="#FDE047" />
              {/* Charge Bars */}
              <rect x="203" y="94" width="16" height="5" rx="1.5" fill="#2DD4BF" />
              <rect x="203" y="86" width="16" height="5" rx="1.5" fill="#FB923C" />
              <rect x="203" y="78" width="16" height="5" rx="1.5" fill="#FDE047" />
            </g>

            {/* Left Side External Module: Rainwater Reservoir Indicator */}
            <g
              style={{
                transformOrigin: '50px 86px',
                transform: isHovered ? 'translateX(-3px)' : 'translateX(0px)',
                transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <line
                x1="64"
                y1="86"
                x2="78"
                y2="86"
                stroke="#2DD4BF"
                strokeWidth="1.4"
                strokeDasharray="2 2"
              />
              <rect
                x="38"
                y="72"
                width="26"
                height="32"
                rx="5"
                fill="#091518"
                stroke="rgba(45, 212, 191, 0.55)"
                strokeWidth="1.4"
              />
              <rect
                x="41"
                y="84"
                width="20"
                height="17"
                rx="2.5"
                fill="#2DD4BF"
                fillOpacity="0.72"
              />
              <path
                d="M 51 75 C 51 75, 55 79.5, 55 81.5 A 4 4 0 0 1 47 81.5 C 47 79.5, 51 75, 51 75 Z"
                fill="#99F6E4"
              />
            </g>
          </g>
        </svg>

        {/* Sleek Smart-Energy Status Pill */}
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full border border-orange-400/28 bg-[#120D0A]/90 px-3.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.5)]"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-teal-300"
            style={{
              boxShadow: isHovered
                ? '0 0 10px rgba(45, 212, 191, 0.95)'
                : '0 0 5px rgba(45, 212, 191, 0.55)',
            }}
          />
          <span className="font-mono text-[10.5px] font-semibold tracking-wide text-slate-200">
            Rain · Thermal · Backup
          </span>
          <span className="rounded border border-orange-400/38 bg-orange-500/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-orange-200">
            PHOTO
          </span>
        </div>
      </div>

      {/* Bottom Title & Single-Line Fluid Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="whitespace-nowrap text-[clamp(13.5px,3.8vw,20.5px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-orange-100">
          {project.title}
        </h2>
        <p className="whitespace-nowrap text-[clamp(10px,2.75vw,13.5px)] leading-relaxed text-slate-300/82">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
