import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { VitrineLogo } from './VitrineLogo';

interface LoadingScreenProps {
  durationMs?: number;
  ariaLabel: string;
  onComplete: () => void;
}

export function LoadingScreen({
  durationMs = 2500,
  ariaLabel,
  onComplete,
}: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    let completionTimer: ReturnType<typeof setTimeout> | null = null;
    const startTime = performance.now();
    const fillDuration = Math.max(durationMs - 140, 800);

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const linear = Math.min(elapsed / fillDuration, 1);
      // Smooth ease-out curve so progress glides cleanly toward 100%
      const eased = 1 - Math.pow(1 - linear, 2.4);
      setProgress(Math.round(eased * 100));

      if (linear < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        completionTimer = setTimeout(() => {
          onComplete();
        }, 140);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      if (completionTimer) {
        clearTimeout(completionTimer);
      }
    };
  }, [durationMs, onComplete]);

  return (
    <motion.div
      data-testid="loading-screen"
      role="status"
      aria-live="polite"
      aria-label={ariaLabel}
      initial={{ opacity: 1, scale: 1 }}
      exit={{
        opacity: 0,
        scale: 1.04,
        transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
      }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-black select-none"
    >
      {/* Top-Left Cinematic Volumetric Ambient Light Beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Corner origin luminous bloom */}
        <div
          className="animate-beam-breathe absolute -top-32 -left-32 h-[540px] w-[540px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle at 25% 25%, rgba(165, 243, 252, 0.28) 0%, rgba(59, 130, 246, 0.16) 36%, rgba(139, 92, 246, 0.08) 64%, transparent 78%)',
          }}
        />
        {/* Primary diagonal volumetric light shaft */}
        <div
          className="animate-beam-breathe absolute -top-24 -left-20 h-[125vh] w-[62vw] origin-top-left -rotate-[28deg] blur-2xl"
          style={{
            background:
              'linear-gradient(180deg, rgba(224, 242, 254, 0.16) 0%, rgba(34, 211, 238, 0.1) 24%, rgba(59, 130, 246, 0.05) 52%, transparent 82%)',
          }}
        />
        {/* Secondary softer prism shaft */}
        <div
          className="absolute -top-16 -left-10 h-[110vh] w-[28vw] origin-top-left -rotate-[42deg] blur-xl"
          style={{
            background:
              'linear-gradient(180deg, rgba(255, 255, 255, 0.14) 0%, rgba(139, 92, 246, 0.08) 38%, transparent 76%)',
          }}
        />
        {/* Subtle center atmospheric haze behind the emblem */}
        <div
          className="absolute top-1/2 left-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(34, 211, 238, 0.11) 0%, rgba(139, 92, 246, 0.07) 45%, transparent 72%)',
          }}
        />
      </div>

      {/* Top Corner Minimalist Glowing Logo Mark */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-7 right-7 sm:top-9 sm:right-9 flex items-center gap-3"
      >
        <div className="relative flex items-center justify-center rounded-xl p-1 shadow-[0_0_24px_rgba(34,211,238,0.22)]">
          <VitrineLogo size={34} />
        </div>
      </motion.div>

      {/* Centerpiece Circular Glowing Emblem + Rotating Orbital Rings */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex h-64 w-64 sm:h-72 sm:w-72 items-center justify-center"
      >
        {/* Outer slow orbital arc */}
        <svg
          className="animate-orbit-slow pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 280 280"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="orbitOuterGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <circle
            cx="140"
            cy="140"
            r="132"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
          />
          <circle
            cx="140"
            cy="140"
            r="132"
            stroke="url(#orbitOuterGrad)"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeDasharray="190 640"
          />
          <circle cx="140" cy="8" r="2.8" fill="#67E8F9" />
        </svg>

        {/* Middle counter-rotating orbital arcs */}
        <svg
          className="animate-orbit-medium pointer-events-none absolute inset-5 h-[calc(100%-2.5rem)] w-[calc(100%-2.5rem)]"
          viewBox="0 0 240 240"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="orbitMidGrad" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.9" />
              <stop offset="60%" stopColor="#22D3EE" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
            </linearGradient>
          </defs>
          <circle
            cx="120"
            cy="120"
            r="112"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="1"
            strokeDasharray="4 8"
          />
          <circle
            cx="120"
            cy="120"
            r="112"
            stroke="url(#orbitMidGrad)"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeDasharray="145 210 70 280"
          />
          <circle cx="232" cy="120" r="2.2" fill="#A78BFA" />
        </svg>

        {/* Inner brisk precision arc */}
        <svg
          className="animate-orbit-fast pointer-events-none absolute inset-11 h-[calc(100%-5.5rem)] w-[calc(100%-5.5rem)]"
          viewBox="0 0 180 180"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="orbitInnerGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.85" />
              <stop offset="55%" stopColor="#22D3EE" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
            </linearGradient>
          </defs>
          <circle
            cx="90"
            cy="90"
            r="84"
            stroke="url(#orbitInnerGrad)"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeDasharray="92 440"
          />
        </svg>

        {/* Central Circular Glowing Emblem */}
        <div className="relative flex h-36 w-36 sm:h-40 sm:w-40 items-center justify-center rounded-full border border-white/[0.12] bg-[#050508]/90 shadow-[0_0_50px_rgba(34,211,238,0.16),inset_0_0_28px_rgba(255,255,255,0.04)] backdrop-blur-md">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-1.5 rounded-full border border-cyan-400/15"
          />
          <span
            className="relative text-3xl sm:text-[2.15rem] font-extrabold tracking-tight text-white"
            style={{
              textShadow:
                '0 0 24px rgba(103, 232, 249, 0.45), 0 0 8px rgba(255, 255, 255, 0.28)',
            }}
          >
            ویترین
          </span>
        </div>
      </motion.div>

      {/* Bottom-Left Minimalist Horizontal Progress Bar */}
      <motion.div
        dir="ltr"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-7 left-7 sm:bottom-9 sm:left-9 w-52 sm:w-64"
      >
        <div className="mb-2.5 flex items-center justify-between text-xs font-medium tracking-wider text-zinc-400">
          <span>Loading...</span>
          <span className="tabular-nums text-zinc-500">{progress}%</span>
        </div>
        <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-white/[0.08]">
          <div
            className="h-full origin-left rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 shadow-[0_0_14px_rgba(34,211,238,0.75)] transition-transform duration-75 ease-out will-change-transform"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
