import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface SmartPeriodicTableCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Smart Periodic Table App ("اپلیکیشن هوشمند جدول تناوبی") Featured Bento Card.
 * Deep Chemistry Obsidian, Electric Teal, Sky-Cyan & Element Amber aesthetic,
 * 100% isolated from the site's Light/Dark & orange switcher. Pure inline SVG + GPU transforms.
 */
export function SmartPeriodicTableCard({
  project,
  onOpen,
}: SmartPeriodicTableCardProps) {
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
      data-testid="smart-periodic-table-bento-card"
      data-project-theme={project.theme?.id ?? 'periodic-teal-cyan'}
      data-cursor-accent={project.theme?.primaryHex ?? '#14B8A6'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-teal-400/24 bg-gradient-to-b from-[#07111A] via-[#060C14] to-[#04070D] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(3,9,16,0.56)] transition-all duration-300 hover:border-teal-400/54 hover:shadow-[0_20px_54px_rgba(3,9,16,0.68),0_0_40px_rgba(20,184,166,0.18),0_0_26px_rgba(56,189,248,0.15)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400/75 cursor-pointer"
    >
      {/* Subtle Periodic Matrix Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40 transition-opacity duration-300 group-hover:opacity-74"
        style={{
          backgroundImage:
            'linear-gradient(rgba(20, 184, 166, 0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.08) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
          maskImage:
            'radial-gradient(ellipse 80% 76% at 50% 48%, black 24%, transparent 96%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 76% at 50% 48%, black 24%, transparent 96%)',
        }}
      />

      {/* Top-Edge Signature Rim (Electric Teal -> Sky Cyan -> Element Amber) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
          isHovered ? 'animate-mitrax-aurora opacity-100' : 'opacity-85'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 3%, #14B8A6 25%, #38BDF8 54%, #F59E0B 82%, transparent 97%)',
        }}
      />

      {/* Soft Upper Aqua-Cyan Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[88%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.94 : 0.6,
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(20, 184, 166, 0.17) 0%, rgba(56, 189, 248, 0.11) 52%, transparent 74%)',
        }}
      />

      {/* Symmetrical Chemistry HUD Micro-Tags Revealed on Hover / Touch-Hold */}
      <div aria-hidden="true" className="pointer-events-none">
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.94 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] right-6 rounded border border-teal-400/42 bg-teal-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-teal-200"
        >
          PERIODIC
        </motion.span>
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.92 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-6 rounded border border-sky-400/42 bg-sky-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-sky-200"
        >
          ATOMIC
        </motion.span>
      </div>

      {/* Top Row: Category + App Badge + Expand Arrow */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-teal-400/38 bg-teal-500/16 px-3 py-1 text-xs font-semibold text-teal-100 shadow-[0_0_16px_rgba(20,184,166,0.2)] whitespace-nowrap">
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
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-teal-400/52 group-hover:bg-teal-500/16 group-hover:text-teal-100 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Crisp 4-Tile Periodic Element Showcase SVG */}
      <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 264 126"
          className="h-[112px] sm:h-[124px] w-full max-w-[264px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="pt-halo" cx="50%" cy="54%" r="52%">
              <stop offset="0%" stopColor="#14B8A6" stopOpacity="0.22" />
              <stop offset="56%" stopColor="#38BDF8" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#060C14" stopOpacity="0" />
            </radialGradient>
          </defs>

          <ellipse cx="132" cy="64" rx="96" ry="48" fill="url(#pt-halo)" />

          {/* Subtle Orbital Arc Behind Tiles */}
          <ellipse
            cx="132"
            cy="64"
            rx="102"
            ry="28"
            fill="none"
            stroke="rgba(56, 189, 248, 0.22)"
            strokeWidth="1.1"
            strokeDasharray="4 4"
            transform="rotate(-8 132 64)"
          />

          {/* Element Tile 1: 1 H (Teal) */}
          <g
            style={{
              transformOrigin: '48px 66px',
              transform: isHovered ? 'translateY(-3px)' : 'translateY(0px)',
              transition: 'transform 360ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <rect
              x="26"
              y="40"
              width="44"
              height="52"
              rx="10"
              fill="#08161E"
              stroke="rgba(20, 184, 166, 0.62)"
              strokeWidth="1.5"
            />
            <text
              x="34"
              y="54"
              fill="#5EEAD4"
              fontSize="9"
              fontFamily="monospace"
              fontWeight="700"
            >
              1
            </text>
            <text
              x="48"
              y="74"
              textAnchor="middle"
              fill="#F0FDFA"
              fontSize="19"
              fontFamily="sans-serif"
              fontWeight="800"
            >
              H
            </text>
            <text
              x="48"
              y="85"
              textAnchor="middle"
              fill="#99F6E4"
              fontSize="7"
              fontFamily="monospace"
              opacity="0.8"
            >
              1.008
            </text>
          </g>

          {/* Element Tile 2: 6 C (Sky-Cyan — Elevated Hero Tile) */}
          <g
            style={{
              transformOrigin: '104px 60px',
              transform: isHovered ? 'translateY(-5px) scale(1.03)' : 'translateY(0px) scale(1)',
              transition: 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <rect
              x="80"
              y="31"
              width="48"
              height="58"
              rx="11"
              fill="#0A1B2A"
              stroke="#38BDF8"
              strokeWidth="1.8"
            />
            <text
              x="89"
              y="46"
              fill="#7DD3FC"
              fontSize="9.5"
              fontFamily="monospace"
              fontWeight="700"
            >
              6
            </text>
            <text
              x="104"
              y="69"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="22"
              fontFamily="sans-serif"
              fontWeight="800"
            >
              C
            </text>
            <text
              x="104"
              y="81"
              textAnchor="middle"
              fill="#BAE6FD"
              fontSize="7.5"
              fontFamily="monospace"
              opacity="0.85"
            >
              12.011
            </text>
          </g>

          {/* Element Tile 3: 8 O (Teal-Emerald) */}
          <g
            style={{
              transformOrigin: '160px 64px',
              transform: isHovered ? 'translateY(-4px)' : 'translateY(0px)',
              transition: 'transform 400ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <rect
              x="138"
              y="36"
              width="46"
              height="54"
              rx="10"
              fill="#08191D"
              stroke="#14B8A6"
              strokeWidth="1.6"
            />
            <text
              x="146"
              y="50"
              fill="#5EEAD4"
              fontSize="9"
              fontFamily="monospace"
              fontWeight="700"
            >
              8
            </text>
            <text
              x="161"
              y="72"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="20"
              fontFamily="sans-serif"
              fontWeight="800"
            >
              O
            </text>
            <text
              x="161"
              y="83"
              textAnchor="middle"
              fill="#99F6E4"
              fontSize="7"
              fontFamily="monospace"
              opacity="0.82"
            >
              15.999
            </text>
          </g>

          {/* Element Tile 4: 79 Au (Amber Gold) */}
          <g
            style={{
              transformOrigin: '216px 66px',
              transform: isHovered ? 'translateY(-3px)' : 'translateY(0px)',
              transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <rect
              x="194"
              y="40"
              width="44"
              height="52"
              rx="10"
              fill="#19130A"
              stroke="rgba(245, 158, 11, 0.65)"
              strokeWidth="1.5"
            />
            <text
              x="202"
              y="54"
              fill="#FCD34D"
              fontSize="9"
              fontFamily="monospace"
              fontWeight="700"
            >
              79
            </text>
            <text
              x="216"
              y="74"
              textAnchor="middle"
              fill="#FEF3C7"
              fontSize="18"
              fontFamily="sans-serif"
              fontWeight="800"
            >
              Au
            </text>
            <text
              x="216"
              y="85"
              textAnchor="middle"
              fill="#FDE68A"
              fontSize="7"
              fontFamily="monospace"
              opacity="0.82"
            >
              196.97
            </text>
          </g>
        </svg>

        {/* Sleek Periodic App Status Pill */}
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full border border-teal-400/28 bg-[#060E16]/92 px-3.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.5)]"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-teal-400"
            style={{
              boxShadow: isHovered
                ? '0 0 10px rgba(20, 184, 166, 0.95)'
                : '0 0 5px rgba(20, 184, 166, 0.55)',
            }}
          />
          <span className="font-mono text-[10.5px] font-semibold tracking-wide text-slate-200">
            118 Elements · Interactive
          </span>
          <span className="rounded border border-sky-400/38 bg-sky-500/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-sky-200">
            VIDEO
          </span>
        </div>
      </div>

      {/* Bottom Title & Fluid Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="text-[clamp(15px,4vw,20.5px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-teal-100">
          {project.title}
        </h2>
        <p className="text-[clamp(11px,2.9vw,13.5px)] leading-relaxed text-slate-300/82">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
