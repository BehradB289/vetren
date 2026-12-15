import { AnimatePresence, motion } from 'motion/react';
import { Pointer, X } from 'lucide-react';
import type { Locale } from '../types/project';

interface AndroidTouchTipBannerProps {
  visible: boolean;
  locale: Locale;
  onDismiss: () => void;
}

export function AndroidTouchTipBanner({
  visible,
  locale,
  onDismiss,
}: AndroidTouchTipBannerProps) {
  const message =
    locale === 'fa'
      ? 'برای پیش‌نمایش انیمیشن، دست خود را روی پروژه‌ها نگه دارید'
      : 'Press and hold on project cards to preview animations';

  const dismissLabel = locale === 'fa' ? 'بستن راهنما' : 'Dismiss tip';

  return (
    <AnimatePresence initial={true}>
      {visible && (
        <motion.div
          key="android-touch-tip-banner"
          data-testid="android-touch-tip-banner"
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, height: 0, y: -12 }}
          animate={{ opacity: 1, height: 'auto', y: 0 }}
          exit={{
            opacity: 0,
            height: 0,
            y: -10,
            transition: { duration: 0.28, ease: [0.4, 0, 1, 1] },
          }}
          transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <div className="mx-auto w-full max-w-7xl px-3 pt-2.5 sm:px-6 lg:px-8">
            <div className="relative flex items-center justify-between gap-2.5 overflow-hidden rounded-xl border border-orange-500/35 bg-gradient-to-l from-orange-50/95 via-white/95 to-amber-50/95 px-2.5 py-2 shadow-[0_6px_22px_rgba(249,115,22,0.12)] backdrop-blur-md dark:border-orange-400/30 dark:from-[#1B100A]/94 dark:via-[#120B08]/94 dark:to-[#180F09]/94 dark:shadow-[0_8px_24px_rgba(249,115,22,0.18)]">
              {/* Subtle Animated Top Autumn Orange Shimmer Line */}
              <div
                aria-hidden="true"
                className="animate-mitrax-aurora pointer-events-none absolute inset-x-0 top-0 h-[1.5px]"
                style={{
                  backgroundImage:
                    'linear-gradient(90deg, transparent 4%, #EA580C 28%, #F97316 52%, #F59E0B 76%, transparent 96%)',
                }}
              />

              {/* Animated Touch-Hold Pulse Indicator + Crisp Single-Line Tip Text */}
              <div className="flex min-w-0 flex-1 items-center gap-2">
                <div className="relative flex h-6 w-6 shrink-0 items-center justify-center">
                  <motion.span
                    aria-hidden="true"
                    animate={{ scale: [0.85, 1.38, 0.85], opacity: [0.55, 0, 0.55] }}
                    transition={{
                      duration: 2.1,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="absolute inset-0 rounded-full border border-orange-500/70 dark:border-orange-400/75"
                  />
                  <span className="relative flex h-5 w-5 items-center justify-center rounded-full bg-orange-500/15 text-orange-600 dark:bg-orange-500/22 dark:text-orange-300">
                    <Pointer size={12} aria-hidden="true" />
                  </span>
                </div>

                <p className="whitespace-nowrap text-[clamp(10px,2.85vw,13px)] font-semibold tracking-tight text-zinc-800 dark:text-orange-100">
                  {message}
                </p>
              </div>

              {/* Clean Dismiss Button */}
              <button
                type="button"
                data-testid="dismiss-android-tip"
                onClick={onDismiss}
                aria-label={dismissLabel}
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-orange-500/20 bg-orange-500/10 text-orange-700 transition-colors hover:bg-orange-500/20 dark:border-orange-400/20 dark:bg-orange-500/15 dark:text-orange-200 dark:hover:bg-orange-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/70"
              >
                <X size={13} aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
