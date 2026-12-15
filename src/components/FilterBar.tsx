import { motion } from 'motion/react';
import { BookOpen, GraduationCap, Layers, Search, X } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { GRADE_LEVELS } from '../data/grades';
import type { CategoryId, GradeFilterId, Locale } from '../types/project';
import type { Translations } from '../data/translations';

interface FilterBarProps {
  locale: Locale;
  t: Translations;
  selectedGrade: GradeFilterId;
  onSelectGrade: (grade: GradeFilterId) => void;
  selectedCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

function GradeIcon({ id }: { id: GradeFilterId }) {
  if (id === 'kindergarten-elementary') {
    return <BookOpen size={14} className="shrink-0" aria-hidden="true" />;
  }
  if (id === 'secondary') {
    return <GraduationCap size={15} className="shrink-0" aria-hidden="true" />;
  }
  return <Layers size={14} className="shrink-0" aria-hidden="true" />;
}

export function FilterBar({
  locale,
  t,
  selectedGrade,
  onSelectGrade,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
}: FilterBarProps) {
  return (
    <section className="mx-auto w-full max-w-7xl space-y-3.5 px-4 pb-6 sm:px-6 sm:pb-8 lg:px-8">
      {/* Educational Stage Division: All Levels | Kindergarten & Elementary | Secondary */}
      <div className="flex items-center">
        <div
          role="tablist"
          aria-label={t.gradeFilterAriaLabel}
          data-testid="grade-filter-bar"
          className="inline-flex w-full sm:w-auto items-center justify-between sm:justify-start gap-1 sm:gap-1.5 rounded-2xl border border-orange-500/20 bg-white/90 p-1.5 shadow-[0_4px_20px_rgba(249,115,22,0.06)] backdrop-blur-md dark:border-orange-400/20 dark:bg-[#0B090A]/88 dark:shadow-[0_6px_24px_rgba(0,0,0,0.5)]"
        >
          {GRADE_LEVELS.map((grade) => {
            const isActive = selectedGrade === grade.id;
            return (
              <button
                key={grade.id}
                type="button"
                role="tab"
                data-testid={`grade-tab-${grade.id}`}
                aria-selected={isActive}
                onClick={() => onSelectGrade(grade.id)}
                className={`relative z-10 flex flex-1 sm:flex-initial min-h-[38px] sm:min-h-[40px] items-center justify-center gap-1.5 rounded-xl px-2.5 sm:px-4 py-1.5 sm:py-2 text-[clamp(11px,3vw,13.5px)] font-bold whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/70 ${
                  isActive
                    ? 'text-white'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeGradePill"
                    transition={{
                      type: 'spring',
                      stiffness: 420,
                      damping: 34,
                    }}
                    className="absolute inset-0 -z-10 rounded-xl border border-orange-500/80 bg-gradient-to-l from-orange-600 via-orange-500 to-amber-500 shadow-[0_4px_16px_rgba(249,115,22,0.32)] dark:border-orange-400/50 dark:from-orange-500/35 dark:via-amber-500/25 dark:to-orange-600/32 dark:shadow-[0_0_22px_rgba(249,115,22,0.28)]"
                  />
                )}
                <GradeIcon id={grade.id} />
                <span>{grade.label[locale]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Filter Pills + Search Input */}
      <div className="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
        {/* Interactive Glowing Orange Category Filter Pills */}
        <div
          role="tablist"
          aria-label={t.categoryFilterAriaLabel}
          className="no-scrollbar flex items-center gap-1.5 overflow-x-auto scroll-px-3 rounded-2xl border border-zinc-200/90 bg-white/88 p-1.5 shadow-[0_4px_20px_rgba(15,23,42,0.04)] backdrop-blur-md dark:border-white/[0.08] dark:bg-[#09080A]/85 dark:shadow-none"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={(event) => {
                  onSelectCategory(category.id);
                  event.currentTarget.scrollIntoView({
                    behavior: 'smooth',
                    inline: 'center',
                    block: 'nearest',
                  });
                }}
                className={`relative z-10 min-h-[40px] rounded-xl px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/70 ${
                  isActive
                    ? 'text-white'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeCategoryPill"
                    transition={{
                      type: 'spring',
                      stiffness: 420,
                      damping: 34,
                    }}
                    className={`absolute inset-0 -z-10 rounded-xl border bg-gradient-to-l ${category.accentClass} ${category.glowClass}`}
                  />
                )}
                {category.label[locale]}
              </button>
            );
          })}
        </div>

        {/* Compact Adaptive Glassmorphic Search Input */}
        <div className="group relative flex w-full lg:w-72 xl:w-80 shrink-0 items-center rounded-2xl border border-zinc-200/90 bg-white/88 shadow-[0_4px_20px_rgba(15,23,42,0.04)] backdrop-blur-md transition-all duration-200 focus-within:border-orange-500/60 focus-within:shadow-[0_0_24px_rgba(249,115,22,0.18)] dark:border-white/[0.09] dark:bg-[#09080A]/85 dark:shadow-none dark:focus-within:border-orange-400/55 dark:focus-within:shadow-[0_0_24px_rgba(249,115,22,0.22)]">
          <Search
            size={17}
            aria-hidden="true"
            className="pointer-events-none ms-3.5 shrink-0 text-zinc-400 transition-colors duration-150 group-focus-within:text-orange-500 dark:text-zinc-500 dark:group-focus-within:text-orange-400"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder={t.searchPlaceholder}
            aria-label={t.searchAriaLabel}
            className="h-12 w-full bg-transparent px-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none dark:text-zinc-100 dark:placeholder:text-zinc-500 [&::-webkit-search-cancel-button]:hidden"
          />
          {searchQuery.length > 0 && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label={t.clearSearchAriaLabel}
              className="me-2 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-800 dark:hover:bg-white/[0.08] dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/70"
            >
              <X size={15} />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
