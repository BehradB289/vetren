import { motion } from 'motion/react';
import type { Translations } from '../data/translations';

interface HeroHeaderProps {
  t: Translations;
}

export function HeroHeader({ t }: HeroHeaderProps) {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 pt-8 pb-5 sm:px-6 sm:pt-11 sm:pb-7 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-start gap-3.5"
      >
        {/* Subtle Glowing Autumn Orange Festival Pill Badge */}
        <div className="relative inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-orange-500/35 bg-orange-50/90 px-3.5 sm:px-4 py-1.5 text-[clamp(11px,3vw,13px)] font-semibold text-orange-700 shadow-[0_4px_20px_rgba(249,115,22,0.12)] dark:border-orange-400/35 dark:bg-orange-500/[0.12] dark:text-orange-200 dark:shadow-[0_0_24px_rgba(249,115,22,0.18)]">
          <span>{t.festivalBadge}</span>
        </div>

        {/* Main Display Heading */}
        <h1 className="whitespace-nowrap text-[clamp(24px,6.8vw,42px)] font-black leading-[1.28] tracking-tight text-zinc-950 dark:bg-gradient-to-l dark:from-white dark:via-white dark:to-orange-100/90 dark:bg-clip-text dark:text-transparent">
          {t.showcaseTitle}
        </h1>
      </motion.div>
    </section>
  );
}
