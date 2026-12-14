import { motion } from 'motion/react';
import type { Translations } from '../data/translations';

interface HeroHeaderProps {
  t: Translations;
}

export function HeroHeader({ t }: HeroHeaderProps) {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 pt-8 pb-5 sm:px-6 sm:pt-11 sm:pb-7 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-start gap-3.5"
      >
        {/* Subtle Glowing Festival Pill Badge */}
        <div className="relative inline-flex items-center rounded-full border border-cyan-400/25 bg-gradient-to-l from-cyan-500/[0.11] via-blue-500/[0.08] to-violet-500/[0.11] px-4 py-1.5 text-xs sm:text-[13px] font-medium text-cyan-200/95 shadow-[0_0_24px_rgba(34,211,238,0.12)] backdrop-blur-md">
          <span>{t.festivalBadge}</span>
        </div>

        {/* Main Display Heading */}
        <h1 className="max-w-3xl text-balance bg-gradient-to-l from-white via-white to-zinc-200 bg-clip-text text-3xl sm:text-4xl lg:text-[2.65rem] font-black leading-[1.28] tracking-tight text-transparent">
          {t.showcaseTitle}
        </h1>
      </motion.div>
    </section>
  );
}
