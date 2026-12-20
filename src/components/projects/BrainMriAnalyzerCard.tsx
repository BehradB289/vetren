import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface BrainMriAnalyzerCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Brain MRI & CT Scan AI Analyzer ("طراحی برنامه تحلیل ام‌آر‌آی و سی‌تی‌اسکن مغز") Featured Bento Card.
 * Clinical Radiology Obsidian, Diagnostic Ice-Cyan & Clinical Cobalt aesthetic,
 * 100% isolated from the site's Light/Dark & orange switcher. Pure inline SVG + GPU transforms.
 */
export function BrainMriAnalyzerCard({
  project,
  onOpen,
}: BrainMriAnalyzerCardProps) {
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
      data-testid="brain-mri-ct-analyzer-bento-card"
      data-project-theme={project.theme?.id ?? 'brain-scan-ice-blue'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-cyan-400/24 bg-gradient-to-b from-[#060E1A] via-[#050A14] to-[#03060C] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(2,7,16,0.58)] transition-all duration-300 hover:border-cyan-400/54 hover:shadow-[0_20px_54px_rgba(2,7,16,0.7),0_0_40px_rgba(34,211,238,0.18),0_0_26px_rgba(59,130,246,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/75 cursor-pointer"
    >
      {/* Subtle Clinical Radiology Calibration Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-38 transition-opacity duration-300 group-hover:opacity-72"
        style={{
          backgroundImage:
            'linear-gradient(rgba(34, 211, 238, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.08) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          maskImage:
            'radial-gradient(ellipse 80% 76% at 50% 48%, black 24%, transparent 96%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 76% at 50% 48%, black 24%, transparent 96%)',
        }}
      />

      {/* Top-Edge Signature Rim (Diagnostic Ice-Cyan -> Clinical Cobalt -> Sky) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
          isHovered ? 'animate-mitrax-aurora opacity-100' : 'opacity-85'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 3%, #22D3EE 26%, #3B82F6 54%, #67E8F9 82%, transparent 97%)',
        }}
      />

      {/* Soft Upper Diagnostic Ice-Cyan Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[88%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.94 : 0.6,
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(34, 211, 238, 0.16) 0%, rgba(59, 130, 246, 0.12) 52%, transparent 74%)',
        }}
      />

      {/* Symmetrical Diagnostic HUD Micro-Tags Revealed on Hover / Touch-Hold */}
      <div aria-hidden="true" className="pointer-events-none">
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.94 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] right-6 rounded border border-cyan-400/42 bg-cyan-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-cyan-200"
        >
          MRI · CT
        </motion.span>
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.92 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-6 rounded border border-blue-400/42 bg-blue-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-blue-200"
        >
          PHP · JS · AI
        </motion.span>
      </div>

      {/* Top Row: Category + Medical AI Badge + Expand Arrow */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-cyan-400/38 bg-cyan-500/16 px-3 py-1 text-xs font-semibold text-cyan-100 shadow-[0_0_16px_rgba(34,211,238,0.2)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-blue-400/34 bg-blue-500/12 px-2.5 py-1 text-[11px] font-medium text-blue-200 whitespace-nowrap">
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

      {/* Centerpiece: Clean Axial Brain MRI/CT Reticle & Diagnostic Scan Beam SVG */}
      <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 264 126"
          className="h-[112px] sm:h-[124px] w-full max-w-[264px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="bmri-halo" cx="50%" cy="54%" r="52%">
              <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.22" />
              <stop offset="56%" stopColor="#3B82F6" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#050A14" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="bmri-scanline" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22D3EE" stopOpacity="0" />
              <stop offset="50%" stopColor="#67E8F9" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
            </linearGradient>
          </defs>

          <ellipse cx="132" cy="64" rx="92" ry="48" fill="url(#bmri-halo)" />

          {/* Precision Radiology Corner-Bracket Frame */}
          <g
            fill="none"
            stroke="rgba(34, 211, 238, 0.56)"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M 74 30 L 74 18 L 88 18" />
            <path d="M 190 30 L 190 18 L 176 18" />
            <path d="M 74 96 L 74 108 L 88 108" />
            <path d="M 190 96 L 190 108 L 176 108" />
          </g>

          {/* Outer Axial Skull Ring */}
          <ellipse
            cx="132"
            cy="63"
            rx="42"
            ry="38"
            fill="#071222"
            fillOpacity="0.88"
            stroke="rgba(59, 130, 246, 0.45)"
            strokeWidth="1.4"
          />

          {/* Symmetrical Axial Brain Hemispheres */}
          <g
            fill="none"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              transformOrigin: '132px 63px',
              transform: isHovered ? 'scale(1.03)' : 'scale(1)',
              transition: 'transform 400ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Left Hemisphere */}
            <path
              d="M 130 32 C 114 31, 98 42, 98 63 C 98 83, 113 94, 130 93"
              stroke="#22D3EE"
            />
            <path
              d="M 127 42 C 116 44, 108 52, 110 61 C 106 67, 109 78, 120 82"
              stroke="#60A5FA"
              strokeOpacity="0.85"
            />
            <path
              d="M 126 54 C 120 56, 118 62, 122 68 C 119 72, 122 77, 127 77"
              stroke="#67E8F9"
              strokeOpacity="0.78"
            />

            {/* Right Hemisphere */}
            <path
              d="M 134 32 C 150 31, 166 42, 166 63 C 166 83, 151 94, 134 93"
              stroke="#22D3EE"
            />
            <path
              d="M 137 42 C 148 44, 156 52, 154 61 C 158 67, 155 78, 144 82"
              stroke="#60A5FA"
              strokeOpacity="0.85"
            />
            <path
              d="M 138 54 C 144 56, 146 62, 142 68 C 145 72, 142 77, 137 77"
              stroke="#67E8F9"
              strokeOpacity="0.78"
            />

            {/* Midline Axis */}
            <line
              x1="132"
              y1="30"
              x2="132"
              y2="96"
              stroke="rgba(103, 232, 249, 0.35)"
              strokeWidth="1.1"
              strokeDasharray="3 3"
            />

            {/* AI Region-of-Interest Focal Ring */}
            <circle
              cx="148"
              cy="53"
              r="7.5"
              stroke="#67E8F9"
              strokeWidth="1.3"
              strokeDasharray="2.5 2.5"
            />
            <circle cx="148" cy="53" r="2.4" fill="#22D3EE" />
          </g>

          {/* Horizontal Diagnostic Scan Beam */}
          <line
            x1="78"
            y1="63"
            x2="186"
            y2="63"
            stroke="url(#bmri-scanline)"
            strokeWidth="1.8"
            style={{
              transform: isHovered ? 'translateY(-10px)' : 'translateY(0px)',
              transition: 'transform 480ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
        </svg>

        {/* Sleek Medical AI Status Pill */}
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full border border-cyan-400/28 bg-[#050C17]/92 px-3.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.5)]"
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
            MRI · CT Scan · AI Vision
          </span>
          <span className="rounded border border-blue-400/38 bg-blue-500/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-blue-200">
            VIDEO
          </span>
        </div>
      </div>

      {/* Bottom Title & Fluid Subtitle (Wraps cleanly without horizontal clip on mobile) */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="text-[clamp(14px,3.6vw,19px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-cyan-100">
          {project.title}
        </h2>
        <p className="text-[clamp(11px,2.9vw,13.5px)] leading-relaxed text-slate-300/82">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
