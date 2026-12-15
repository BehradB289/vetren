import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { VitrineLogo } from './VitrineLogo';

interface LoadingScreenProps {
  durationMs?: number;
  brandName: string;
  seasonBadge: string;
  ariaLabel: string;
  onComplete: () => void;
}

export function LoadingScreen({
  durationMs = 2200,
  brandName,
  seasonBadge,
  ariaLabel,
  onComplete,
}: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    let completionTimer: ReturnType<typeof setTimeout> | null = null;
    const startTime = performance.now();
    const fillDuration = Math.max(durationMs - 140, 700);

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const linear = Math.min(elapsed / fillDuration, 1);
      const eased = 1 - Math.pow(1 - linear, 2.3);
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
        scale: 1.03,
        transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
      }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#FAF9F7] dark:bg-[#050507] select-none"
    >
      {/* Lightweight Pure Radial Ambient Light Beam (Zero Heavy Blur Filters) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="animate-beam-breathe absolute -top-28 -left-28 h-[560px] w-[560px] rounded-full opacity-90 dark:opacity-100"
          style={{
            background:
              'radial-gradient(circle at 28% 28%, rgba(249, 115, 22, 0.2) 0%, rgba(251, 146, 60, 0.1) 38%, rgba(245, 158, 11, 0.04) 62%, transparent 76%)',
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(249, 115, 22, 0.14) 0%, rgba(251, 146, 60, 0.05) 48%, transparent 72%)',
          }}
        />
      </div>

      {/* Top Corner School Logo Mark (Pure Transparent Emblem, Zero Background Box) */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-6 right-6 sm:top-8 sm:right-8 flex items-center"
      >
        <VitrineLogo
          size={52}
          className="h-11 w-11 sm:h-13 sm:w-13 drop-shadow-[0_0_12px_rgba(249,115,22,0.22)]"
        />
      </motion.div>

      {/* Centerpiece Circular Glowing Emblem + Rotating Warm-Orange Orbital Rings */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex h-[312px] w-[312px] sm:h-[388px] sm:w-[388px] items-center justify-center"
      >
        {/* Outer slow orbital arc */}
        <svg
          className="animate-orbit-slow pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 300 300"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="expoOrbitOuter" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F97316" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#FB923C" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </linearGradient>
          </defs>
          <circle
            cx="150"
            cy="150"
            r="142"
            className="stroke-orange-950/[0.08] dark:stroke-white/[0.07]"
            strokeWidth="1"
          />
          <circle
            cx="150"
            cy="150"
            r="142"
            stroke="url(#expoOrbitOuter)"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeDasharray="210 680"
          />
          <circle cx="150" cy="8" r="3" fill="#F97316" />
        </svg>

        {/* Middle counter-rotating orbital arcs */}
        <svg
          className="animate-orbit-medium pointer-events-none absolute inset-4 sm:inset-5 h-[calc(100%-2rem)] w-[calc(100%-2rem)] sm:h-[calc(100%-2.5rem)] sm:w-[calc(100%-2.5rem)]"
          viewBox="0 0 250 250"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="expoOrbitMid" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#EA580C" stopOpacity="0.9" />
              <stop offset="60%" stopColor="#F59E0B" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#FB923C" stopOpacity="0" />
            </linearGradient>
          </defs>
          <circle
            cx="125"
            cy="125"
            r="116"
            className="stroke-orange-950/[0.07] dark:stroke-white/[0.06]"
            strokeWidth="1"
            strokeDasharray="4 8"
          />
          <circle
            cx="125"
            cy="125"
            r="116"
            stroke="url(#expoOrbitMid)"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeDasharray="150 220 75 280"
          />
          <circle cx="241" cy="125" r="2.4" fill="#FB923C" />
        </svg>

        {/* Inner brisk precision arc */}
        <svg
          className="animate-orbit-fast pointer-events-none absolute inset-8 sm:inset-10 h-[calc(100%-4rem)] w-[calc(100%-4rem)] sm:h-[calc(100%-5rem)] sm:w-[calc(100%-5rem)]"
          viewBox="0 0 190 190"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="expoOrbitInner" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.9" />
              <stop offset="55%" stopColor="#F97316" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
            </linearGradient>
          </defs>
          <circle
            cx="95"
            cy="95"
            r="88"
            stroke="url(#expoOrbitInner)"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeDasharray="96 460"
          />
        </svg>

        {/* Central Circular Emblem — Generously Sized for Clean Single-Line Title */}
        <div className="relative flex h-[230px] w-[230px] sm:h-[278px] sm:w-[278px] flex-col items-center justify-center gap-2.5 rounded-full border border-orange-500/25 bg-white/95 dark:border-orange-400/20 dark:bg-[#0A0807]/95 px-4 text-center shadow-[0_14px_45px_rgba(249,115,22,0.14)] dark:shadow-[0_0_50px_rgba(249,115,22,0.18)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-1.5 rounded-full border border-orange-500/15"
          />
          <span
            data-testid="loading-brand-title"
            className="relative whitespace-nowrap text-[14.5px] sm:text-[18px] font-black leading-none tracking-tight text-zinc-950 dark:text-white"
          >
            {brandName}
          </span>
          <span className="relative inline-flex items-center whitespace-nowrap rounded-lg border border-orange-500/60 bg-orange-500/12 px-2.5 py-0.5 text-xs font-bold text-orange-600 dark:border-orange-400/60 dark:bg-orange-500/18 dark:text-orange-300 shadow-[0_0_16px_rgba(249,115,22,0.22)]">
            {seasonBadge}
          </span>
        </div>
      </motion.div>

      {/* Bottom-Left Minimalist Horizontal Progress Bar */}
      <motion.div
        dir="ltr"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-7 left-7 sm:bottom-9 sm:left-9 w-52 sm:w-64"
      >
        <div className="mb-2.5 flex items-center justify-between text-xs font-medium tracking-wider text-zinc-500 dark:text-zinc-400">
          <span>Loading...</span>
          <span className="tabular-nums text-orange-600 dark:text-orange-400">
            {progress}%
          </span>
        </div>
        <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/[0.08]">
          <div
            className="h-full origin-left rounded-full bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 shadow-[0_0_14px_rgba(249,115,22,0.75)] transition-transform duration-75 ease-out will-change-transform"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
