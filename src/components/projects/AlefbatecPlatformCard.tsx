import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface AlefbatecPlatformCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Amir Zare — Alefbatec School Management Platform ("الفباتک؛ پلتفرم مدیریت مدارس") Bento Card.
 * Deep Obsidian-Indigo, Electric Royal Indigo & Smart Cyan EdTech aesthetic,
 * 100% isolated from the site's Light/Dark & orange switcher.
 */
export function AlefbatecPlatformCard({
  project,
  onOpen,
}: AlefbatecPlatformCardProps) {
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
      data-testid="alefbatec-school-platform-bento-card"
      data-project-theme={project.theme?.id ?? 'alefbatec-royal-edtech'}
      data-cursor-accent={project.theme?.primaryHex ?? '#818CF8'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-indigo-400/24 bg-gradient-to-b from-[#0C0F24] via-[#080B1A] to-[#05060F] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(4,6,18,0.62)] transition-all duration-300 hover:border-indigo-400/55 hover:shadow-[0_20px_54px_rgba(4,6,18,0.74),0_0_42px_rgba(129,140,248,0.2),0_0_26px_rgba(56,189,248,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/75 cursor-pointer"
    >
      {/* Architectural SaaS Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-38 transition-opacity duration-300 group-hover:opacity-72"
        style={{
          backgroundImage:
            'linear-gradient(rgba(129, 140, 248, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.07) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          maskImage:
            'radial-gradient(ellipse 80% 74% at 50% 48%, black 24%, transparent 96%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 74% at 50% 48%, black 24%, transparent 96%)',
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
            'linear-gradient(90deg, transparent 3%, #6366F1 24%, #38BDF8 54%, #34D399 82%, transparent 97%)',
        }}
      />

      {/* Upper Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[88%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.94 : 0.6,
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(129, 140, 248, 0.18) 0%, rgba(56, 189, 248, 0.12) 52%, transparent 74%)',
        }}
      />

      {/* Hover Micro-Tags */}
      <div aria-hidden="true" className="pointer-events-none">
        <motion.span
          initial={false}
          animate={{ opacity: isHovered ? 0.94 : 0, y: isHovered ? 0 : 6 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] right-6 rounded border border-indigo-400/42 bg-indigo-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-indigo-200"
        >
          EDTECH OS
        </motion.span>
        <motion.span
          initial={false}
          animate={{ opacity: isHovered ? 0.92 : 0, y: isHovered ? 0 : 6 }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-6 rounded border border-sky-400/42 bg-sky-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-sky-200"
        >
          SMART LMS
        </motion.span>
      </div>

      {/* Top Row */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-indigo-400/38 bg-indigo-500/16 px-3 py-1 text-xs font-semibold text-indigo-100 shadow-[0_0_16px_rgba(129,140,248,0.22)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-sky-400/34 bg-sky-500/12 px-2.5 py-1 text-[11px] font-medium text-sky-200 whitespace-nowrap">
              {project.badgeLabel}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-indigo-400/52 group-hover:bg-indigo-500/16 group-hover:text-indigo-100 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Unified Smart School Management Hub SVG (4 Connected Modules) */}
      <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 264 126"
          className="h-[112px] sm:h-[124px] w-full max-w-[264px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="alf-halo" cx="50%" cy="54%" r="54%">
              <stop offset="0%" stopColor="#818CF8" stopOpacity="0.22" />
              <stop offset="56%" stopColor="#38BDF8" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#080B1A" stopOpacity="0" />
            </radialGradient>
          </defs>

          <ellipse cx="132" cy="64" rx="98" ry="46" fill="url(#alf-halo)" />

          {/* Connecting Architecture Lines */}
          <g stroke="rgba(129, 140, 248, 0.45)" strokeWidth="1.4" strokeDasharray="3 3">
            <line x1="132" y1="64" x2="62" y2="34" />
            <line x1="132" y1="64" x2="202" y2="34" />
            <line x1="132" y1="64" x2="62" y2="94" />
            <line x1="132" y1="64" x2="202" y2="94" />
          </g>

          {/* 4 Module Nodes */}
          <g>
            {/* Top-Left: LMS Resources */}
            <rect x="38" y="22" width="48" height="24" rx="7" fill="#0F1530" stroke="#818CF8" strokeWidth="1.5" />
            <text x="62" y="38" textAnchor="middle" fill="#C7D2FE" fontSize="9.5" fontFamily="monospace" fontWeight="700">
              LMS
            </text>

            {/* Top-Right: Smart Exam */}
            <rect x="178" y="22" width="48" height="24" rx="7" fill="#0D192E" stroke="#38BDF8" strokeWidth="1.5" />
            <text x="202" y="38" textAnchor="middle" fill="#BAE6FD" fontSize="9.5" fontFamily="monospace" fontWeight="700">
              EXAM
            </text>

            {/* Bottom-Left: Live & Replay */}
            <rect x="38" y="82" width="48" height="24" rx="7" fill="#0B1B24" stroke="#34D399" strokeWidth="1.5" />
            <text x="62" y="98" textAnchor="middle" fill="#A7F3D0" fontSize="9.5" fontFamily="monospace" fontWeight="700">
              LIVE
            </text>

            {/* Bottom-Right: Attendance & Grades */}
            <rect x="178" y="82" width="48" height="24" rx="7" fill="#131531" stroke="#A78BFA" strokeWidth="1.5" />
            <text x="202" y="98" textAnchor="middle" fill="#DDD6FE" fontSize="9.5" fontFamily="monospace" fontWeight="700">
              GRADE
            </text>
          </g>

          {/* Center Alefbatec Core Emblem */}
          <g
            style={{
              transformOrigin: '132px 64px',
              transform: isHovered ? 'scale(1.07)' : 'scale(1)',
              transition: 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <circle cx="132" cy="64" r="24" fill="#0E132B" stroke="#818CF8" strokeWidth="2" />
            <circle cx="132" cy="64" r="18" fill="rgba(56, 189, 248, 0.14)" stroke="#38BDF8" strokeWidth="1.2" />
            <text
              x="132"
              y="69"
              textAnchor="middle"
              fill="#F8FAFC"
              fontSize="15"
              fontWeight="900"
            >
              الفبا
            </text>
          </g>
        </svg>

        {/* Sleek Status Pill */}
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full border border-indigo-400/28 bg-[#0C1024]/92 px-3.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.5)]"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-indigo-400"
            style={{
              boxShadow: isHovered
                ? '0 0 10px rgba(129, 140, 248, 0.95)'
                : '0 0 5px rgba(129, 140, 248, 0.55)',
            }}
          />
          <span className="font-mono text-[10.5px] font-semibold tracking-wide text-slate-200">
            Alefbatec · LMS · AI Grading
          </span>
          <span className="rounded border border-sky-400/38 bg-sky-500/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-sky-200">
            PLATFORM
          </span>
        </div>
      </div>

      {/* Bottom Title & Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="text-[clamp(15px,4vw,20.5px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-indigo-100">
          {project.title}
        </h2>
        <p className="text-[clamp(11px,2.9vw,13.5px)] leading-relaxed text-slate-300/82">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
