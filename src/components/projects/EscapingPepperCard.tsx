import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface EscapingPepperCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Escaping Pepper ("فلفل‌های فراری") Kindergarten Featured Bento Card.
 * Deep Water-Slate Obsidian, Fresh Soap-Bubble Cyan & Clean Mint aesthetic,
 * 100% isolated from the site's Light/Dark & orange switcher. Pure inline SVG + GPU transforms.
 */
export function EscapingPepperCard({
  project,
  onOpen,
}: EscapingPepperCardProps) {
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
      data-testid="escaping-pepper-bento-card"
      data-project-theme={project.theme?.id ?? 'pepper-aqua-bubble'}
      data-cursor-accent={project.theme?.primaryHex ?? '#38BDF8'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-sky-400/24 bg-gradient-to-b from-[#06111A] via-[#050C14] to-[#04080E] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(3,9,16,0.56)] transition-all duration-300 hover:border-sky-400/54 hover:shadow-[0_20px_54px_rgba(3,9,16,0.68),0_0_40px_rgba(56,189,248,0.18),0_0_26px_rgba(45,212,191,0.15)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/75 cursor-pointer"
    >
      {/* Subtle Clean Water Surface Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-38 transition-opacity duration-300 group-hover:opacity-70"
        style={{
          backgroundImage:
            'linear-gradient(rgba(56, 189, 248, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(45, 212, 191, 0.07) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          maskImage:
            'radial-gradient(ellipse 80% 76% at 50% 48%, black 24%, transparent 96%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 76% at 50% 48%, black 24%, transparent 96%)',
        }}
      />

      {/* Top-Edge Signature Rim (Soap Cyan -> Clean Mint -> Ice Sky) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
          isHovered ? 'animate-mitrax-aurora opacity-100' : 'opacity-85'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 3%, #38BDF8 26%, #2DD4BF 54%, #7DD3FC 82%, transparent 97%)',
        }}
      />

      {/* Soft Upper Aqua-Bubble Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[88%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.94 : 0.6,
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(56, 189, 248, 0.17) 0%, rgba(45, 212, 191, 0.11) 52%, transparent 74%)',
        }}
      />

      {/* Symmetrical Lab Micro-Tags Revealed on Hover / Touch-Hold */}
      <div aria-hidden="true" className="pointer-events-none">
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.94 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] right-6 rounded border border-sky-400/42 bg-sky-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-sky-200"
        >
          LAB DEMO
        </motion.span>
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.92 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-6 rounded border border-teal-300/42 bg-teal-400/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-teal-200"
        >
          HYGIENE
        </motion.span>
      </div>

      {/* Top Row: Category + Kindergarten Badge + Expand Arrow */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-sky-400/38 bg-sky-500/16 px-3 py-1 text-xs font-semibold text-sky-100 shadow-[0_0_16px_rgba(56,189,248,0.2)] whitespace-nowrap">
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
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-sky-400/52 group-hover:bg-sky-500/16 group-hover:text-sky-100 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Top-Down Water Bowl, Soap Ripple & Outward-Scattering Pepper Specks SVG */}
      <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 264 126"
          className="h-[112px] sm:h-[124px] w-full max-w-[264px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="ep-halo" cx="50%" cy="54%" r="52%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.24" />
              <stop offset="56%" stopColor="#2DD4BF" stopOpacity="0.11" />
              <stop offset="100%" stopColor="#050C14" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="ep-bowl" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.22" />
              <stop offset="65%" stopColor="#0E2538" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#07131E" stopOpacity="0.96" />
            </radialGradient>
          </defs>

          <ellipse cx="132" cy="64" rx="92" ry="48" fill="url(#ep-halo)" />

          {/* Outer Water Bowl Rim */}
          <circle
            cx="132"
            cy="63"
            r="46"
            fill="url(#ep-bowl)"
            stroke="rgba(56, 189, 248, 0.52)"
            strokeWidth="1.8"
          />

          {/* Expanding Soap-Drop Ripples */}
          <g
            fill="none"
            style={{
              transformOrigin: '132px 63px',
              transform: isHovered ? 'scale(1.12)' : 'scale(1)',
              transition: 'transform 460ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <circle
              cx="132"
              cy="63"
              r="14"
              stroke="#2DD4BF"
              strokeWidth="1.5"
              strokeOpacity="0.9"
            />
            <circle
              cx="132"
              cy="63"
              r="26"
              stroke="#38BDF8"
              strokeWidth="1.3"
              strokeDasharray="4 4"
              strokeOpacity="0.72"
            />
          </g>

          {/* Center Soap Droplet */}
          <path
            d="M 132 54 C 132 54, 138 61.5, 138 64.5 A 6 6 0 0 1 126 64.5 C 126 61.5, 132 54, 132 54 Z"
            fill="#5EEAD4"
          />

          {/* Pepper Particles Scattering Outward to Bowl Rim */}
          <g
            style={{
              transformOrigin: '132px 63px',
              transform: isHovered ? 'scale(1.09)' : 'scale(1)',
              transition: 'transform 460ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <circle cx="96" cy="48" r="2.6" fill="#FDE68A" />
            <circle cx="101" cy="36" r="2" fill="#E2E8F0" />
            <circle cx="122" cy="24" r="2.5" fill="#FDE68A" />
            <circle cx="145" cy="25" r="2.2" fill="#CBD5E1" />
            <circle cx="164" cy="38" r="2.6" fill="#FDE68A" />
            <circle cx="171" cy="57" r="2.2" fill="#E2E8F0" />
            <circle cx="168" cy="79" r="2.5" fill="#FDE68A" />
            <circle cx="152" cy="96" r="2" fill="#CBD5E1" />
            <circle cx="131" cy="102" r="2.6" fill="#FDE68A" />
            <circle cx="108" cy="95" r="2.2" fill="#E2E8F0" />
            <circle cx="94" cy="78" r="2.5" fill="#FDE68A" />
            <circle cx="92" cy="61" r="2" fill="#CBD5E1" />
          </g>

          {/* Delicate Soap Bubbles Floating Outside Bowl */}
          <circle cx="66" cy="42" r="4.5" fill="none" stroke="rgba(125, 211, 252, 0.65)" strokeWidth="1.2" />
          <circle cx="198" cy="40" r="5.5" fill="none" stroke="rgba(94, 234, 212, 0.65)" strokeWidth="1.2" />
          <circle cx="204" cy="84" r="3.5" fill="none" stroke="rgba(125, 211, 252, 0.55)" strokeWidth="1.2" />
        </svg>

        {/* Sleek Status Pill */}
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full border border-sky-400/28 bg-[#061019]/92 px-3.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.5)]"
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
            Water · Soap · Surface Tension
          </span>
          <span className="rounded border border-sky-400/38 bg-sky-500/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-sky-200">
            VIDEO
          </span>
        </div>
      </div>

      {/* Bottom Title & Fluid Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="text-[clamp(15px,4vw,20.5px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-sky-100">
          {project.title}
        </h2>
        <p className="text-[clamp(11px,2.9vw,13.5px)] leading-relaxed text-slate-300/82">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
