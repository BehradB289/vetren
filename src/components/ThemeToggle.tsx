import { useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../utils/theme';

interface ThemeToggleProps {
  theme: ThemeMode;
  ariaLabel: string;
  onToggle: (originX: number, originY: number) => void;
}

export function ThemeToggle({ theme, ariaLabel, onToggle }: ThemeToggleProps) {
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const isDark = theme === 'dark';

  const handleClick = () => {
    const rect = buttonRef.current?.getBoundingClientRect();
    const cx = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const cy = rect ? rect.top + rect.height / 2 : 36;
    onToggle(cx, cy);
  };

  return (
    <motion.button
      ref={buttonRef}
      type="button"
      data-testid="theme-toggle-button"
      onClick={handleClick}
      aria-label={ariaLabel}
      title={ariaLabel}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.92 }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-orange-500/25 bg-orange-50/90 text-orange-600 shadow-[0_2px_12px_rgba(249,115,22,0.12)] transition-colors duration-200 hover:border-orange-500/55 hover:bg-orange-100 hover:shadow-[0_0_20px_rgba(249,115,22,0.28)] dark:border-orange-400/25 dark:bg-orange-500/10 dark:text-orange-300 dark:hover:border-orange-400/55 dark:hover:bg-orange-500/20 dark:hover:shadow-[0_0_22px_rgba(249,115,22,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/70"
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="sun-icon"
            initial={{ rotate: -80, scale: 0.5, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: 80, scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center"
          >
            <Sun size={18} aria-hidden="true" />
          </motion.span>
        ) : (
          <motion.span
            key="moon-icon"
            initial={{ rotate: 80, scale: 0.5, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: -80, scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center"
          >
            <Moon size={17} aria-hidden="true" />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
