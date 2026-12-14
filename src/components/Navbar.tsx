import { AnimatePresence, motion } from 'motion/react';
import type { Locale } from '../types/project';
import type { Translations } from '../data/translations';
import { VitrineLogo } from './VitrineLogo';
import { ThemeEasterEggButton } from './ThemeEasterEgg';

interface NavbarProps {
  locale: Locale;
  t: Translations;
  onChangeLocale: (next: Locale) => void;
  isThemeButtonRemoved: boolean;
  onTriggerThemeEasterEgg: () => void;
  onRemoveThemeButton: () => void;
}

export function Navbar({
  locale,
  t,
  onChangeLocale,
  isThemeButtonRemoved,
  onTriggerThemeEasterEgg,
  onRemoveThemeButton,
}: NavbarProps) {
  return (
    <header className="sticky top-3 sm:top-4 z-30 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="relative flex h-15 sm:h-16 items-center justify-between gap-4 rounded-2xl border border-white/[0.09] bg-[#050508]/80 px-4 sm:px-6 shadow-[0_12px_40px_rgba(0,0,0,0.75)] backdrop-blur-xl">
        {/* Subtle Top Glass Specular Rim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
        />
        {/* Subtle Glowing Bottom Border Hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 -bottom-px h-px bg-gradient-to-r from-transparent via-cyan-400/55 via-50% to-transparent"
        />

        {/* Right Side (RTL Start): Minimalist Logo Mark + Brand Title */}
        <a
          href="#top"
          className="group flex items-center gap-3 whitespace-nowrap shrink-0 rounded-xl py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
        >
          <VitrineLogo
            size={32}
            className="transition-transform duration-200 group-hover:scale-105"
          />
          <span className="text-lg sm:text-xl font-extrabold tracking-tight text-white">
            {t.brandName}
          </span>
        </a>

        {/* Left Side (RTL End): Language Switcher + Theme Toggle Easter Egg */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {/* FA / EN Language Switcher */}
          <div
            role="group"
            aria-label={t.languageSwitchAriaLabel}
            dir="ltr"
            className="relative flex items-center rounded-xl border border-white/[0.09] bg-black/70 p-1"
          >
            {(['fa', 'en'] as const).map((lang) => {
              const isActive = locale === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => onChangeLocale(lang)}
                  aria-pressed={isActive}
                  className={`relative z-10 min-w-[40px] rounded-lg px-2.5 py-1.5 text-xs font-bold tracking-wider transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 ${
                    isActive ? 'text-white' : 'text-zinc-500 hover:text-zinc-200'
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
                      className="absolute inset-0 -z-10 rounded-lg border border-cyan-400/35 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-violet-500/20 shadow-[0_0_16px_rgba(34,211,238,0.22)]"
                    />
                  )}
                  {lang.toUpperCase()}
                </button>
              );
            })}
          </div>

          {/* Interactive Dark Mode Easter Egg Toggle */}
          <AnimatePresence mode="popLayout">
            {!isThemeButtonRemoved && (
              <ThemeEasterEggButton
                key="theme-easter-egg-btn"
                ariaLabel={t.themeToggleAriaLabel}
                onTriggerEasterEgg={onTriggerThemeEasterEgg}
                onDisappearComplete={onRemoveThemeButton}
              />
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
