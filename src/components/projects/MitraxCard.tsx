import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface MitraxCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

const WAVEFORM_BARS = [
  { id: 'b1', delay: '0s', height: 'h-2.5' },
  { id: 'b2', delay: '0.14s', height: 'h-4' },
  { id: 'b3', delay: '0.26s', height: 'h-5' },
  { id: 'b4', delay: '0.1s', height: 'h-3.5' },
  { id: 'b5', delay: '0.22s', height: 'h-2.5' },
];

/**
 * Mitrax Featured Bento Card.
 * Intentionally self-themed (Obsidian Black + Electric Cyan/Blue Aurora) so it remains
 * 100% isolated from the main exhibition site's Light/Dark & seasonal theme switcher.
 */
export function MitraxCard({ project, onOpen }: MitraxCardProps) {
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
      data-testid="mitrax-bento-card"
      data-project-theme={project.theme?.id ?? 'mitrax-obsidian-blue'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-slate-800/90 bg-gradient-to-b from-[#0E1422] via-[#090D16] to-[#06080E] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(2,6,23,0.22)] transition-all duration-300 hover:border-cyan-400/50 hover:shadow-[0_20px_54px_rgba(2,6,23,0.34),0_0_38px_rgba(56,189,248,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/75 cursor-pointer"
    >
      {/* Subtle Cyan/Blue Dot-Matrix Surface Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-300 group-hover:opacity-90"
        style={{
          backgroundImage:
            'radial-gradient(rgba(56, 189, 248, 0.16) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
          maskImage:
            'radial-gradient(ellipse 85% 80% at 50% 45%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 80% at 50% 45%, black 35%, transparent 100%)',
        }}
      />

      {/* Top-Edge Electric Cyan/Blue Aurora Rim Sheen */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
          isHovered ? 'animate-mitrax-aurora opacity-100' : 'opacity-80'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 2%, #06B6D4 24%, #38BDF8 50%, #3B82F6 76%, transparent 98%)',
        }}
      />

      {/* Lightweight Upper Electric Blue Radial Glow Spill */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-56 w-[90%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.95 : 0.6,
          background:
            'radial-gradient(ellipse at 50% 25%, rgba(56, 189, 248, 0.2) 0%, rgba(59, 130, 246, 0.1) 46%, transparent 74%)',
        }}
      />

      {/* Subtle Digital HUD Corner Accents + Click Reticle Ring on Hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.85 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-7 rounded border border-cyan-400/40 bg-cyan-500/12 px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-cyan-200"
        >
          [01]
        </motion.span>

        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.85 : 0,
            y: isHovered ? 0 : -6,
          }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute bottom-[30%] right-7 rounded border border-blue-400/45 bg-blue-500/14 px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-blue-200"
        >
          [02]
        </motion.span>

        {/* Faint Click Reticle Ring that pulses softly once on hover */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              key="mitrax-click-reticle"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{
                opacity: [0, 0.78, 0.3],
                scale: [0.6, 1.08, 1],
              }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-[28%] right-[22%] flex h-12 w-12 items-center justify-center"
            >
              <span className="h-full w-full rounded-full border border-cyan-400/55 shadow-[0_0_16px_rgba(56,189,248,0.34)]" />
              <span className="absolute h-5 w-5 rounded-full border border-blue-400/65" />
              <span className="absolute h-1.5 w-1.5 rounded-full bg-cyan-300" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Top Row: Category Pill + Flagship Badge + Open Indicator */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-cyan-400/35 bg-cyan-500/14 px-3 py-1 text-xs font-semibold text-cyan-200 shadow-[0_0_18px_rgba(56,189,248,0.2)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-blue-400/30 bg-blue-500/12 px-2.5 py-1 text-[11px] font-medium text-blue-200 whitespace-nowrap">
              {project.badgeLabel}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-cyan-400/50 group-hover:bg-cyan-500/15 group-hover:text-cyan-200 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Miniature Mitrax Dynamic Island Pill */}
      <div className="relative z-10 my-5 flex flex-1 items-center justify-center">
        <motion.div
          layout
          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
          className={`relative flex items-center gap-3 sm:gap-3.5 overflow-hidden rounded-full border px-4 py-2.5 transition-colors duration-300 ${
            isHovered
              ? 'border-cyan-400/60 bg-[#050810]/96 shadow-[0_14px_38px_rgba(0,0,0,0.85),0_0_32px_rgba(56,189,248,0.34)]'
              : 'border-white/[0.12] bg-[#060912]/95 shadow-[0_12px_34px_rgba(0,0,0,0.8),0_0_24px_rgba(56,189,248,0.18)]'
          }`}
        >
          {/* Subtle top sheen on Dynamic Island capsule */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent"
          />

          {/* Living Blue/Cyan Orb <-> 5-Bar Cyan Audio Waveform Equalizer */}
          <div className="relative flex h-8 w-8 shrink-0 items-center justify-center">
            <AnimatePresence mode="popLayout" initial={false}>
              {isHovered ? (
                <motion.div
                  key="mitrax-eq"
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.16 }}
                  className="flex h-6 items-center justify-center gap-[3px]"
                  aria-hidden="true"
                >
                  {WAVEFORM_BARS.map((bar) => (
                    <span
                      key={bar.id}
                      className={`animate-mitrax-eq w-[3px] rounded-full bg-[#38BDF8] shadow-[0_0_10px_rgba(56,189,248,0.9)] ${bar.height}`}
                      style={{ animationDelay: bar.delay }}
                    />
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="mitrax-orb"
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.16 }}
                  className="relative flex h-7 w-7 items-center justify-center"
                  aria-hidden="true"
                >
                  <span
                    className="animate-mitrax-orb absolute inset-0 rounded-full"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(56,189,248,0.6) 0%, rgba(59,130,246,0.28) 55%, transparent 100%)',
                    }}
                  />
                  <span
                    className="animate-mitrax-orb relative h-6 w-6 rounded-full border border-cyan-200/65"
                    style={{
                      background:
                        'radial-gradient(circle at 32% 30%, #FFFFFF 0%, #BAE6FD 34%, #0EA5E9 70%, #1E3A8A 100%)',
                    }}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Dynamic Island Status Text (Single Line on All Viewports) */}
          <div className="flex items-center gap-2 sm:gap-2.5 whitespace-nowrap">
            <span className="text-[clamp(12px,3.4vw,15px)] font-bold tracking-tight text-white whitespace-nowrap">
              {isHovered ? 'میتراکس • در حال شنیدن...' : 'میتراکس'}
            </span>
            <span
              dir="ltr"
              className={`rounded-md border px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-widest transition-colors duration-200 whitespace-nowrap ${
                isHovered
                  ? 'border-cyan-400/55 bg-cyan-500/20 text-cyan-200'
                  : 'border-white/[0.12] bg-white/[0.06] text-slate-200'
              }`}
            >
              AI CORE
            </span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Title & Single-Line Fluid Subtitle (Zero Ellipsis Truncation) */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="whitespace-nowrap text-[clamp(13.5px,4.1vw,23px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-cyan-100">
          {project.title}
        </h2>
        <p className="whitespace-nowrap text-[clamp(9.8px,2.8vw,14px)] leading-relaxed text-slate-400">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
