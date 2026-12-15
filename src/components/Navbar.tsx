import { motion } from 'motion/react';
import type { Locale } from '../types/project';
import type { Translations } from '../data/translations';
import type { ThemeMode } from '../utils/theme';
import { VitrineLogo } from './VitrineLogo';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  locale: Locale;
  t: Translations;
  theme: ThemeMode;
  onChangeLocale: (next: Locale) => void;
  onToggleTheme: (originX: number, originY: number) => void;
}

export function Navbar({
  locale,
  t,
  theme,
  onChangeLocale,
  onToggleTheme,
}: NavbarProps) {
  const themeAriaLabel =
    theme === 'dark' ? t.switchToLightAriaLabel : t.switchToDarkAriaLabel;

  return (
    <header className="sticky top-3 sm:top-4 z-30 mx-auto w-full max-w-7xl px-3 sm:px-6 lg:px-8">
      <div className="relative flex h-14 sm:h-16 items-center justify-between gap-2 sm:gap-4 rounded-2xl border border-zinc-200/90 bg-white/86 px-2.5 sm:px-6 shadow-[0_8px_30px_rgba(15,23,42,0.06)] backdrop-blur-md transition-colors duration-200 dark:border-white/[0.09] dark:bg-[#09080A]/84 dark:shadow-[0_12px_40px_rgba(0,0,0,0.75)]">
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
          className="group flex shrink-0 items-center gap-1.5 sm:gap-3 rounded-xl py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/70"
        >
          <VitrineLogo
            size={38}
            className="h-7.5 w-7.5 sm:h-10 sm:w-10 shrink-0 transition-transform duration-200 group-hover:scale-105"
          />
          <span className="whitespace-nowrap text-[clamp(10.5px,3.05vw,17px)] font-extrabold tracking-tight text-zinc-950 dark:text-white">
            {t.brandName}
          </span>
          <span
            data-testid="season-badge"
            className="inline-flex shrink-0 items-center rounded-lg border border-orange-500/70 bg-orange-500/12 px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-xs font-extrabold text-orange-600 shadow-[0_0_16px_rgba(249,115,22,0.24)] dark:border-orange-400/70 dark:bg-orange-500/18 dark:text-orange-300 dark:shadow-[0_0_18px_rgba(249,115,22,0.32)] whitespace-nowrap"
          >
            {t.seasonBadge}
          </span>
        </a>

        {/* Left Side (RTL End): Language Switcher + Smooth Theme Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* FA / EN Language Switcher */}
          <div
            role="group"
            aria-label={t.languageSwitchAriaLabel}
            dir="ltr"
            className="relative flex items-center rounded-xl border border-zinc-200/90 bg-zinc-100/90 p-0.5 sm:p-1 dark:border-white/[0.09] dark:bg-black/70"
          >
            {(['fa', 'en'] as const).map((lang) => {
              const isActive = locale === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => onChangeLocale(lang)}
                  aria-pressed={isActive}
                  className={`relative z-10 min-w-[28px] sm:min-w-[40px] rounded-lg px-1.5 sm:px-2.5 py-1 sm:py-1.5 text-[11px] sm:text-xs font-bold tracking-wider transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/70 ${
                    isActive
                      ? 'text-white'
                      : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeLocalePill"
                      transition={{
                        type: 'spring',
                        stiffness: 460,
                        damping: 34,
                      }}
                      className="absolute inset-0 -z-10 rounded-lg border border-orange-500/80 bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 shadow-[0_3px_14px_rgba(249,115,22,0.32)] dark:border-orange-400/45 dark:from-orange-500/35 dark:via-amber-500/25 dark:to-orange-600/30 dark:shadow-[0_0_16px_rgba(249,115,22,0.28)]"
                    />
                  )}
                  {lang.toUpperCase()}
                </button>
              );
            })}
          </div>

          {/* Smooth Circular Expand/Contract Theme Toggle */}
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
