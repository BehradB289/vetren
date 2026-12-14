import type { CategoryDefinition } from '../types/project';

export const CATEGORIES: readonly CategoryDefinition[] = [
  {
    id: 'all',
    label: {
      fa: 'همه',
      en: 'All',
    },
    accentClass: 'from-cyan-400/25 via-blue-500/20 to-violet-500/25 border-cyan-400/40',
    glowClass: 'shadow-[0_0_24px_rgba(34,211,238,0.22)]',
  },
  {
    id: 'medical-bio',
    label: {
      fa: 'پزشکی و زیست',
      en: 'Medical & Bio',
    },
    accentClass: 'from-emerald-400/25 via-teal-500/20 to-cyan-500/20 border-emerald-400/40',
    glowClass: 'shadow-[0_0_24px_rgba(16,185,129,0.22)]',
  },
  {
    id: 'ai',
    label: {
      fa: 'هوش مصنوعی',
      en: 'Artificial Intelligence',
    },
    accentClass: 'from-indigo-400/25 via-cyan-400/20 to-emerald-400/20 border-cyan-400/45',
    glowClass: 'shadow-[0_0_24px_rgba(56,206,248,0.26)]',
  },
  {
    id: 'coding',
    label: {
      fa: 'کدنویسی',
      en: 'Coding',
    },
    accentClass: 'from-sky-400/25 via-blue-500/20 to-indigo-500/25 border-sky-400/45',
    glowClass: 'shadow-[0_0_24px_rgba(56,189,248,0.24)]',
  },
  {
    id: 'engineering',
    label: {
      fa: 'فنی و مهندسی',
      en: 'Engineering',
    },
    accentClass: 'from-blue-500/25 via-indigo-500/20 to-cyan-500/20 border-blue-400/40',
    glowClass: 'shadow-[0_0_24px_rgba(59,130,246,0.24)]',
  },
  {
    id: 'science-research',
    label: {
      fa: 'علمی و پژوهشی',
      en: 'Science & Research',
    },
    accentClass: 'from-violet-500/25 via-purple-500/20 to-blue-500/20 border-violet-400/40',
    glowClass: 'shadow-[0_0_24px_rgba(139,92,246,0.24)]',
  },
  {
    id: 'art-design',
    label: {
      fa: 'هنر و طراحی',
      en: 'Art & Design',
    },
    accentClass: 'from-fuchsia-500/25 via-violet-500/20 to-cyan-400/20 border-violet-400/40',
    glowClass: 'shadow-[0_0_24px_rgba(167,139,250,0.24)]',
  },
] as const;
