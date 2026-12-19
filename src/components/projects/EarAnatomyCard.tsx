import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface EarAnatomyCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Ear Anatomy ("آناتومی گوش") Featured Bento Card.
 * Acoustic Plum-Slate, Harmonic Violet & Warm Peach-Coral aesthetic, 100% isolated
 * from the site's Light/Dark & orange switcher. Pure inline SVG + GPU transforms.
 */
export function EarAnatomyCard({ project, onOpen }: EarAnatomyCardProps) {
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
      data-testid="ear-anatomy-bento-card"
      data-project-theme={project.theme?.id ?? 'ear-acoustic-violet'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-orange-300/22 bg-gradient-to-b from-[#160D1E] via-[#0E0814] to-[#07040B] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(7,4,12,0.36)] transition-all duration-300 hover:border-orange-300/52 hover:shadow-[0_20px_54px_rgba(7,4,12,0.52),0_0_40px_rgba(251,146,60,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300/75 cursor-pointer"
    >
      {/* Subtle Acoustic Concentric Ripple Field */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45 transition-opacity duration-300 group-hover:opacity-80"
        style={{
          backgroundImage:
            'repeating-radial-gradient(circle at 50% 48%, rgba(192, 132, 252, 0.12) 0px, rgba(192, 132, 252, 0.12) 1px, transparent 1px, transparent 22px)',
          maskImage:
            'radial-gradient(ellipse 80% 74% at 50% 48%, black 24%, transparent 96%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 74% at 50% 48%, black 24%, transparent 96%)',
        }}
      />

      {/* Top-Edge Acoustic Spectrum Rim (Harmonic Violet -> Warm Peach-Coral -> Soft Apricot) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
          isHovered ? 'animate-mitrax-aurora opacity-100' : 'opacity-84'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 3%, #C084FC 24%, #FB923C 52%, #FDBA74 78%, transparent 97%)',
        }}
      />

      {/* Soft Upper Acoustic Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[88%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.96 : 0.62,
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(251, 146, 60, 0.16) 0%, rgba(192, 132, 252, 0.11) 50%, transparent 74%)',
        }}
      />

      {/* Symmetrical Acoustic HUD Micro-Tags Revealed on Hover / Touch-Hold */}
      <div aria-hidden="true" className="pointer-events-none">
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.92 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] right-6 rounded border border-orange-300/40 bg-orange-400/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-orange-200"
        >
          20Hz–20kHz
        </motion.span>
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.88 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-6 rounded border border-purple-300/38 bg-purple-400/12 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-purple-200"
        >
          3 SECTIONS
        </motion.span>
      </div>

      {/* Top Row: Category + Anatomy Badge + Expand Arrow */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-orange-300/35 bg-orange-400/14 px-3 py-1 text-xs font-semibold text-orange-100 shadow-[0_0_16px_rgba(251,146,60,0.18)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-purple-300/32 bg-purple-400/12 px-2.5 py-1 text-[11px] font-medium text-purple-200 whitespace-nowrap">
              {project.badgeLabel}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-orange-300/50 group-hover:bg-orange-400/16 group-hover:text-orange-100 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Sound Waves -> Outer Ear / Eardrum -> Spiral Cochlea & Auditory Nerve SVG */}
      <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 264 126"
          className="h-[112px] sm:h-[124px] w-full max-w-[264px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="ea-core-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FB923C" stopOpacity="0.28" />
              <stop offset="55%" stopColor="#C084FC" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#0E0814" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ea-wave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#C084FC" />
              <stop offset="100%" stopColor="#FDBA74" />
            </linearGradient>
            <linearGradient id="ea-pinna" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FED7AA" />
              <stop offset="52%" stopColor="#FB923C" />
              <stop offset="100%" stopColor="#C084FC" />
            </linearGradient>
            <linearGradient id="ea-cochlea" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="55%" stopColor="#FB923C" />
              <stop offset="100%" stopColor="#A855F7" />
            </linearGradient>
          </defs>

          {/* Ambient Center Acoustic Halo */}
          <ellipse cx="132" cy="63" rx="88" ry="48" fill="url(#ea-core-glow)" />

          {/* Left: Incoming Harmonic Sound Wave Arcs */}
          <g
            style={{
              transformOrigin: '44px 63px',
              transform: isHovered ? 'translateX(4px) scale(1.06)' : 'translateX(0px) scale(1)',
              transition: 'transform 460ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <path
              d="M 24 41 A 28 28 0 0 1 24 85"
              fill="none"
              stroke="url(#ea-wave)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeOpacity="0.48"
            />
            <path
              d="M 38 46 A 21 21 0 0 1 38 80"
              fill="none"
              stroke="url(#ea-wave)"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeOpacity="0.72"
            />
            <path
              d="M 52 51 A 14 14 0 0 1 52 75"
              fill="none"
              stroke="#FDBA74"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeOpacity="0.95"
            />
          </g>

          {/* Center-Left: Stylized Outer Ear Pinna & Auditory Canal */}
          <g
            style={{
              transformOrigin: '94px 63px',
              transform: isHovered ? 'scale(1.04)' : 'scale(1)',
              transition: 'transform 460ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Outer Pinna Contour */}
            <path
              d="M 96 27 C 75 27, 66 44, 68 62 C 70 74, 74 79, 77 88 C 80 98, 92 101, 100 94 C 106 89, 105 80, 99 76"
              fill="none"
              stroke="url(#ea-pinna)"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            {/* Inner Antihelix Curve */}
            <path
              d="M 95 38 C 82 39, 77 49, 79 60 C 81 68, 86 72, 92 71"
              fill="none"
              stroke="#FED7AA"
              strokeOpacity="0.7"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            {/* Auditory Canal Tunnel leading to Eardrum */}
            <path
              d="M 92 57 L 130 57 M 92 69 L 130 69"
              stroke="rgba(253, 186, 116, 0.55)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeDasharray="3 3"
            />
          </g>

          {/* Center: Middle Ear Eardrum (Tympanic Membrane) & Ossicles Bridge */}
          <g
            style={{
              transformOrigin: '134px 63px',
              transform: isHovered ? 'scale(1.1)' : 'scale(1)',
              transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <ellipse
              cx="133"
              cy="63"
              rx="5.5"
              ry="13"
              fill="rgba(251, 146, 60, 0.25)"
              stroke="#FDBA74"
              strokeWidth="2"
            />
            {/* Three Stylized Ossicle Nodes (Hammer, Anvil, Stirrup) */}
            <path
              d="M 138 63 L 148 56 L 157 61 L 166 63"
              fill="none"
              stroke="#E9D5FF"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="148" cy="56" r="2.6" fill="#FDBA74" />
            <circle cx="157" cy="61" r="2.4" fill="#C084FC" />
          </g>

          {/* Right: Inner Ear Spiral Cochlea + Auditory Nerve Signal */}
          <g
            style={{
              transformOrigin: '196px 63px',
              transform: isHovered
                ? 'translateX(3px) rotate(6deg) scale(1.06)'
                : 'translateX(0px) rotate(0deg) scale(1)',
              transition: 'transform 520ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Semicircular Balance Canals Accent */}
            <path
              d="M 171 57 C 166 42, 180 32, 189 43"
              fill="none"
              stroke="rgba(192, 132, 252, 0.65)"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M 176 53 C 176 38, 193 34, 196 47"
              fill="none"
              stroke="rgba(253, 186, 116, 0.55)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />

            {/* Golden-Spiral Cochlea */}
            <path
              d="M 167 63 C 168 82, 186 92, 202 86 C 216 80, 220 62, 211 51 C 203 42, 188 44, 184 55 C 181 63, 188 72, 196 71 C 202 70, 204 62, 199 58 C 196 56, 193 58, 194 62"
              fill="none"
              stroke="url(#ea-cochlea)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="195" cy="61" r="2.6" fill="#FEF3C7" />

            {/* Auditory Nerve Pathway to Brain */}
            <path
              d="M 218 63 L 242 56 M 218 66 L 244 66 M 217 69 L 240 76"
              stroke="#C084FC"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeOpacity="0.82"
            />
            <circle cx="244" cy="66" r="2.8" fill="#FB923C" />
            <circle cx="242" cy="56" r="2" fill="#E9D5FF" />
            <circle cx="240" cy="76" r="2" fill="#E9D5FF" />
          </g>
        </svg>

        {/* Sleek Acoustic Pathway Status Pill */}
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full border border-orange-300/26 bg-[#0E0715]/88 px-3.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.45)]"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-orange-400"
            style={{
              boxShadow: isHovered
                ? '0 0 10px rgba(251, 146, 60, 0.95)'
                : '0 0 5px rgba(251, 146, 60, 0.55)',
            }}
          />
          <span className="font-mono text-[10.5px] font-semibold tracking-wide text-slate-200">
            Outer · Middle · Inner
          </span>
          <span className="rounded border border-purple-300/32 bg-purple-400/12 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-purple-200">
            VIDEO
          </span>
        </div>
      </div>

      {/* Bottom Title & Single-Line Fluid Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="whitespace-nowrap text-[clamp(14.5px,4.2vw,22px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-orange-100">
          {project.title}
        </h2>
        <p className="whitespace-nowrap text-[clamp(9.4px,2.52vw,13.5px)] leading-relaxed text-slate-300/80">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
