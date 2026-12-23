import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface BirdsOfPreyAliCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Ali Abdollahi — Birds of Prey ("آشنایی با پرندگان شکاری") Kindergarten Bento Card.
 * Deep Obsidian-Bronze, Raptor Gold & Copper Sky aesthetic,
 * 100% isolated from the site's Light/Dark & orange switcher.
 */
export function BirdsOfPreyAliCard({
  project,
  onOpen,
}: BirdsOfPreyAliCardProps) {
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
      data-testid="birds-of-prey-ali-bento-card"
      data-project-theme={project.theme?.id ?? 'raptor-bronze-gold'}
      data-cursor-accent={project.theme?.primaryHex ?? '#F59E0B'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-amber-500/24 bg-gradient-to-b from-[#17110A] via-[#100C07] to-[#080604] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(10,6,3,0.6)] transition-all duration-300 hover:border-amber-400/54 hover:shadow-[0_20px_54px_rgba(10,6,3,0.72),0_0_40px_rgba(245,158,11,0.18),0_0_24px_rgba(234,88,12,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75 cursor-pointer"
    >
      {/* Topographical Wind Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-34 transition-opacity duration-300 group-hover:opacity-68"
        style={{
          backgroundImage:
            'radial-gradient(rgba(245, 158, 11, 0.16) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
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
            'linear-gradient(90deg, transparent 3%, #EA580C 24%, #F59E0B 54%, #FDE68A 82%, transparent 97%)',
        }}
      />

      {/* Upper Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[88%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.94 : 0.6,
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(245, 158, 11, 0.18) 0%, rgba(234, 88, 12, 0.1) 52%, transparent 74%)',
        }}
      />

      {/* Hover Micro-Tags */}
      <div aria-hidden="true" className="pointer-events-none">
        <motion.span
          initial={false}
          animate={{ opacity: isHovered ? 0.94 : 0, y: isHovered ? 0 : 6 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] right-6 rounded border border-amber-400/42 bg-amber-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-amber-200"
        >
          RAPTOR
        </motion.span>
        <motion.span
          initial={false}
          animate={{ opacity: isHovered ? 0.92 : 0, y: isHovered ? 0 : 6 }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-6 rounded border border-orange-400/42 bg-orange-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-orange-200"
        >
          SKY HUNTER
        </motion.span>
      </div>

      {/* Top Row */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-amber-400/38 bg-amber-500/16 px-3 py-1 text-xs font-semibold text-amber-100 shadow-[0_0_16px_rgba(245,158,11,0.2)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-orange-400/34 bg-orange-500/12 px-2.5 py-1 text-[11px] font-medium text-orange-200 whitespace-nowrap">
              {project.badgeLabel}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-amber-400/52 group-hover:bg-amber-500/16 group-hover:text-amber-100 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Soaring Falcon / Hawk Raptor SVG */}
      <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 264 126"
          className="h-[112px] sm:h-[124px] w-full max-w-[264px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="rap-halo" cx="50%" cy="52%" r="52%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.22" />
              <stop offset="56%" stopColor="#EA580C" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#100C07" stopOpacity="0" />
            </radialGradient>
          </defs>

          <ellipse cx="132" cy="64" rx="96" ry="44" fill="url(#rap-halo)" />

          {/* High-Altitude Sighting Arcs */}
          <circle
            cx="132"
            cy="62"
            r="44"
            fill="none"
            stroke="rgba(245, 158, 11, 0.22)"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />

          {/* Soaring Raptor Silhouette */}
          <g
            style={{
              transformOrigin: '132px 62px',
              transform: isHovered ? 'translateY(-4px) scale(1.05)' : 'scale(1)',
              transition: 'transform 400ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Left & Right Swept Wings */}
            <path
              d="M 132 54 C 110 34, 78 26, 44 38 C 62 46, 76 58, 92 66 C 106 72, 120 70, 132 66 C 144 70, 158 72, 172 66 C 188 58, 202 46, 220 38 C 186 26, 154 34, 132 54 Z"
              fill="rgba(245, 158, 11, 0.2)"
              stroke="#F59E0B"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Wing Feather Accents */}
            <path d="M 64 40 L 82 54 M 78 36 L 96 54" stroke="#FDE68A" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
            <path d="M 200 40 L 182 54 M 186 36 L 168 54" stroke="#FDE68A" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
            {/* Head & Tail Fan */}
            <path
              d="M 124 66 L 132 94 L 140 66 Z"
              fill="rgba(234, 88, 12, 0.3)"
              stroke="#FB923C"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <circle cx="132" cy="49" r="5.5" fill="#17110A" stroke="#FDE68A" strokeWidth="1.8" />
            <path d="M 132 43 L 135 38 L 130 40 Z" fill="#FBBF24" />
          </g>
        </svg>

        {/* Sleek Status Pill */}
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full border border-amber-400/28 bg-[#150F08]/92 px-3.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.5)]"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-amber-400"
            style={{
              boxShadow: isHovered
                ? '0 0 10px rgba(245, 158, 11, 0.95)'
                : '0 0 5px rgba(245, 158, 11, 0.55)',
            }}
          />
          <span className="font-mono text-[10.5px] font-semibold tracking-wide text-slate-200">
            Falcon · Hawk · Wildlife
          </span>
          <span className="rounded border border-orange-400/38 bg-orange-500/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-orange-200">
            VIDEO
          </span>
        </div>
      </div>

      {/* Bottom Title & Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="text-[clamp(15px,4vw,20.5px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-amber-100">
          {project.title}
        </h2>
        <p className="text-[clamp(11px,2.9vw,13.5px)] leading-relaxed text-slate-300/82">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
