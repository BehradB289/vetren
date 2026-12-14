import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';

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

export function MitraxCard({ project, onOpen }: MitraxCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.button
      type="button"
      data-testid="mitrax-bento-card"
      onClick={() => onOpen(project)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      aria-label={`مشاهده جزئیات پروژه ${project.title}`}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      whileTap={{ scale: 0.992 }}
      className="group relative flex h-full min-h-[340px] sm:min-h-[290px] lg:min-h-0 w-full flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.1] p-6 sm:p-7 text-start transition-colors duration-300 hover:border-cyan-400/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/75 cursor-pointer"
      style={{
        background: 'linear-gradient(180deg, #0E111B 0%, #080A11 100%)',
      }}
    >
      {/* Subtle Dot-Matrix Surface Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-65 transition-opacity duration-300 group-hover:opacity-90"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
          maskImage:
            'radial-gradient(ellipse 85% 80% at 50% 45%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 80% at 50% 45%, black 35%, transparent 100%)',
        }}
      />

      {/* Top-Edge Aurora Rim Sheen (Indigo -> Cyan -> Emerald) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
          isHovered ? 'animate-mitrax-aurora opacity-100' : 'opacity-70'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 2%, #818CF8 24%, #38CEF8 54%, #14D8AE 80%, transparent 98%)',
        }}
      />

      {/* Soft Upper Aurora Glow Spill */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-56 w-[80%] -translate-x-1/2 rounded-full blur-3xl transition-opacity duration-500"
        style={{
          opacity: isHovered ? 0.9 : 0.45,
          background:
            'radial-gradient(ellipse at center, rgba(56, 206, 248, 0.2) 0%, rgba(129, 140, 248, 0.14) 45%, rgba(20, 216, 174, 0.06) 72%, transparent 100%)',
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
            opacity: isHovered ? 0.72 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-7 rounded border border-indigo-400/35 bg-indigo-500/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-indigo-200"
        >
          [01]
        </motion.span>

        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.72 : 0,
            y: isHovered ? 0 : -6,
          }}
          transition={{ duration: 0.32, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute bottom-[30%] right-7 rounded border border-cyan-400/35 bg-cyan-500/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-cyan-200"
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
                opacity: [0, 0.7, 0.22],
                scale: [0.6, 1.08, 1],
              }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-[28%] right-[22%] flex h-12 w-12 items-center justify-center"
            >
              <span className="h-full w-full rounded-full border border-cyan-400/45 shadow-[0_0_16px_rgba(56,206,248,0.28)]" />
              <span className="absolute h-5 w-5 rounded-full border border-indigo-400/60" />
              <span className="absolute h-1.5 w-1.5 rounded-full bg-cyan-300" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Top Row: Category Pill + Flagship Badge + Open Indicator */}
      <div className="relative z-10 flex w-full items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-200 shadow-[0_0_18px_rgba(56,206,248,0.16)]">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-indigo-400/30 bg-indigo-500/10 px-2.5 py-1 text-[11px] font-medium text-indigo-200">
              {project.badgeLabel}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-zinc-400 transition-all duration-200 group-hover:border-cyan-400/40 group-hover:bg-cyan-400/10 group-hover:text-cyan-200 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Miniature Mitrax Dynamic Island Pill */}
      <div className="relative z-10 my-5 flex flex-1 items-center justify-center">
        <motion.div
          layout
          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
          className={`relative flex items-center gap-3.5 overflow-hidden rounded-full border px-4 py-2.5 backdrop-blur-xl transition-colors duration-300 ${
            isHovered
              ? 'border-cyan-400/45 bg-[#070B14]/95 shadow-[0_14px_38px_rgba(0,0,0,0.85),0_0_32px_rgba(56,206,248,0.24)]'
              : 'border-white/[0.12] bg-[#070911]/92 shadow-[0_12px_34px_rgba(0,0,0,0.8),0_0_24px_rgba(129,140,248,0.14)]'
          }`}
        >
          {/* Subtle top sheen on Dynamic Island capsule */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/50 to-transparent"
          />

          {/* Living Orb <-> 5-Bar Cyan Audio Waveform Equalizer */}
          <div className="relative flex h-8 w-8 shrink-0 items-center justify-center">
            <AnimatePresence mode="wait" initial={false}>
              {isHovered ? (
                <motion.div
                  key="mitrax-eq"
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.18 }}
                  className="flex h-6 items-center justify-center gap-[3px]"
                  aria-hidden="true"
                >
                  {WAVEFORM_BARS.map((bar) => (
                    <span
                      key={bar.id}
                      className={`animate-mitrax-eq w-[3px] rounded-full bg-[#38CEF8] shadow-[0_0_10px_rgba(56,206,248,0.85)] ${bar.height}`}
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
                  transition={{ duration: 0.18 }}
                  className="relative flex h-7 w-7 items-center justify-center"
                  aria-hidden="true"
                >
                  <span
                    className="animate-mitrax-orb absolute inset-0 rounded-full blur-[6px]"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(199,210,254,0.65) 0%, rgba(129,140,248,0.5) 55%, transparent 100%)',
                    }}
                  />
                  <span
                    className="animate-mitrax-orb relative h-6 w-6 rounded-full border border-indigo-200/50"
                    style={{
                      background:
                        'radial-gradient(circle at 32% 30%, #FFFFFF 0%, #C7D2FE 34%, #818CF8 72%, #312E81 100%)',
                    }}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Dynamic Island Status Text */}
          <div className="flex items-center gap-2.5 whitespace-nowrap">
            <span className="text-sm sm:text-[15px] font-bold tracking-tight text-white">
              {isHovered ? 'میتراکس • در حال شنیدن...' : 'میتراکس'}
            </span>
            <span
              dir="ltr"
              className={`rounded-md border px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-widest transition-colors duration-200 ${
                isHovered
                  ? 'border-cyan-400/40 bg-cyan-400/15 text-cyan-200'
                  : 'border-white/[0.1] bg-white/[0.05] text-zinc-300'
              }`}
            >
              AI CORE
            </span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Title & Concise 1-Line Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="text-lg sm:text-xl lg:text-[1.45rem] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-cyan-50">
          {project.title}
        </h2>
        <p className="line-clamp-1 text-xs sm:text-sm leading-relaxed text-zinc-400">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
