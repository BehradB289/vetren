import type { Translations } from '../data/translations';
import type { ThemeMode } from '../utils/theme';
import { VitrineLogo } from './VitrineLogo';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  t: Translations;
  theme: ThemeMode;
  onToggleTheme: (originX: number, originY: number) => void;
}

export function Navbar({ t, theme, onToggleTheme }: NavbarProps) {
  const themeAriaLabel =
    theme === 'dark' ? t.switchToLightAriaLabel : t.switchToDarkAriaLabel;

  return (
    <header className="sticky top-3 sm:top-4 z-30 mx-auto w-full max-w-7xl px-3 sm:px-6 lg:px-8">
      <div className="relative flex h-14 sm:h-16 items-center justify-between gap-2 sm:gap-4 rounded-2xl border border-zinc-200/90 bg-white/86 px-3 sm:px-6 shadow-[0_8px_30px_rgba(15,23,42,0.06)] backdrop-blur-md transition-colors duration-200 dark:border-white/[0.09] dark:bg-[#09080A]/84 dark:shadow-[0_12px_40px_rgba(0,0,0,0.75)]">
        {/* Subtle Top Glass Specular Rim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-orange-400/35 dark:via-white/15 to-transparent"
        />
        {/* Glowing Autumn Orange Bottom Border Hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 -bottom-px h-px bg-gradient-to-r from-transparent via-orange-500/70 to-transparent"
        />

        {/* Right Side (RTL Start): Minimalist Logo + Brand Name + Orange Season Box */}
        <a
          href="#top"
          className="group flex shrink-0 items-center gap-2 sm:gap-3 rounded-xl py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/70"
        >
          <VitrineLogo
            size={38}
            className="h-8 w-8 sm:h-10 sm:w-10 shrink-0 transition-transform duration-200 group-hover:scale-105"
          />
          <span className="whitespace-nowrap text-[clamp(12px,3.6vw,17px)] font-extrabold tracking-tight text-zinc-950 dark:text-white">
            {t.brandName}
          </span>
          <span
            data-testid="season-badge"
            className="inline-flex shrink-0 items-center rounded-lg border border-orange-500/70 bg-orange-500/12 px-2 py-0.5 text-[10.5px] sm:text-xs font-extrabold text-orange-600 shadow-[0_0_16px_rgba(249,115,22,0.24)] dark:border-orange-400/70 dark:bg-orange-500/18 dark:text-orange-300 dark:shadow-[0_0_18px_rgba(249,115,22,0.32)] whitespace-nowrap"
          >
            {t.seasonBadge}
          </span>
        </a>

        {/* Left Side (RTL End): Smooth Circular Expand/Contract Theme Toggle */}
        <div className="flex items-center shrink-0">
          <ThemeToggle
            theme={theme}
            ariaLabel={themeAriaLabel}
            onToggle={onToggleTheme}
          />
        </div>
      </div>
    </header>
  );
}
