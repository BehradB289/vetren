import type { Locale } from '../types/project';

export interface Translations {
  brandName: string;
  festivalBadge: string;
  showcaseTitle: string;
  searchPlaceholder: string;
  searchAriaLabel: string;
  clearSearchAriaLabel: string;
  categoryFilterAriaLabel: string;
  languageSwitchAriaLabel: string;
  themeToggleAriaLabel: string;
  easterEggToast: string;
  dismissToastAriaLabel: string;
  showcaseRegionAriaLabel: string;
  loadingAriaLabel: string;
}

export const TRANSLATIONS: Record<Locale, Translations> = {
  fa: {
    brandName: 'ویترین',
    festivalBadge: 'جشنواره آنلاین پروژه‌های دانش‌آموزی',
    showcaseTitle: 'ویترین آثار و پروژه‌ها',
    searchPlaceholder: 'جستجو در پروژه‌ها...',
    searchAriaLabel: 'جستجو در پروژه‌ها',
    clearSearchAriaLabel: 'پاک کردن جستجو',
    categoryFilterAriaLabel: 'فیلتر دسته‌بندی پروژه‌ها',
    languageSwitchAriaLabel: 'تغییر زبان نمایش',
    themeToggleAriaLabel: 'تغییر به حالت روشن',
    easterEggToast: 'آخ چشمام! اینجا فقط تم تاریک داریم 😎',
    dismissToastAriaLabel: 'بستن پیام',
    showcaseRegionAriaLabel: 'شبکه نمایش پروژه‌ها',
    loadingAriaLabel: 'در حال بارگذاری ویترین',
  },
  en: {
    brandName: 'Vitrine',
    festivalBadge: 'Online Student Project Festival',
    showcaseTitle: 'Project & Creation Showcase',
    searchPlaceholder: 'Search projects...',
    searchAriaLabel: 'Search projects',
    clearSearchAriaLabel: 'Clear search',
    categoryFilterAriaLabel: 'Filter projects by category',
    languageSwitchAriaLabel: 'Switch display language',
    themeToggleAriaLabel: 'Switch to light mode',
    easterEggToast: 'آخ چشمام! اینجا فقط تم تاریک داریم 😎',
    dismissToastAriaLabel: 'Dismiss notice',
    showcaseRegionAriaLabel: 'Project showcase grid',
    loadingAriaLabel: 'Loading Vitrine',
  },
};
