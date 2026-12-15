import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

type SimulatorStateId = 'idle' | 'listening' | 'thinking' | 'speaking' | 'executing';

interface SimulatorStateConfig {
  id: SimulatorStateId;
  label: string;
  statusLine: string;
  rimGradient: string;
  glowColor: string;
  badgeClass: string;
  pillActiveClass: string;
}

const SIMULATOR_STATES: readonly SimulatorStateConfig[] = [
  {
    id: 'idle',
    label: 'آماده‌باش',
    statusLine: 'میتراکس • آماده دریافت فرمان',
    rimGradient:
      'linear-gradient(90deg, transparent, #06B6D4, #7DD3FC, #3B82F6, transparent)',
    glowColor: 'rgba(56, 189, 248, 0.26)',
    badgeClass: 'border-cyan-400/45 bg-cyan-500/18 text-cyan-200',
    pillActiveClass:
      'border-cyan-400/60 bg-cyan-500/22 text-cyan-100 shadow-[0_0_16px_rgba(56,189,248,0.28)]',
  },
  {
    id: 'listening',
    label: 'شنود',
    statusLine: 'میتراکس • در حال شنیدن صدای شما...',
    rimGradient:
      'linear-gradient(90deg, transparent, #38BDF8, #22D3EE, #0EA5E9, transparent)',
    glowColor: 'rgba(34, 211, 238, 0.32)',
    badgeClass: 'border-sky-400/50 bg-sky-500/20 text-sky-200',
    pillActiveClass:
      'border-sky-400/60 bg-sky-500/22 text-sky-100 shadow-[0_0_16px_rgba(56,189,248,0.3)]',
  },
  {
    id: 'thinking',
    label: 'تفکر',
    statusLine: 'میتراکس • تحلیل فضا و برنامه‌ریزی...',
    rimGradient:
      'linear-gradient(90deg, transparent, #3B82F6, #6366F1, #818CF8, transparent)',
    glowColor: 'rgba(99, 102, 241, 0.3)',
    badgeClass: 'border-indigo-400/50 bg-indigo-500/20 text-indigo-200',
    pillActiveClass:
      'border-indigo-400/60 bg-indigo-500/22 text-indigo-100 shadow-[0_0_16px_rgba(99,102,241,0.3)]',
  },
  {
    id: 'speaking',
    label: 'گفتگو',
    statusLine: 'میتراکس • در حال پاسخ‌گویی به فارسی...',
    rimGradient:
      'linear-gradient(90deg, transparent, #8B5CF6, #38BDF8, #6366F1, transparent)',
    glowColor: 'rgba(139, 92, 246, 0.28)',
    badgeClass: 'border-violet-400/50 bg-violet-500/20 text-violet-200',
    pillActiveClass:
      'border-violet-400/60 bg-violet-500/22 text-violet-100 shadow-[0_0_16px_rgba(139,92,246,0.28)]',
  },
  {
    id: 'executing',
    label: 'اجرا',
    statusLine: 'میتراکس • اجرای هوشمند و گام‌به‌گام...',
    rimGradient:
      'linear-gradient(90deg, transparent, #10B981, #22D3EE, #3B82F6, transparent)',
    glowColor: 'rgba(16, 185, 129, 0.28)',
    badgeClass: 'border-emerald-400/55 bg-emerald-500/20 text-emerald-100',
    pillActiveClass:
      'border-emerald-400/60 bg-emerald-500/22 text-emerald-100 shadow-[0_0_16px_rgba(16,185,129,0.28)]',
  },
];

interface MitraxSimulatorProps {
  expectedVideoPath?: string;
}

/**
 * Self-themed Mitrax Interactive Dynamic Island Simulator (Obsidian Black + Cyan/Blue).
 * Intentionally isolated from the main site's Light/Dark & Orange theme.
 */
export function MitraxSimulator({ expectedVideoPath }: MitraxSimulatorProps) {
  const [activeStateId, setActiveStateId] = useState<SimulatorStateId>('idle');

  const currentState =
    SIMULATOR_STATES.find((s) => s.id === activeStateId) ?? SIMULATOR_STATES[0];

  return (
    <div
      data-testid="mitrax-simulator-fallback"
      className="relative flex min-h-[260px] sm:aspect-video w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.1] bg-gradient-to-b from-[#0E1526] to-[#060911] p-3.5 sm:p-6"
    >
      {/* Dynamic Top Electric Blue/Cyan Rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-all duration-400"
        style={{ backgroundImage: currentState.rimGradient }}
      />

      {/* Subtle Cyan Dot-Matrix Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-55"
        style={{
          backgroundImage:
            'radial-gradient(rgba(56, 189, 248, 0.16) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Lightweight Reactive Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-64 w-80 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-400"
        style={{
          background: `radial-gradient(ellipse at center, ${currentState.glowColor} 0%, transparent 72%)`,
        }}
      />

      {/* Top Bar: Interactive Preview Label */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-full border border-cyan-400/25 bg-black/55 px-3 py-1 text-[10.5px] sm:text-[11px] font-semibold text-slate-200 whitespace-nowrap">
          پیش‌نمایش تعاملی رابط شناور میتراکس
        </span>
        {expectedVideoPath && (
          <span
            dir="ltr"
            className="hidden sm:inline-flex items-center rounded-lg border border-white/[0.08] bg-black/65 px-2.5 py-1 font-mono text-[11px] text-slate-400 whitespace-nowrap"
          >
            {expectedVideoPath}
          </span>
        )}
      </div>

      {/* Center Live Dynamic Island Stage */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-4 py-4 sm:py-3">
        <motion.div
          layout
          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
          className="relative flex items-center gap-2.5 sm:gap-3.5 rounded-full border border-white/[0.14] bg-[#050811]/95 px-3.5 py-2.5 sm:px-5 sm:py-3"
          style={{
            boxShadow: `0 16px 40px rgba(0,0,0,0.65), 0 0 34px ${currentState.glowColor}`,
          }}
        >
          {/* Reactive Orb / Equalizer / Orbit / Pulse Visual */}
          <div className="relative flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center">
            <AnimatePresence mode="popLayout" initial={false}>
              {activeStateId === 'idle' && (
                <motion.div
                  key="sim-idle"
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  className="relative flex h-8 w-8 items-center justify-center"
                >
                  <span
                    className="animate-mitrax-orb absolute inset-0 rounded-full"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(56,189,248,0.6), rgba(59,130,246,0.28), transparent)',
                    }}
                  />
                  <span
                    className="animate-mitrax-orb relative h-6 w-6 rounded-full border border-cyan-200/65"
                    style={{
                      background:
                        'radial-gradient(circle at 32% 30%, #FFFFFF 0%, #BAE6FD 36%, #0EA5E9 72%, #1E3A8A 100%)',
                    }}
                  />
                </motion.div>
              )}

              {activeStateId === 'listening' && (
                <motion.div
                  key="sim-listening"
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  className="flex h-6 items-center gap-[3px]"
                >
                  {[
                    { h: 'h-3', d: '0s' },
                    { h: 'h-5', d: '0.12s' },
                    { h: 'h-6', d: '0.24s' },
                    { h: 'h-4', d: '0.08s' },
                    { h: 'h-3', d: '0.2s' },
                  ].map((b, i) => (
                    <span
                      key={i}
                      className={`animate-mitrax-eq w-[3px] rounded-full bg-[#38BDF8] shadow-[0_0_10px_rgba(56,189,248,0.9)] ${b.h}`}
                      style={{ animationDelay: b.d }}
                    />
                  ))}
                </motion.div>
              )}

              {activeStateId === 'thinking' && (
                <motion.div
                  key="sim-thinking"
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  className="relative flex h-8 w-8 items-center justify-center"
                >
                  <span className="animate-orbit-fast absolute inset-0 rounded-full border-2 border-transparent border-t-blue-400 border-r-cyan-300" />
                  <span className="h-3.5 w-3.5 rounded-full bg-gradient-to-tr from-blue-500 to-cyan-300 shadow-[0_0_12px_rgba(56,189,248,0.85)]" />
                </motion.div>
              )}

              {activeStateId === 'speaking' && (
                <motion.div
                  key="sim-speaking"
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  className="flex h-6 items-center gap-[3px]"
                >
                  {[
                    { h: 'h-3.5', d: '0.05s' },
                    { h: 'h-6', d: '0.2s' },
                    { h: 'h-4.5', d: '0.32s' },
                    { h: 'h-5.5', d: '0.14s' },
                    { h: 'h-3', d: '0.26s' },
                  ].map((b, i) => (
                    <span
                      key={i}
                      className={`animate-mitrax-eq w-[3px] rounded-full bg-[#A78BFA] shadow-[0_0_10px_rgba(167,139,250,0.85)] ${b.h}`}
                      style={{ animationDelay: b.d }}
                    />
                  ))}
                </motion.div>
              )}

              {activeStateId === 'executing' && (
                <motion.div
                  key="sim-executing"
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  className="relative flex h-8 w-8 items-center justify-center"
                >
                  <motion.span
                    animate={{ scale: [0.85, 1.18, 0.85], opacity: [0.55, 1, 0.55] }}
                    transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute inset-0 rounded-full border border-emerald-400/75"
                  />
                  <span className="h-4 w-4 rounded-full border border-cyan-300/80" />
                  <span className="absolute h-1.5 w-1.5 rounded-full bg-emerald-300" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5 whitespace-nowrap">
            <span
              data-testid="mitrax-sim-status"
              className="text-[clamp(11px,3vw,14px)] font-semibold text-white whitespace-nowrap"
            >
              {currentState.statusLine}
            </span>
            <span
              dir="ltr"
              className={`hidden sm:inline-flex rounded-md border px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-widest whitespace-nowrap ${currentState.badgeClass}`}
            >
              AI CORE
            </span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Interactive State Selector Pills (Always Single Row) */}
      <div className="no-scrollbar relative z-10 flex flex-nowrap items-center justify-center gap-1 sm:gap-2 overflow-x-auto">
        {SIMULATOR_STATES.map((state) => {
          const isSelected = state.id === activeStateId;
          return (
            <button
              key={state.id}
              type="button"
              onClick={() => setActiveStateId(state.id)}
              aria-pressed={isSelected}
              className={`min-h-[32px] sm:min-h-[34px] shrink-0 rounded-xl border px-2.5 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-xs font-medium whitespace-nowrap transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/75 ${
                isSelected
                  ? state.pillActiveClass
                  : 'border-white/[0.09] bg-black/55 text-slate-400 hover:border-cyan-400/35 hover:text-slate-100'
              }`}
            >
              {state.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
