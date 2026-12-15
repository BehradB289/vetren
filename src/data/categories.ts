import type { CategoryDefinition } from '../types/project';

export const CATEGORIES: readonly CategoryDefinition[] = [
  {
    id: 'all',
    label: {
      fa: 'همه',
      en: 'All',
    },
    accentClass:
      'from-orange-500 via-orange-500 to-amber-500 border-orange-500/80 dark:from-orange-500/30 dark:via-amber-500/22 dark:to-orange-600/28 dark:border-orange-400/55',
    glowClass:
      'shadow-[0_6px_20px_rgba(249,115,22,0.28)] dark:shadow-[0_0_22px_rgba(249,115,22,0.3)]',
  },
  {
    id: 'medical-bio',
    label: {
      fa: 'پزشکی و زیست',
      en: 'Medical & Bio',
    },
    accentClass:
      'from-orange-500 via-orange-500 to-amber-500 border-orange-500/80 dark:from-orange-500/28 dark:via-amber-500/20 dark:to-orange-600/25 dark:border-orange-400/50',
    glowClass:
      'shadow-[0_6px_20px_rgba(249,115,22,0.26)] dark:shadow-[0_0_22px_rgba(249,115,22,0.28)]',
  },
  {
    id: 'ai',
    label: {
      fa: 'هوش مصنوعی',
      en: 'Artificial Intelligence',
    },
    accentClass:
      'from-orange-600 via-orange-500 to-amber-500 border-orange-500/85 dark:from-orange-500/32 dark:via-amber-500/24 dark:to-orange-400/25 dark:border-orange-400/60',
    glowClass:
      'shadow-[0_6px_22px_rgba(234,88,12,0.3)] dark:shadow-[0_0_24px_rgba(249,115,22,0.32)]',
  },
  {
    id: 'coding',
    label: {
      fa: 'کدنویسی',
      en: 'Coding',
    },
    accentClass:
      'from-orange-500 via-amber-500 to-orange-600 border-orange-500/80 dark:from-amber-500/28 dark:via-orange-500/22 dark:to-orange-600/25 dark:border-amber-400/55',
    glowClass:
      'shadow-[0_6px_20px_rgba(249,115,22,0.26)] dark:shadow-[0_0_22px_rgba(245,158,11,0.28)]',
  },
  {
    id: 'engineering',
    label: {
      fa: 'فنی و مهندسی',
      en: 'Engineering',
    },
    accentClass:
      'from-orange-500 via-orange-500 to-amber-500 border-orange-500/80 dark:from-orange-500/28 dark:via-amber-500/20 dark:to-orange-600/25 dark:border-orange-400/50',
    glowClass:
      'shadow-[0_6px_20px_rgba(249,115,22,0.26)] dark:shadow-[0_0_22px_rgba(249,115,22,0.28)]',
  },
  {
    id: 'science-research',
    label: {
      fa: 'علمی و پژوهشی',
      en: 'Science & Research',
    },
    accentClass:
      'from-orange-500 via-orange-500 to-amber-500 border-orange-500/80 dark:from-orange-500/28 dark:via-amber-500/20 dark:to-orange-600/25 dark:border-orange-400/50',
    glowClass:
      'shadow-[0_6px_20px_rgba(249,115,22,0.26)] dark:shadow-[0_0_22px_rgba(249,115,22,0.28)]',
  },
  {
    id: 'art-design',
    label: {
      fa: 'هنر و طراحی',
      en: 'Art & Design',
    },
    accentClass:
      'from-orange-500 via-amber-500 to-orange-500 border-orange-500/80 dark:from-orange-500/28 dark:via-amber-500/22 dark:to-orange-500/25 dark:border-orange-400/50',
    glowClass:
      'shadow-[0_6px_20px_rgba(249,115,22,0.26)] dark:shadow-[0_0_22px_rgba(249,115,22,0.28)]',
  },
] as const;
