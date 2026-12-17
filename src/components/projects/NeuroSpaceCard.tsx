import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface NeuroSpaceCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * 21-Joint MediaPipe HandLandmarker anatomical node coordinates (normalized to SVG viewBox 260x120).
 * Wrist (0), Thumb (1-4), Index (5-8), Middle (9-12), Ring (13-16), Pinky (17-20).
 */
const HAND_JOINTS: ReadonlyArray<{ x: number; y: number; tip?: boolean; pinch?: boolean }> = [
  { x: 130, y: 102 }, // 0: Wrist
  { x: 112, y: 92 },  // 1: Thumb CMC
  { x: 98, y: 80 },   // 2: Thumb MCP
  { x: 92, y: 65 },   // 3: Thumb IP
  { x: 96, y: 52, tip: true, pinch: true }, // 4: Thumb Tip
  { x: 116, y: 69 },  // 5: Index MCP
  { x: 111, y: 51 },  // 6: Index PIP
  { x: 108, y: 37 },  // 7: Index DIP
  { x: 106, y: 25, tip: true, pinch: true }, // 8: Index Tip
  { x: 130, y: 65 },  // 9: Middle MCP
  { x: 130, y: 45 },  // 10: Middle PIP
  { x: 130, y: 30 },  // 11: Middle DIP
  { x: 130, y: 17, tip: true }, // 12: Middle Tip
  { x: 144, y: 68 },  // 13: Ring MCP
  { x: 148, y: 49 },  // 14: Ring PIP
  { x: 151, y: 35 },  // 15: Ring DIP
  { x: 153, y: 23, tip: true }, // 16: Ring Tip
  { x: 156, y: 75 },  // 17: Pinky MCP
  { x: 164, y: 59 },  // 18: Pinky PIP
  { x: 170, y: 47 },  // 19: Pinky DIP
  { x: 175, y: 37, tip: true }, // 20: Pinky Tip
];

const HAND_BONES: ReadonlyArray<readonly [number, number]> = [
  // Palm fan & knuckle arch
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [0, 9], [9, 10], [10, 11], [11, 12],
  [0, 13], [13, 14], [14, 15], [15, 16],
  [0, 17], [17, 18], [18, 19], [19, 20],
  [5, 9], [9, 13], [13, 17],
];

/**
 * NeuroSpace — OMEGA ULTIMATE Flagship Featured Bento Card.
 * Self-themed 3D Spatial Neural-Rehab aesthetic (Dual-channel Neon Cyan #00E5FF &
 * Electric Violet #A855F7 echoing MediaPipe HandLandmarker + Three.js UnrealBloomPass),
 * 100% isolated from the main site's Light/Dark & seasonal orange switcher.
 */
export function NeuroSpaceCard({ project, onOpen }: NeuroSpaceCardProps) {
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
      data-testid="neurospace-bento-card"
      data-project-theme={project.theme?.id ?? 'neurospace-neural-neon'}
      data-cursor-accent={project.theme?.primaryHex ?? '#00E5FF'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-cyan-400/22 bg-gradient-to-b from-[#0A081E] via-[#060614] to-[#04030B] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(3,4,16,0.3)] transition-all duration-300 hover:border-cyan-300/52 hover:shadow-[0_20px_54px_rgba(3,4,16,0.46),0_0_42px_rgba(0,229,255,0.2),0_0_26px_rgba(168,85,247,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/75 cursor-pointer"
    >
      {/* Spatial 3D Micro-Grid Surface Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50 transition-opacity duration-300 group-hover:opacity-85"
        style={{
          backgroundImage:
            'radial-gradient(rgba(0, 229, 255, 0.16) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
          maskImage:
            'radial-gradient(ellipse 86% 80% at 50% 44%, black 30%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 86% 80% at 50% 44%, black 30%, transparent 100%)',
        }}
      />

      {/* Top-Edge Dual-Channel Neural Bloom Rim (Right-Hand Cyan + Left-Hand Violet) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
          isHovered ? 'animate-mitrax-aurora opacity-100' : 'opacity-85'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 2%, #A855F7 24%, #00E5FF 52%, #C084FC 78%, transparent 98%)',
        }}
      />

      {/* Dual Ambient UnrealBloom Glows (Cyan + Violet) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-56 w-[92%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.96 : 0.65,
          background:
            'radial-gradient(ellipse at 42% 30%, rgba(0, 229, 255, 0.2) 0%, rgba(168, 85, 247, 0.14) 44%, transparent 74%)',
        }}
      />

      {/* Symmetrical Neural Telemetry HUD Micro-Tags (Zero Overlap on Mobile & Desktop) */}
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
          className="absolute top-[22%] left-5 sm:left-6 rounded border border-cyan-300/45 bg-cyan-400/12 px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-cyan-200"
        >
          21 JOINTS
        </motion.span>

        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.92 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] right-5 sm:right-6 rounded border border-purple-400/45 bg-purple-500/14 px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-purple-200"
        >
          mm · Hz
        </motion.span>
      </div>

      {/* Top Row: Category Pill + Rehab Badge + Expand Arrow */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-cyan-300/38 bg-cyan-400/14 px-3 py-1 text-xs font-semibold text-cyan-100 shadow-[0_0_18px_rgba(0,229,255,0.2)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-purple-400/35 bg-purple-500/16 px-2.5 py-1 text-[11px] font-medium text-purple-200 whitespace-nowrap">
              {project.badgeLabel}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-cyan-300/50 group-hover:bg-cyan-400/14 group-hover:text-cyan-200 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: 3D Neon 21-Joint Hand Skeleton + Spiral Rehab Orbit + Glassmorphism Telemetry Pill */}
      <div className="relative z-10 my-2.5 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 260 120"
          className="h-[106px] sm:h-[114px] w-full max-w-[260px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="ns-core-bloom" cx="50%" cy="52%" r="50%">
              <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.46" />
              <stop offset="50%" stopColor="#A855F7" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#0A081E" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ns-bone-grad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#A855F7" stopOpacity="0.88" />
              <stop offset="52%" stopColor="#38BDF8" stopOpacity="0.96" />
              <stop offset="100%" stopColor="#00E5FF" stopOpacity="1" />
            </linearGradient>
            <linearGradient id="ns-spiral-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C084FC" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#00E5FF" stopOpacity="0.4" />
            </linearGradient>
          </defs>

          {/* Subtle 3D Spatial Perspective Floor Ellipses */}
          <ellipse
            cx="130"
            cy="102"
            rx={isHovered ? '68' : '58'}
            ry="11"
            fill="none"
            stroke="rgba(168, 85, 247, 0.28)"
            strokeWidth="1"
            strokeDasharray="4 4"
            style={{ transition: 'opacity 360ms ease' }}
          />
          <ellipse
            cx="130"
            cy="102"
            rx="38"
            ry="6"
            fill="none"
            stroke="rgba(0, 229, 255, 0.34)"
            strokeWidth="0.9"
          />

          {/* UnrealBloom Ambient Glow Behind Hand */}
          <circle
            cx="130"
            cy="60"
            r={isHovered ? '52' : '40'}
            fill="url(#ns-core-bloom)"
            style={{
              opacity: isHovered ? 0.96 : 0.65,
              transition: 'opacity 400ms ease',
            }}
          />

          {/* Rehab Spiral Curve (Draw Mode) Floating Behind Pinch Zone */}
          <g
            style={{
              transformOrigin: '130px 58px',
              transform: isHovered
                ? 'rotate(14deg) scale(1.05)'
                : 'rotate(0deg) scale(1)',
              transition: 'transform 560ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <path
              d="M66 64 C66 40, 88 22, 114 22 C142 22, 196 34, 196 62 C196 86, 164 98, 134 94"
              fill="none"
              stroke="url(#ns-spiral-grad)"
              strokeWidth="1.25"
              strokeDasharray="3 3"
              opacity={isHovered ? 0.78 : 0.42}
            />
          </g>

          {/* 3D Neon 21-Joint Hand Skeleton */}
          <g
            style={{
              transformOrigin: '130px 66px',
              transform: isHovered
                ? 'translate3d(0, -3px, 0) scale(1.045)'
                : 'translate3d(0, 0, 0) scale(1)',
              transition: 'transform 460ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Neon Bones */}
            {HAND_BONES.map(([a, b], idx) => (
              <line
                key={idx}
                x1={HAND_JOINTS[a].x}
                y1={HAND_JOINTS[a].y}
                x2={HAND_JOINTS[b].x}
                y2={HAND_JOINTS[b].y}
                stroke="url(#ns-bone-grad)"
                strokeWidth={isHovered ? '1.85' : '1.45'}
                strokeLinecap="round"
                opacity={isHovered ? 0.96 : 0.78}
              />
            ))}

            {/* Pinch Gesture Vector (Thumb Tip 4 ↔ Index Tip 8) */}
            <line
              x1={HAND_JOINTS[4].x}
              y1={HAND_JOINTS[4].y}
              x2={HAND_JOINTS[8].x}
              y2={HAND_JOINTS[8].y}
              stroke="#E879F9"
              strokeWidth="1.25"
              strokeDasharray="2.5 2.5"
              opacity={isHovered ? 0.95 : 0.35}
            />

            {/* 21 Joint Landmark Nodes */}
            {HAND_JOINTS.map((joint, idx) => (
              <g key={idx}>
                {joint.pinch && (
                  <circle
                    cx={joint.x}
                    cy={joint.y}
                    r={isHovered ? '6.5' : '4.5'}
                    fill="none"
                    stroke="#E879F9"
                    strokeWidth="1"
                    opacity={isHovered ? 0.85 : 0.25}
                  />
                )}
                <circle
                  cx={joint.x}
                  cy={joint.y}
                  r={idx === 0 ? '3.4' : joint.tip ? '2.8' : '2.1'}
                  fill={joint.pinch ? '#F0ABFC' : joint.tip ? '#ECFEFF' : '#00E5FF'}
                  stroke={idx === 0 ? '#C084FC' : '#00E5FF'}
                  strokeWidth="0.9"
                />
              </g>
            ))}
          </g>

          {/* Miniature Tremor Waveform Trace (Monitor Mode) */}
          <path
            d="M46 84 L55 84 L59 77 L63 91 L67 80 L71 86 L76 84 L82 84"
            fill="none"
            stroke="#00E5FF"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={isHovered ? 0.92 : 0.45}
            style={{ transition: 'opacity 320ms ease' }}
          />
          <path
            d="M180 84 L188 84 L192 78 L196 90 L200 81 L204 86 L209 84 L216 84"
            fill="none"
            stroke="#C084FC"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={isHovered ? 0.92 : 0.45}
            style={{ transition: 'opacity 320ms ease' }}
          />
        </svg>

        {/* Glassmorphism Neural Telemetry Pill */}
        <div
          dir="ltr"
          className={`flex items-center gap-2 rounded-full border px-3 py-1 transition-all duration-300 ${
            isHovered
              ? 'border-cyan-300/55 bg-[#0A0A1E]/95 shadow-[0_8px_24px_rgba(0,0,0,0.72),0_0_22px_rgba(0,229,255,0.26)]'
              : 'border-white/[0.11] bg-[#070716]/90 shadow-[0_6px_18px_rgba(0,0,0,0.6)]'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full transition-colors duration-200 ${
              isHovered
                ? 'bg-[#00E5FF] shadow-[0_0_8px_#00E5FF]'
                : 'bg-purple-400/80'
            }`}
          />
          <span className="font-mono text-[10.5px] font-bold tracking-wide text-white whitespace-nowrap">
            {isHovered ? 'NeuroSpace • 3D LIVE' : 'NeuroSpace OMEGA'}
          </span>
          <span className="rounded bg-purple-500/20 px-1.5 py-0.5 font-mono text-[9.5px] font-semibold text-cyan-200 whitespace-nowrap">
            Three.js
          </span>
        </div>
      </div>

      {/* Bottom Title & Single-Line Fluid Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="whitespace-nowrap text-[clamp(13.5px,4vw,22px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-cyan-200">
          {project.title}
        </h2>
        <p className="whitespace-nowrap text-[clamp(9.8px,2.8vw,13.5px)] leading-relaxed text-slate-400">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
