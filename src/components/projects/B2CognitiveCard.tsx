import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface B2CognitiveCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * B2-Hybrid-Cognitive Flagship Research Bento Card.
 * Self-themed Architectural Systems Blueprint (Deep Graphite + Electric Azure #60A5FA,
 * Platinum Wireframe #E2E8F0 & Emerald Circuit-Breaker OK pulse #34D399),
 * 100% isolated from the main site's Light/Dark & seasonal orange switcher.
 */
export function B2CognitiveCard({ project, onOpen }: B2CognitiveCardProps) {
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
      data-testid="b2-cognitive-bento-card"
      data-project-theme={project.theme?.id ?? 'b2-cognitive-blueprint'}
      data-cursor-accent={project.theme?.primaryHex ?? '#60A5FA'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-blue-400/22 bg-gradient-to-b from-[#0A101D] via-[#070B14] to-[#04060C] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(3,6,14,0.34)] transition-all duration-300 hover:border-blue-400/55 hover:shadow-[0_20px_54px_rgba(3,6,14,0.5),0_0_40px_rgba(96,165,250,0.2),0_0_24px_rgba(52,211,153,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/75 cursor-pointer"
    >
      {/* Orthogonal Architectural Blueprint Line Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45 transition-opacity duration-300 group-hover:opacity-75"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(96, 165, 250, 0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(96, 165, 250, 0.09) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          maskImage:
            'radial-gradient(ellipse 86% 80% at 50% 45%, black 28%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 86% 80% at 50% 45%, black 28%, transparent 100%)',
        }}
      />

      {/* Top-Edge Azure-Platinum-Emerald Fault-Tolerant Rim */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
          isHovered ? 'animate-mitrax-aurora opacity-100' : 'opacity-84'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 2%, #3B82F6 24%, #93C5FD 50%, #34D399 78%, transparent 98%)',
        }}
      />

      {/* Crisp Upper Architectural Blueprint Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-56 w-[90%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.94 : 0.6,
          background:
            'radial-gradient(ellipse at 50% 25%, rgba(96, 165, 250, 0.2) 0%, rgba(52, 211, 153, 0.08) 46%, transparent 74%)',
        }}
      />

      {/* Symmetrical Edge-Cloud Architecture HUD Micro-Tags (Zero Overlap) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.92 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-5 sm:left-6 rounded border border-blue-400/45 bg-blue-500/14 px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-blue-200"
        >
          EDGE-CLOUD
        </motion.span>

        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.92 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] right-5 sm:right-6 rounded border border-emerald-400/45 bg-emerald-500/14 px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-emerald-200"
        >
          100% SYNC
        </motion.span>
      </div>

      {/* Top Row: Category Pill + Research Badge + Expand Arrow */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-blue-400/38 bg-blue-500/14 px-3 py-1 text-xs font-semibold text-blue-100 shadow-[0_0_18px_rgba(96,165,250,0.18)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-emerald-400/35 bg-emerald-500/14 px-2.5 py-1 text-[11px] font-medium text-emerald-200 whitespace-nowrap">
              {project.badgeLabel}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-blue-400/55 group-hover:bg-blue-500/14 group-hover:text-blue-200 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: 3-Layer Edge-Cloud Cognitive Architecture Topology SVG + Status Pill */}
      <div className="relative z-10 my-2.5 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 260 120"
          className="h-[106px] sm:h-[114px] w-full max-w-[260px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="b2c-core-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.48" />
              <stop offset="54%" stopColor="#34D399" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#0A101D" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="b2c-bus-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#34D399" stopOpacity="0.88" />
            </linearGradient>
          </defs>

          {/* Core Architectural Glow */}
          <circle
            cx="130"
            cy="58"
            r={isHovered ? '48' : '36'}
            fill="url(#b2c-core-glow)"
            style={{
              opacity: isHovered ? 0.96 : 0.65,
              transition: 'opacity 400ms ease',
            }}
          />

          {/* Orthogonal Bus Traces Connecting MasterBrain Core to 3 Architectural Layers */}
          <g
            stroke="url(#b2c-bus-grad)"
            strokeWidth={isHovered ? '1.6' : '1.2'}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={isHovered ? 0.92 : 0.56}
            className="transition-opacity duration-300"
          >
            {/* Left Bus -> NLP Cognitive Chunking */}
            <path d="M107 49 L84 36 L68 36" />
            {/* Right Bus -> Vision OCR Precision */}
            <path d="M153 49 L176 36 L192 36" />
            {/* Left-Bottom Bus -> Knowledge Graph */}
            <path d="M107 69 L84 82 L68 82" />
            {/* Right-Bottom Bus -> Edge IndexedDB + CircuitBreaker */}
            <path d="M153 69 L176 82 L192 82" />
          </g>

          {/* Rotating Architectural Telemetry Ring Around Core */}
          <g
            style={{
              transformOrigin: '130px 58px',
              transform: isHovered
                ? 'rotate(30deg) scale(1.07)'
                : 'rotate(0deg) scale(1)',
              transition: 'transform 560ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <circle
              cx="130"
              cy="58"
              r="30"
              fill="none"
              stroke="rgba(147, 197, 253, 0.42)"
              strokeWidth="1.1"
              strokeDasharray="4 4"
            />
          </g>

          {/* Central B2MasterBrain Hexagonal Core */}
          <g
            style={{
              transformOrigin: '130px 58px',
              transform: isHovered ? 'scale(1.06)' : 'scale(1)',
              transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <polygon
              points="130,36 149,47 149,69 130,80 111,69 111,47"
              fill="rgba(59, 130, 246, 0.16)"
              stroke="#93C5FD"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <polygon
              points="130,45 141,51.5 141,64.5 130,71 119,64.5 119,51.5"
              fill="rgba(15, 23, 42, 0.85)"
              stroke="#60A5FA"
              strokeWidth="1.2"
            />
            <circle
              cx="130"
              cy="58"
              r="4.5"
              fill="#E2E8F0"
              stroke="#60A5FA"
              strokeWidth="1.4"
            />
          </g>

          {/* 4 Architectural Subsystem Nodes */}
          {/* Top-Left: NLP */}
          <g>
            <rect
              x="44"
              y="26"
              width="26"
              height="20"
              rx="6"
              fill="rgba(15, 23, 42, 0.9)"
              stroke="#60A5FA"
              strokeWidth="1.2"
            />
            <text
              x="57"
              y="39"
              textAnchor="middle"
              fill="#BFDBFE"
              fontSize="7.5"
              fontFamily="ui-monospace, monospace"
              fontWeight="700"
            >
              NLP
            </text>
          </g>

          {/* Top-Right: OCR */}
          <g>
            <rect
              x="190"
              y="26"
              width="26"
              height="20"
              rx="6"
              fill="rgba(15, 23, 42, 0.9)"
              stroke="#93C5FD"
              strokeWidth="1.2"
            />
            <text
              x="203"
              y="39"
              textAnchor="middle"
              fill="#E0F2FE"
              fontSize="7.5"
              fontFamily="ui-monospace, monospace"
              fontWeight="700"
            >
              OCR
            </text>
          </g>

          {/* Bottom-Left: GRAPH */}
          <g>
            <rect
              x="40"
              y="72"
              width="30"
              height="20"
              rx="6"
              fill="rgba(15, 23, 42, 0.9)"
              stroke="#CBD5E1"
              strokeWidth="1.15"
            />
            <text
              x="55"
              y="85"
              textAnchor="middle"
              fill="#E2E8F0"
              fontSize="7"
              fontFamily="ui-monospace, monospace"
              fontWeight="700"
            >
              LORE
            </text>
          </g>

          {/* Bottom-Right: EDGE / CircuitBreaker OK */}
          <g>
            <rect
              x="190"
              y="72"
              width="30"
              height="20"
              rx="6"
              fill="rgba(6, 28, 22, 0.92)"
              stroke="#34D399"
              strokeWidth="1.25"
            />
            <text
              x="205"
              y="85"
              textAnchor="middle"
              fill="#A7F3D0"
              fontSize="7"
              fontFamily="ui-monospace, monospace"
              fontWeight="700"
            >
              EDGE
            </text>
          </g>
        </svg>

        {/* Architectural Blueprint Telemetry Pill */}
        <div
          dir="ltr"
          className={`flex items-center gap-2 rounded-full border px-3 py-1 transition-all duration-300 ${
            isHovered
              ? 'border-blue-400/55 bg-[#09101E]/95 shadow-[0_8px_24px_rgba(0,0,0,0.72),0_0_20px_rgba(96,165,250,0.24)]'
              : 'border-white/[0.11] bg-[#060B15]/90 shadow-[0_6px_18px_rgba(0,0,0,0.6)]'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full transition-colors duration-200 ${
              isHovered
                ? 'bg-emerald-400 shadow-[0_0_8px_#34D399]'
                : 'bg-blue-400/80'
            }`}
          />
          <span className="font-mono text-[10.5px] font-bold tracking-wide text-white whitespace-nowrap">
            {isHovered ? 'B2MasterBrain • OK' : 'B2-Hybrid-Cognitive'}
          </span>
          <span className="rounded bg-blue-500/20 px-1.5 py-0.5 font-mono text-[9.5px] font-semibold text-blue-200 whitespace-nowrap">
            PPTX
          </span>
        </div>
      </div>

      {/* Bottom Title & Single-Line Fluid Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="whitespace-nowrap text-[clamp(13px,3.8vw,21px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-blue-200">
          {project.title}
        </h2>
        <p className="whitespace-nowrap text-[clamp(9.8px,2.8vw,13.5px)] leading-relaxed text-slate-400">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
