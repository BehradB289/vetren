import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface PlantDoctorCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Plant Doctor ("پزشک گیاه") Featured Bento Card.
 * Precision Agri-Tech Forest-Slate, Cyber-Chlorophyll Green & Aqua-Mist aesthetic,
 * 100% isolated from the site's Light/Dark & orange switcher. Pure inline SVG + GPU transforms.
 */
export function PlantDoctorCard({ project, onOpen }: PlantDoctorCardProps) {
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
      data-testid="plant-doctor-bento-card"
      data-project-theme={project.theme?.id ?? 'plant-doctor-agritech'}
      data-cursor-accent={project.theme?.primaryHex ?? '#4ADE80'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-emerald-400/22 bg-gradient-to-b from-[#071B14] via-[#04110C] to-[#020806] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(2,12,8,0.38)] transition-all duration-300 hover:border-emerald-400/54 hover:shadow-[0_20px_54px_rgba(2,12,8,0.52),0_0_40px_rgba(74,222,128,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/75 cursor-pointer"
    >
      {/* Subtle Smart Greenhouse Precision Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45 transition-opacity duration-300 group-hover:opacity-78"
        style={{
          backgroundImage:
            'linear-gradient(rgba(74, 222, 128, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(34, 211, 238, 0.07) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          maskImage:
            'radial-gradient(ellipse 80% 76% at 50% 48%, black 28%, transparent 96%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 76% at 50% 48%, black 28%, transparent 96%)',
        }}
      />

      {/* Top-Edge Agri-Tech Rim (Aqua-Mist -> Chlorophyll Green -> Soft Mint) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
          isHovered ? 'animate-mitrax-aurora opacity-100' : 'opacity-84'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 3%, #22D3EE 24%, #4ADE80 52%, #A7F3D0 78%, transparent 97%)',
        }}
      />

      {/* Soft Upper Greenhouse Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[88%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.96 : 0.62,
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(74, 222, 128, 0.16) 0%, rgba(34, 211, 238, 0.11) 50%, transparent 74%)',
        }}
      />

      {/* Symmetrical Agri-Robotics HUD Micro-Tags Revealed on Hover / Touch-Hold */}
      <div aria-hidden="true" className="pointer-events-none">
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.92 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] right-6 rounded border border-emerald-400/40 bg-emerald-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-emerald-200"
        >
          AI SCAN
        </motion.span>
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.88 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-6 rounded border border-cyan-300/38 bg-cyan-400/12 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-cyan-200"
        >
          AUTO MIST
        </motion.span>
      </div>

      {/* Top Row: Category + Smart Robotics Badge + Expand Arrow */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-emerald-400/35 bg-emerald-500/14 px-3 py-1 text-xs font-semibold text-emerald-100 shadow-[0_0_16px_rgba(74,222,128,0.18)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-cyan-300/32 bg-cyan-400/12 px-2.5 py-1 text-[11px] font-medium text-cyan-200 whitespace-nowrap">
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

      {/* Centerpiece: Smart Greenhouse Rover + Optical Leaf Scanner + Mist Spray Arc SVG */}
      <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 264 126"
          className="h-[112px] sm:h-[124px] w-full max-w-[264px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="pd-halo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#4ADE80" stopOpacity="0.24" />
              <stop offset="55%" stopColor="#22D3EE" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#04110C" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="pd-leaf" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#BBF7D0" />
              <stop offset="52%" stopColor="#4ADE80" />
              <stop offset="100%" stopColor="#15803D" />
            </linearGradient>
            <linearGradient id="pd-beam" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#4ADE80" stopOpacity="0.06" />
            </linearGradient>
            <linearGradient id="pd-rover" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
          </defs>

          {/* Ambient Center Glow */}
          <ellipse cx="132" cy="66" rx="94" ry="48" fill="url(#pd-halo)" />

          {/* Greenhouse Ground Baseline */}
          <line
            x1="28"
            y1="103"
            x2="236"
            y2="103"
            stroke="rgba(74, 222, 128, 0.28)"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />

          {/* Left: Smart Greenhouse Rover with Optical Camera & Mist Nozzle */}
          <g
            style={{
              transformOrigin: '78px 82px',
              transform: isHovered ? 'translateX(4px)' : 'translateX(0px)',
              transition: 'transform 460ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Camera / Sensor Mast */}
            <rect
              x="76"
              y="44"
              width="6"
              height="20"
              rx="2"
              fill="#334155"
              stroke="rgba(167, 243, 208, 0.4)"
              strokeWidth="1"
            />
            {/* Optical Vision Head */}
            <rect
              x="70"
              y="33"
              width="24"
              height="14"
              rx="5"
              fill="#0F172A"
              stroke="#22D3EE"
              strokeWidth="1.5"
            />
            <circle cx="87" cy="40" r="3.4" fill="#22D3EE" />
            <circle cx="87" cy="40" r="1.4" fill="#ECFEFF" />

            {/* Wireless Mobile Telemetry Arcs above Rover */}
            <path
              d="M 60 28 A 14 14 0 0 1 72 22"
              fill="none"
              stroke="#4ADE80"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeOpacity={isHovered ? 0.95 : 0.5}
            />
            <path
              d="M 55 24 A 21 21 0 0 1 73 16"
              fill="none"
              stroke="#22D3EE"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeOpacity={isHovered ? 0.82 : 0.35}
            />

            {/* Rover Chassis Body */}
            <rect
              x="44"
              y="62"
              width="66"
              height="25"
              rx="8"
              fill="url(#pd-rover)"
              stroke="rgba(74, 222, 128, 0.55)"
              strokeWidth="1.5"
            />
            {/* Diagnostic LED Strip on Chassis */}
            <rect
              x="54"
              y="71"
              width="26"
              height="5"
              rx="2.5"
              fill="rgba(74, 222, 128, 0.25)"
              stroke="#4ADE80"
              strokeWidth="1"
            />
            <circle cx="94" cy="73.5" r="2.6" fill="#22D3EE" />

            {/* Precision Spray Nozzle Tip */}
            <path
              d="M 110 68 L 120 63 L 120 69 L 110 73 Z"
              fill="#22D3EE"
              fillOpacity="0.85"
            />

            {/* Two Rugged Rover Wheels */}
            <circle
              cx="59"
              cy="92"
              r="10"
              fill="#0B131E"
              stroke="#94A3B8"
              strokeWidth="2.2"
            />
            <circle cx="59" cy="92" r="3.5" fill="#4ADE80" />
            <circle
              cx="95"
              cy="92"
              r="10"
              fill="#0B131E"
              stroke="#94A3B8"
              strokeWidth="2.2"
            />
            <circle cx="95" cy="92" r="3.5" fill="#4ADE80" />
          </g>

          {/* Center: Optical Diagnosis Beam & Uniform Mist Spray Droplets */}
          <g
            style={{
              opacity: isHovered ? 1 : 0.72,
              transition: 'opacity 320ms ease',
            }}
          >
            {/* Cyan Vision Scan Cone */}
            <polygon
              points="96,40 176,26 176,68"
              fill="url(#pd-beam)"
            />
            {/* Uniform Mist Micro-Droplets */}
            <g
              style={{
                transformOrigin: '132px 64px',
                transform: isHovered ? 'translateX(4px) scale(1.08)' : 'translateX(0px) scale(1)',
                transition: 'transform 460ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <circle cx="132" cy="63" r="2.2" fill="#67E8F9" />
              <circle cx="144" cy="56" r="1.9" fill="#A5F3FC" />
              <circle cx="146" cy="68" r="2.3" fill="#22D3EE" />
              <circle cx="158" cy="60" r="1.8" fill="#67E8F9" />
              <circle cx="156" cy="73" r="1.7" fill="#A7F3D0" />
            </g>
          </g>

          {/* Right: Botanical Plant under AI Health Reticle */}
          <g
            style={{
              transformOrigin: '198px 72px',
              transform: isHovered ? 'scale(1.05)' : 'scale(1)',
              transition: 'transform 460ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Stem */}
            <path
              d="M 196 102 C 196 84, 196 68, 198 48"
              fill="none"
              stroke="#4ADE80"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            {/* Left Lush Leaf */}
            <path
              d="M 196 74 C 176 72, 166 56, 174 44 C 186 46, 195 58, 196 74 Z"
              fill="url(#pd-leaf)"
              stroke="#DCFCE7"
              strokeWidth="1.2"
            />
            {/* Right Lush Leaf */}
            <path
              d="M 197 64 C 216 62, 228 46, 220 32 C 207 34, 198 48, 197 64 Z"
              fill="url(#pd-leaf)"
              stroke="#DCFCE7"
              strokeWidth="1.2"
            />
            {/* Corner Scan Reticle Brackets */}
            <path
              d="M 164 36 V 26 H 174 M 220 26 H 230 V 36 M 164 74 V 84 H 174 M 220 84 H 230 V 74"
              fill="none"
              stroke="#22D3EE"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeOpacity={isHovered ? 0.95 : 0.55}
            />
            {/* Healthy Heartbeat / Check Dot */}
            <circle cx="226" cy="30" r="3" fill="#4ADE80" />
          </g>
        </svg>

        {/* Sleek Agri-Robotics Status Pill */}
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full border border-emerald-400/26 bg-[#04120D]/88 px-3.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.45)]"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-emerald-400"
            style={{
              boxShadow: isHovered
                ? '0 0 10px rgba(74, 222, 128, 0.95)'
                : '0 0 5px rgba(74, 222, 128, 0.55)',
            }}
          />
          <span className="font-mono text-[10.5px] font-semibold tracking-wide text-slate-200">
            Smart Agri-Rover
          </span>
          <span className="rounded border border-cyan-300/32 bg-cyan-400/12 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-cyan-200">
            VIDEO
          </span>
        </div>
      </div>

      {/* Bottom Title & Single-Line Fluid Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="whitespace-nowrap text-[clamp(14.5px,4.2vw,22px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-emerald-100">
          {project.title}
        </h2>
        <p className="whitespace-nowrap text-[clamp(9.8px,2.7vw,13.5px)] leading-relaxed text-slate-300/80">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
