import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface CipherLabProCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * CipherLab Pro Featured Bento Card.
 * Deep Cryptographic Obsidian, Cipher Emerald & Quantum Cyan aesthetic,
 * 100% isolated from the site's Light/Dark & orange switcher. Pure inline SVG + GPU transforms.
 */
export function CipherLabProCard({ project, onOpen }: CipherLabProCardProps) {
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
      data-testid="cipherlab-pro-bento-card"
      data-project-theme={project.theme?.id ?? 'cipherlab-matrix-emerald'}
      data-cursor-accent={project.theme?.primaryHex ?? '#10B981'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-emerald-400/24 bg-gradient-to-b from-[#05120F] via-[#050C0D] to-[#030709] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(2,10,9,0.58)] transition-all duration-300 hover:border-emerald-400/54 hover:shadow-[0_20px_54px_rgba(2,10,9,0.7),0_0_40px_rgba(16,185,129,0.18),0_0_26px_rgba(6,182,212,0.15)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/75 cursor-pointer"
    >
      {/* Subtle Cryptographic Matrix Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-38 transition-opacity duration-300 group-hover:opacity-72"
        style={{
          backgroundImage:
            'linear-gradient(rgba(16, 185, 129, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.08) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          maskImage:
            'radial-gradient(ellipse 80% 76% at 50% 48%, black 24%, transparent 96%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 76% at 50% 48%, black 24%, transparent 96%)',
        }}
      />

      {/* Top-Edge Signature Rim (Cipher Emerald -> Quantum Cyan -> Mint) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
          isHovered ? 'animate-mitrax-aurora opacity-100' : 'opacity-85'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 3%, #10B981 26%, #06B6D4 54%, #6EE7B7 82%, transparent 97%)',
        }}
      />

      {/* Soft Upper Cipher Emerald Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[88%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.94 : 0.6,
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(16, 185, 129, 0.17) 0%, rgba(6, 182, 212, 0.11) 52%, transparent 74%)',
        }}
      />

      {/* Symmetrical Crypto HUD Micro-Tags Revealed on Hover / Touch-Hold */}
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
          CRYPTO
        </motion.span>
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.92 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-6 rounded border border-cyan-400/42 bg-cyan-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-cyan-200"
        >
          AES · XOR
        </motion.span>
      </div>

      {/* Top Row: Category + Security Badge + Expand Arrow */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-emerald-400/38 bg-emerald-500/16 px-3 py-1 text-xs font-semibold text-emerald-100 shadow-[0_0_16px_rgba(16,185,129,0.2)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-cyan-400/34 bg-cyan-500/12 px-2.5 py-1 text-[11px] font-medium text-cyan-200 whitespace-nowrap">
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

      {/* Centerpiece: Cryptographic Shield, Lock & Hex/XOR Module SVG */}
      <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 264 126"
          className="h-[112px] sm:h-[124px] w-full max-w-[264px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="cl-halo" cx="50%" cy="54%" r="52%">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.24" />
              <stop offset="56%" stopColor="#06B6D4" stopOpacity="0.11" />
              <stop offset="100%" stopColor="#050C0D" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="cl-shield" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="55%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
          </defs>

          <ellipse cx="132" cy="64" rx="94" ry="48" fill="url(#cl-halo)" />

          {/* Left & Right Hex Cipher Nodes */}
          <g
            fontFamily="monospace"
            fontSize="8.5"
            fontWeight="700"
            style={{
              transformOrigin: '132px 64px',
              transform: isHovered ? 'scale(1.03)' : 'scale(1)',
              transition: 'transform 400ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <line x1="76" y1="64" x2="96" y2="64" stroke="rgba(16, 185, 129, 0.45)" strokeWidth="1.2" strokeDasharray="3 3" />
            <rect x="34" y="50" width="42" height="28" rx="7" fill="#071614" stroke="rgba(16, 185, 129, 0.5)" strokeWidth="1.2" />
            <text x="55" y="67" textAnchor="middle" fill="#6EE7B7">0xAF</text>

            <line x1="168" y1="64" x2="188" y2="64" stroke="rgba(6, 182, 212, 0.45)" strokeWidth="1.2" strokeDasharray="3 3" />
            <rect x="188" y="50" width="42" height="28" rx="7" fill="#07151A" stroke="rgba(6, 182, 212, 0.5)" strokeWidth="1.2" />
            <text x="209" y="67" textAnchor="middle" fill="#67E8F9">SHA</text>
          </g>

          {/* Central Hexagonal Cryptographic Shield + Lock */}
          <g
            style={{
              transformOrigin: '132px 63px',
              transform: isHovered ? 'scale(1.05)' : 'scale(1)',
              transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <path
              d="M 132 22 L 166 38 L 166 68 C 166 88, 150 100, 132 106 C 114 100, 98 88, 98 68 L 98 38 Z"
              fill="#071413"
              stroke="url(#cl-shield)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Padlock Shackle */}
            <path
              d="M 122 57 L 122 50 A 10 10 0 0 1 142 50 L 142 57"
              fill="none"
              stroke="#67E8F9"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Padlock Body */}
            <rect
              x="116"
              y="57"
              width="32"
              height="24"
              rx="5"
              fill="#0C2420"
              stroke="#34D399"
              strokeWidth="1.6"
            />
            {/* Keyhole */}
            <circle cx="132" cy="67" r="3" fill="#6EE7B7" />
            <line x1="132" y1="69" x2="132" y2="75" stroke="#6EE7B7" strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>

        {/* Sleek Status Pill */}
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full border border-emerald-400/28 bg-[#05110E]/92 px-3.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.5)]"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-emerald-400"
            style={{
              boxShadow: isHovered
                ? '0 0 10px rgba(16, 185, 129, 0.95)'
                : '0 0 5px rgba(16, 185, 129, 0.55)',
            }}
          />
          <span className="font-mono text-[10.5px] font-semibold tracking-wide text-slate-200">
            AES · XOR · Hex · Hash
          </span>
          <span className="rounded border border-cyan-400/38 bg-cyan-500/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-cyan-200">
            PHOTO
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
