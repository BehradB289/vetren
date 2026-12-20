import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface QuailLifeCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Quail Life ("آشنایی با زندگی بلدرچین") Kindergarten Featured Bento Card.
 * Deep Forest-Umber Obsidian, Warm Wheat Amber & Meadow Emerald aesthetic,
 * 100% isolated from the site's Light/Dark & orange switcher. Pure inline SVG + GPU transforms.
 */
export function QuailLifeCard({ project, onOpen }: QuailLifeCardProps) {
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
      data-testid="quail-life-bento-card"
      data-project-theme={project.theme?.id ?? 'quail-meadow-warm'}
      data-cursor-accent={project.theme?.primaryHex ?? '#34D399'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-emerald-400/24 bg-gradient-to-b from-[#0E130D] via-[#0A0E0B] to-[#060907] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(5,9,6,0.56)] transition-all duration-300 hover:border-emerald-400/54 hover:shadow-[0_20px_54px_rgba(5,9,6,0.68),0_0_40px_rgba(52,211,153,0.18),0_0_26px_rgba(251,191,36,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/75 cursor-pointer"
    >
      {/* Subtle Meadow Botanical Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-38 transition-opacity duration-300 group-hover:opacity-70"
        style={{
          backgroundImage:
            'radial-gradient(rgba(52, 211, 153, 0.14) 1px, transparent 1px), radial-gradient(rgba(251, 191, 36, 0.12) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          backgroundPosition: '0 0, 12px 12px',
          maskImage:
            'radial-gradient(ellipse 80% 76% at 50% 48%, black 24%, transparent 96%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 76% at 50% 48%, black 24%, transparent 96%)',
        }}
      />

      {/* Top-Edge Signature Rim (Meadow Emerald -> Warm Wheat -> Sage) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
          isHovered ? 'animate-mitrax-aurora opacity-100' : 'opacity-85'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 3%, #34D399 26%, #FBBF24 54%, #6EE7B7 82%, transparent 97%)',
        }}
      />

      {/* Soft Upper Meadow-Wheat Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[88%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.94 : 0.6,
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(52, 211, 153, 0.16) 0%, rgba(251, 191, 36, 0.1) 52%, transparent 74%)',
        }}
      />

      {/* Symmetrical Nature Micro-Tags Revealed on Hover / Touch-Hold */}
      <div aria-hidden="true" className="pointer-events-none">
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.94 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] right-6 rounded border border-emerald-400/42 bg-emerald-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-emerald-200"
        >
          QUAIL
        </motion.span>
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.92 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-6 rounded border border-amber-300/42 bg-amber-400/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-amber-200"
        >
          HABITAT
        </motion.span>
      </div>

      {/* Top Row: Category + Kindergarten Badge + Expand Arrow */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-emerald-400/38 bg-emerald-500/16 px-3 py-1 text-xs font-semibold text-emerald-100 shadow-[0_0_16px_rgba(52,211,153,0.2)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-amber-300/34 bg-amber-400/12 px-2.5 py-1 text-[11px] font-medium text-amber-200 whitespace-nowrap">
              {project.badgeLabel}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-emerald-400/52 group-hover:bg-emerald-500/16 group-hover:text-emerald-100 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Minimalist Quail Bird, Speckled Egg & Meadow Leaves SVG */}
      <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 264 126"
          className="h-[112px] sm:h-[124px] w-full max-w-[264px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="ql-halo" cx="50%" cy="54%" r="52%">
              <stop offset="0%" stopColor="#34D399" stopOpacity="0.22" />
              <stop offset="56%" stopColor="#FBBF24" stopOpacity="0.11" />
              <stop offset="100%" stopColor="#0A0E0B" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ql-bird" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="55%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#34D399" />
            </linearGradient>
          </defs>

          <ellipse cx="132" cy="66" rx="94" ry="48" fill="url(#ql-halo)" />

          {/* Meadow Baseline */}
          <line
            x1="44"
            y1="104"
            x2="220"
            y2="104"
            stroke="rgba(52, 211, 153, 0.34)"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />

          {/* Left Botanical Grass Blades */}
          <g fill="none" stroke="#34D399" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.72">
            <path d="M 64 104 Q 58 86, 52 74" />
            <path d="M 70 104 Q 72 88, 78 78" />
          </g>

          {/* Geometric Quail Silhouette */}
          <g
            style={{
              transformOrigin: '120px 72px',
              transform: isHovered ? 'translateY(-3px) scale(1.03)' : 'translateY(0px) scale(1)',
              transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Rounded Plump Quail Body */}
            <path
              d="M 88 86 C 84 62, 102 48, 126 52 C 140 54, 148 44, 150 36 C 154 32, 162 34, 162 42 C 162 49, 155 54, 152 60 C 156 76, 142 94, 114 94 C 100 94, 91 91, 88 86 Z"
              fill="#111710"
              stroke="url(#ql-bird)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Signature Quail Plume Crest */}
            <path
              d="M 155 34 C 157 25, 165 22, 168 26"
              fill="none"
              stroke="#FBBF24"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <circle cx="168" cy="26" r="2.2" fill="#FDE68A" />
            {/* Beak & Bright Eye */}
            <path d="M 162 40 L 170 43 L 162 46" fill="#FBBF24" />
            <circle cx="155" cy="40" r="1.8" fill="#FEF3C7" />
            {/* Wing Arc & Feather Accents */}
            <path
              d="M 102 72 C 114 64, 130 66, 140 76"
              fill="none"
              stroke="#34D399"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            {/* Legs */}
            <line x1="115" y1="94" x2="113" y2="104" stroke="#FBBF24" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="127" y1="94" x2="129" y2="104" stroke="#FBBF24" strokeWidth="1.6" strokeLinecap="round" />
          </g>

          {/* Right Side: Signature Speckled Quail Egg in Nest Arc */}
          <g
            style={{
              transformOrigin: '190px 84px',
              transform: isHovered ? 'translateY(-2px)' : 'translateY(0px)',
              transition: 'transform 400ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <path
              d="M 172 98 C 180 105, 200 105, 208 98"
              fill="none"
              stroke="#FBBF24"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M 190 68 C 199 68, 203 82, 202 90 C 201 97, 196 100, 190 100 C 184 100, 179 97, 178 90 C 177 82, 181 68, 190 68 Z"
              fill="#17140D"
              stroke="#FDE68A"
              strokeWidth="1.6"
            />
            {/* Speckle Dots */}
            <circle cx="187" cy="80" r="2" fill="#FBBF24" fillOpacity="0.85" />
            <circle cx="194" cy="86" r="2.4" fill="#34D399" fillOpacity="0.8" />
            <circle cx="186" cy="91" r="1.6" fill="#F59E0B" fillOpacity="0.8" />
          </g>
        </svg>

        {/* Sleek Status Pill */}
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full border border-emerald-400/28 bg-[#0A100B]/92 px-3.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.5)]"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-emerald-400"
            style={{
              boxShadow: isHovered
                ? '0 0 10px rgba(52, 211, 153, 0.95)'
                : '0 0 5px rgba(52, 211, 153, 0.55)',
            }}
          />
          <span className="font-mono text-[10.5px] font-semibold tracking-wide text-slate-200">
            Habitat · Eggs · Life Cycle
          </span>
          <span className="rounded border border-amber-300/38 bg-amber-400/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-amber-200">
            PPTX
          </span>
        </div>
      </div>

      {/* Bottom Title & Fluid Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="text-[clamp(15px,4vw,20.5px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-emerald-100">
          {project.title}
        </h2>
        <p className="text-[clamp(11px,2.9vw,13.5px)] leading-relaxed text-slate-300/82">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
