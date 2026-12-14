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
}

const SIMULATOR_STATES: readonly SimulatorStateConfig[] = [
  {
    id: 'idle',
    label: 'آماده‌باش',
    statusLine: 'میتراکس • آماده دریافت فرمان',
    rimGradient: 'linear-gradient(90deg, transparent, #818CF8, #C7D2FE, #818CF8, transparent)',
    glowColor: 'rgba(129, 140, 248, 0.24)',
    badgeClass: 'border-indigo-400/40 bg-indigo-500/15 text-indigo-200',
  },
  {
    id: 'listening',
    label: 'شنود',
    statusLine: 'میتراکس • در حال شنیدن صدای شما...',
    rimGradient: 'linear-gradient(90deg, transparent, #38CEF8, #67E8F9, #38CEF8, transparent)',
    glowColor: 'rgba(56, 206, 248, 0.3)',
    badgeClass: 'border-cyan-400/45 bg-cyan-400/15 text-cyan-200',
  },
  {
    id: 'thinking',
    label: 'تفکر',
    statusLine: 'میتراکس • تحلیل فضا و برنامه‌ریزی...',
    rimGradient: 'linear-gradient(90deg, transparent, #818CF8, #A78BFA, #38CEF8, transparent)',
    glowColor: 'rgba(167, 139, 250, 0.28)',
    badgeClass: 'border-violet-400/45 bg-violet-500/15 text-violet-200',
  },
  {
    id: 'speaking',
    label: 'گفتگو',
    statusLine: 'میتراکس • در حال پاسخ‌گویی به فارسی...',
    rimGradient: 'linear-gradient(90deg, transparent, #14D8AE, #38CEF8, #14D8AE, transparent)',
    glowColor: 'rgba(20, 216, 174, 0.28)',
    badgeClass: 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200',
  },
  {
    id: 'executing',
    label: 'اجرا',
    statusLine: 'میتراکس • اجرای هوشمند و گام‌به‌گام...',
    rimGradient: 'linear-gradient(90deg, transparent, #38CEF8, #14D8AE, #818CF8, transparent)',
    glowColor: 'rgba(56, 206, 248, 0.26)',
    badgeClass: 'border-teal-400/45 bg-teal-500/15 text-teal-200',
  },
];

interface MitraxSimulatorProps {
  expectedVideoPath?: string;
}

export function MitraxSimulator({ expectedVideoPath }: MitraxSimulatorProps) {
  const [activeStateId, setActiveStateId] = useState<SimulatorStateId>('idle');

  const currentState =
    SIMULATOR_STATES.find((s) => s.id === activeStateId) ?? SIMULATOR_STATES[0];

  return (
    <div
      data-testid="mitrax-simulator-fallback"
      className="relative flex aspect-video w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.1] p-4 sm:p-6"
      style={{
        background: 'linear-gradient(180deg, #0D111C 0%, #06080E 100%)',
      }}
    >
      {/* Dynamic Top Aurora Rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-all duration-500"
        style={{ backgroundImage: currentState.rimGradient }}
      />

      {/* Subtle Dot-Matrix Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Reactive Center Ambient Glow */}
      <motion.div
        aria-hidden="true"
        animate={{ backgroundColor: currentState.glowColor }}
        transition={{ duration: 0.45 }}
        className="pointer-events-none absolute top-1/2 left-1/2 h-48 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl opacity-70"
      />

      {/* Top Bar: Interactive Preview Label */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-full border border-white/[0.1] bg-black/55 px-3 py-1 text-[11px] font-medium text-zinc-300 backdrop-blur-md">
          پیش‌نمایش تعاملی رابط شناور میتراکس
        </span>
        {expectedVideoPath && (
          <span
            dir="ltr"
            className="inline-flex items-center rounded-lg border border-white/[0.08] bg-black/65 px-2.5 py-1 font-mono text-[10px] sm:text-[11px] text-zinc-400"
          >
            {expectedVideoPath}
          </span>
        )}
      </div>

      {/* Center Live Dynamic Island Stage */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-4 py-3">
        <motion.div
          layout
          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
          className="relative flex items-center gap-3.5 rounded-full border border-white/[0.14] bg-[#060911]/95 px-5 py-3 shadow-[0_18px_46px_rgba(0,0,0,0.85)] backdrop-blur-xl"
          style={{
            boxShadow: `0 18px 46px rgba(0,0,0,0.85), 0 0 36px ${currentState.glowColor}`,
          }}
        >
          {/* Reactive Orb / Equalizer / Orbit / Pulse Visual */}
          <div className="relative flex h-9 w-9 shrink-0 items-center justify-center">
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
                    className="animate-mitrax-orb absolute inset-0 rounded-full blur-[7px]"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(199,210,254,0.7), rgba(129,140,248,0.45), transparent)',
                    }}
                  />
                  <span
                    className="animate-mitrax-orb relative h-6 w-6 rounded-full border border-indigo-200/50"
                    style={{
                      background:
                        'radial-gradient(circle at 32% 30%, #FFFFFF 0%, #C7D2FE 36%, #818CF8 74%, #312E81 100%)',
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
                      className={`animate-mitrax-eq w-[3px] rounded-full bg-[#38CEF8] shadow-[0_0_10px_rgba(56,206,248,0.85)] ${b.h}`}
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
                  <span className="animate-orbit-fast absolute inset-0 rounded-full border-2 border-transparent border-t-indigo-400 border-r-cyan-400" />
                  <span className="h-3.5 w-3.5 rounded-full bg-gradient-to-tr from-indigo-400 to-cyan-300 shadow-[0_0_12px_rgba(129,140,248,0.8)]" />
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
                      className={`animate-mitrax-eq w-[3px] rounded-full bg-[#14D8AE] shadow-[0_0_10px_rgba(20,216,174,0.85)] ${b.h}`}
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
                    className="absolute inset-0 rounded-full border border-emerald-400/70"
                  />
                  <span className="h-4 w-4 rounded-full border border-cyan-300/80" />
                  <span className="absolute h-1.5 w-1.5 rounded-full bg-emerald-300" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-2.5 whitespace-nowrap">
            <span
              data-testid="mitrax-sim-status"
              className="text-xs sm:text-sm font-semibold text-white"
            >
              {currentState.statusLine}
            </span>
            <span
              dir="ltr"
              className={`hidden sm:inline-flex rounded-md border px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-widest ${currentState.badgeClass}`}
            >
              AI CORE
            </span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Interactive State Selector Pills */}
      <div className="relative z-10 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
        {SIMULATOR_STATES.map((state) => {
          const isSelected = state.id === activeStateId;
          return (
            <button
              key={state.id}
              type="button"
              onClick={() => setActiveStateId(state.id)}
              aria-pressed={isSelected}
              className={`min-h-[34px] rounded-xl border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 ${
                isSelected
                  ? `${state.badgeClass} shadow-[0_0_16px_rgba(56,206,248,0.18)]`
                  : 'border-white/[0.08] bg-black/55 text-zinc-400 hover:border-white/[0.16] hover:text-zinc-100'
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
