import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface NuclearClubCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Nuclear Science & Technology Club ("انجمن علوم و فنون هسته‌ای") Featured Bento Card.
 * Minimalist Carbon Graphite & Atomic Gold aesthetic, 100% isolated from the site's
 * Light/Dark & orange switcher. Pure inline SVG + GPU-composited transforms.
 */
export function NuclearClubCard({ project, onOpen }: NuclearClubCardProps) {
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
      data-testid="nuclear-club-bento-card"
      data-project-theme={project.theme?.id ?? 'nuclear-atomic-gold'}
      data-cursor-accent={project.theme?.primaryHex ?? '#FACC15'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-yellow-400/20 bg-gradient-to-b from-[#17150B] via-[#0F0E08] to-[#070704] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(14,12,4,0.28)] transition-all duration-300 hover:border-yellow-400/50 hover:shadow-[0_20px_54px_rgba(14,12,4,0.42),0_0_38px_rgba(234,179,8,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400/75 cursor-pointer"
    >
      {/* Clean Subtle Atomic Dot Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45 transition-opacity duration-300 group-hover:opacity-75"
        style={{
          backgroundImage:
            'radial-gradient(rgba(250, 204, 21, 0.16) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
          maskImage:
            'radial-gradient(ellipse 80% 78% at 50% 45%, black 30%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 78% at 50% 45%, black 30%, transparent 100%)',
        }}
      />

      {/* Top-Edge Atomic Gold Rim */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
          isHovered ? 'animate-mitrax-aurora opacity-100' : 'opacity-82'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 3%, #CA8A04 24%, #FACC15 50%, #FDE047 76%, transparent 97%)',
        }}
      />

      {/* Soft Upper Atomic Gold Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[86%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.92 : 0.58,
          background:
            'radial-gradient(ellipse at 50% 28%, rgba(250, 204, 21, 0.15) 0%, rgba(234, 179, 8, 0.06) 48%, transparent 74%)',
        }}
      />

      {/* Subtle PDF Tag Revealed Only on Hover / Touch-Hold */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{
          opacity: isHovered ? 0.9 : 0,
          y: isHovered ? 0 : 6,
        }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        dir="ltr"
        className="pointer-events-none absolute top-[23%] left-6 rounded border border-yellow-400/40 bg-yellow-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-yellow-200"
      >
        PDF
      </motion.span>

      {/* Top Row: Category + Nuclear Badge + Expand Arrow */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-yellow-400/35 bg-yellow-500/14 px-3 py-1 text-xs font-semibold text-yellow-200 shadow-[0_0_16px_rgba(234,179,8,0.16)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-amber-300/30 bg-amber-400/10 px-2.5 py-1 text-[11px] font-medium text-amber-200 whitespace-nowrap">
              {project.badgeLabel}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-yellow-400/50 group-hover:bg-yellow-500/16 group-hover:text-yellow-100 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Minimalist Bohr Atomic Orbitals SVG */}
      <div className="relative z-10 my-3 flex flex-1 items-center justify-center">
        <svg
          viewBox="0 0 220 150"
          className="h-[132px] sm:h-[146px] w-full max-w-[220px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="nc-nucleus-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.82" />
              <stop offset="45%" stopColor="#FACC15" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#CA8A04" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="nc-core" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FEF9C3" />
              <stop offset="60%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#B45309" />
            </radialGradient>
          </defs>

          {/* Soft Nucleus Halo */}
          <circle
            cx="110"
            cy="75"
            r={isHovered ? '34' : '26'}
            fill="url(#nc-nucleus-glow)"
            style={{
              opacity: isHovered ? 0.95 : 0.65,
              transition: 'opacity 420ms ease',
            }}
          />

          {/* Orbital Rings Assembly (Smooth GPU Rotation on Hover / Touch-Hold) */}
          <g
            style={{
              transformOrigin: '110px 75px',
              transform: isHovered ? 'rotate(24deg) scale(1.04)' : 'rotate(0deg) scale(1)',
              transition: 'transform 620ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Orbit 1 */}
            <ellipse
              cx="110"
              cy="75"
              rx="62"
              ry="22"
              fill="none"
              stroke={isHovered ? 'rgba(250, 204, 21, 0.72)' : 'rgba(253, 224, 71, 0.38)'}
              strokeWidth="1.5"
              className="transition-colors duration-300"
            />
            {/* Orbit 2 (60 deg) */}
            <ellipse
              cx="110"
              cy="75"
              rx="62"
              ry="22"
              transform="rotate(60 110 75)"
              fill="none"
              stroke={isHovered ? 'rgba(253, 224, 71, 0.62)' : 'rgba(253, 224, 71, 0.32)'}
              strokeWidth="1.5"
              className="transition-colors duration-300"
            />
            {/* Orbit 3 (-60 deg) */}
            <ellipse
              cx="110"
              cy="75"
              rx="62"
              ry="22"
              transform="rotate(-60 110 75)"
              fill="none"
              stroke={isHovered ? 'rgba(250, 204, 21, 0.66)' : 'rgba(253, 224, 71, 0.32)'}
              strokeWidth="1.5"
              className="transition-colors duration-300"
            />

            {/* 3 Minimalist Electrons on Orbit Vertices */}
            <circle cx="172" cy="75" r="3.4" fill="#FEF08A" />
            <circle cx="79" cy="21" r="3.2" fill="#FACC15" />
            <circle cx="79" cy="129" r="3.2" fill="#FDE047" />
          </g>

          {/* Crisp Central Nucleus */}
          <circle
            cx="110"
            cy="75"
            r="9"
            fill="url(#nc-core)"
            stroke="rgba(254, 249, 195, 0.85)"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      {/* Bottom Title & Single-Line Fluid Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="whitespace-nowrap text-[clamp(14.5px,4.2vw,22px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-yellow-100">
          {project.title}
        </h2>
        <p className="whitespace-nowrap text-[clamp(10.5px,3vw,14px)] leading-relaxed text-yellow-100/70">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
