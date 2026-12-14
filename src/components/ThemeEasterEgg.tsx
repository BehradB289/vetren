import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Moon, Sun, X } from 'lucide-react';

type EasterEggPhase = 'idle' | 'flashing' | 'vortex';

interface ThemeEasterEggButtonProps {
  ariaLabel: string;
  onTriggerEasterEgg: () => void;
  onDisappearComplete: () => void;
}

export function ThemeEasterEggButton({
  ariaLabel,
  onTriggerEasterEgg,
  onDisappearComplete,
}: ThemeEasterEggButtonProps) {
  const [phase, setPhase] = useState<EasterEggPhase>('idle');
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const handleClick = () => {
    if (phase !== 'idle') return;

    // Beat 1: Blinding white flash plays while the button stays briefly visible
    setPhase('flashing');
    onTriggerEasterEgg();

    // Beat 2: After the flash clears (~420ms), open the mini black hole & pull the button in smoothly
    const vortexTimer = window.setTimeout(() => {
      setPhase('vortex');
    }, 420);

    // Beat 3: Once the black hole seals shut (~1.75s), collapse and permanently remove the button
    const removeTimer = window.setTimeout(() => {
      onDisappearComplete();
    }, 1760);

    timersRef.current.push(vortexTimer, removeTimer);
  };

  const isActivated = phase !== 'idle';
  const showVortex = phase === 'vortex';

  return (
    <motion.div
      layout
      initial={{ opacity: 1, scale: 1 }}
      exit={{
        opacity: 0,
        scale: 0,
        width: 0,
        margin: 0,
        transition: { duration: 0.34, ease: [0.16, 1, 0.3, 1] },
      }}
      className="relative flex items-center justify-center shrink-0"
    >
      {/* Mini black hole singularity & swirling accretion ring */}
      {showVortex && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div
            className="animate-vortex-spin h-16 w-16 rounded-full"
            style={{
              background:
                'conic-gradient(from 0deg, rgba(139,92,246,0.95), rgba(34,211,238,0.85), rgba(0,0,0,0.95), rgba(16,185,129,0.75), rgba(139,92,246,0.95))',
              boxShadow:
                '0 0 30px rgba(139, 92, 246, 0.78), 0 0 16px rgba(34, 211, 238, 0.6)',
              WebkitMaskImage:
                'radial-gradient(circle, transparent 28%, black 34%, black 70%, transparent 100%)',
              maskImage:
                'radial-gradient(circle, transparent 28%, black 34%, black 70%, transparent 100%)',
            }}
          />
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: [0, 1.12, 1.05, 0],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: 1.32,
              times: [0, 0.24, 0.78, 1],
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute h-7 w-7 rounded-full bg-black shadow-[0_0_20px_rgba(139,92,246,0.95)]"
          />
        </div>
      )}

      <motion.button
        type="button"
        onClick={handleClick}
        disabled={isActivated}
        aria-label={ariaLabel}
        title={ariaLabel}
        animate={
          phase === 'flashing'
            ? {
                x: [0, -2, 2, -1.5, 1.5, 0],
                scale: [1, 1.08, 1.04],
                rotate: 0,
                opacity: 1,
              }
            : phase === 'vortex'
              ? {
                  x: 0,
                  rotate: [0, -22, 180, 360],
                  scale: [1.04, 1.08, 0.52, 0],
                  opacity: [1, 1, 0.8, 0],
                }
              : { x: 0, rotate: 0, scale: 1, opacity: 1 }
        }
        transition={
          phase === 'flashing'
            ? { duration: 0.36, ease: 'easeInOut' }
            : phase === 'vortex'
              ? {
                  duration: 0.96,
                  times: [0, 0.24, 0.68, 1],
                  ease: [0.32, 0, 0.2, 1],
                }
              : { duration: 0.2 }
        }
        whileHover={isActivated ? undefined : { scale: 1.05 }}
        whileTap={isActivated ? undefined : { scale: 0.94 }}
        className={`group relative flex h-10 w-10 items-center justify-center rounded-xl border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 ${
          isActivated
            ? 'border-amber-300/60 bg-amber-300/20 text-amber-200 shadow-[0_0_24px_rgba(251,191,36,0.35)]'
            : 'border-white/[0.1] bg-white/[0.04] text-zinc-300 hover:border-amber-300/40 hover:bg-amber-400/10 hover:text-amber-200 hover:shadow-[0_0_20px_rgba(251,191,36,0.18)]'
        }`}
      >
        <Moon
          size={17}
          className={`transition-all duration-200 ${
            isActivated
              ? 'scale-0 opacity-0'
              : 'group-hover:scale-0 group-hover:opacity-0'
          }`}
        />
        <Sun
          size={18}
          className={`absolute text-amber-300 transition-all duration-200 ${
            isActivated
              ? 'scale-100 opacity-100'
              : 'scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100'
          }`}
        />
      </motion.button>
    </motion.div>
  );
}

interface EasterEggOverlayProps {
  showFlash: boolean;
  showToast: boolean;
  toastMessage: string;
  dismissAriaLabel: string;
  onDismissToast: () => void;
}

export function EasterEggOverlay({
  showFlash,
  showToast,
  toastMessage,
  dismissAriaLabel,
  onDismissToast,
}: EasterEggOverlayProps) {
  if (typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <>
      {/* Blinding White Flash Overlay (~150ms peak with smooth decay) */}
      <AnimatePresence>
        {showFlash && (
          <motion.div
            data-testid="blinding-white-flash"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.96, 0.96, 0] }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 0.32,
              times: [0, 0.16, 0.56, 1],
              ease: 'easeOut',
            }}
            className="pointer-events-none fixed inset-0 z-[100] bg-white"
          />
        )}
      </AnimatePresence>

      {/* Witty Floating Persian Toast Notification */}
      <div className="pointer-events-none fixed inset-x-0 top-24 z-[90] flex justify-center px-4">
        <AnimatePresence>
          {showToast && (
            <motion.div
              data-testid="dark-mode-toast"
              role="status"
              aria-live="assertive"
              initial={{ opacity: 0, y: -16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.96 }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-auto relative flex items-center gap-3 overflow-hidden rounded-2xl border border-cyan-400/30 bg-[#07070b]/92 px-5 py-3.5 text-sm sm:text-[15px] font-medium text-white shadow-[0_18px_48px_rgba(0,0,0,0.85),0_0_32px_rgba(34,211,238,0.18)] backdrop-blur-xl"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent"
              />
              <span className="leading-relaxed">{toastMessage}</span>
              <button
                type="button"
                onClick={onDismissToast}
                aria-label={dismissAriaLabel}
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
              >
                <X size={15} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>,
    document.body,
  );
}
