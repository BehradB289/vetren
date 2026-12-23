import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface PneumaticCraneKidsCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Pneumatic Syringe Crane ("دست‌ساخته علمی — جرثقیل بادی") Kindergarten Bento Card.
 * Deep Slate-Steel, Construction Amber & Pneumatic Sky aesthetic,
 * 100% isolated from the site's Light/Dark & orange switcher.
 */
export function PneumaticCraneKidsCard({
  project,
  onOpen,
}: PneumaticCraneKidsCardProps) {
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
      data-testid="pneumatic-crane-kids-bento-card"
      data-project-theme={project.theme?.id ?? 'crane-industrial-amber'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-amber-400/24 bg-gradient-to-b from-[#11131B] via-[#0B0D14] to-[#06070B] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(4,6,12,0.58)] transition-all duration-300 hover:border-amber-400/54 hover:shadow-[0_20px_54px_rgba(4,6,12,0.7),0_0_40px_rgba(245,158,11,0.18),0_0_26px_rgba(56,189,248,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75 cursor-pointer"
    >
      {/* Engineering Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-38 transition-opacity duration-300 group-hover:opacity-72"
        style={{
          backgroundImage:
            'linear-gradient(rgba(245, 158, 11, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.07) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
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
            'linear-gradient(90deg, transparent 3%, #F59E0B 26%, #38BDF8 56%, #FDE68A 82%, transparent 97%)',
        }}
      />

      {/* Upper Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[88%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.94 : 0.6,
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(245, 158, 11, 0.16) 0%, rgba(56, 189, 248, 0.1) 52%, transparent 74%)',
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
          PNEUMATIC
        </motion.span>
        <motion.span
          initial={false}
          animate={{ opacity: isHovered ? 0.92 : 0, y: isHovered ? 0 : 6 }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-6 rounded border border-sky-400/42 bg-sky-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-sky-200"
        >
          AIR FORCE
        </motion.span>
      </div>

      {/* Top Row */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-amber-400/38 bg-amber-500/16 px-3 py-1 text-xs font-semibold text-amber-100 shadow-[0_0_16px_rgba(245,158,11,0.2)] whitespace-nowrap">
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
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-amber-400/52 group-hover:bg-amber-500/16 group-hover:text-amber-100 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Pneumatic Syringe-Powered Cardboard Crane SVG */}
      <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 264 126"
          className="h-[112px] sm:h-[124px] w-full max-w-[264px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="crn-halo" cx="50%" cy="54%" r="52%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.2" />
              <stop offset="56%" stopColor="#38BDF8" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#0B0D14" stopOpacity="0" />
            </radialGradient>
          </defs>

          <ellipse cx="132" cy="66" rx="96" ry="46" fill="url(#crn-halo)" />

          {/* Cardboard Base & Crane Tower */}
          <rect x="66" y="94" width="64" height="10" rx="3" fill="#1E2433" stroke="#F59E0B" strokeWidth="1.6" />
          <rect x="88" y="48" width="16" height="46" rx="2" fill="#161A26" stroke="#F59E0B" strokeWidth="1.6" />

          {/* Pneumatic Syringe Air Piston + Tube */}
          <path
            d="M 104 82 Q 134 94 156 84"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2"
            strokeDasharray="3 2"
          />
          <rect x="156" y="76" width="44" height="14" rx="3" fill="#0B1B28" stroke="#38BDF8" strokeWidth="1.6" />
          <line x1="200" y1="83" x2="216" y2="83" stroke="#7DD3FC" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="216" y1="77" x2="216" y2="89" stroke="#7DD3FC" strokeWidth="2.4" strokeLinecap="round" />

          {/* Articulated Crane Boom Lifting Hook */}
          <g
            style={{
              transformOrigin: '96px 52px',
              transform: isHovered ? 'rotate(-8deg)' : 'rotate(0deg)',
              transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <line x1="96" y1="52" x2="186" y2="28" stroke="#FBBF24" strokeWidth="4" strokeLinecap="round" />
            <circle cx="96" cy="52" r="4.5" fill="#0B0D14" stroke="#F59E0B" strokeWidth="2" />
            {/* Syringe Support Strut */}
            <line x1="104" y1="76" x2="138" y2="41" stroke="#38BDF8" strokeWidth="2.4" strokeLinecap="round" />
            {/* Cable & Lifted Box */}
            <line x1="182" y1="29" x2="182" y2="52" stroke="#E2E8F0" strokeWidth="1.6" />
            <rect x="171" y="52" width="22" height="16" rx="3" fill="rgba(245, 158, 11, 0.25)" stroke="#FBBF24" strokeWidth="1.5" />
          </g>
        </svg>

        {/* Sleek Status Pill */}
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full border border-amber-400/28 bg-[#0D1019]/92 px-3.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.5)]"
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
            Syringe · Air Pressure · Crane
          </span>
          <span className="rounded border border-sky-400/38 bg-sky-500/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-sky-200">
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
