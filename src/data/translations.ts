import type { Locale } from '../types/project';

export interface Translations {
  brandName: string;
  seasonBadge: string;
  festivalBadge: string;
  showcaseTitle: string;
  searchPlaceholder: string;
  searchAriaLabel: string;
  clearSearchAriaLabel: string;
  gradeFilterAriaLabel: string;
  categoryFilterAriaLabel: string;
  languageSwitchAriaLabel: string;
  switchToDarkAriaLabel: string;
  switchToLightAriaLabel: string;
  showcaseRegionAriaLabel: string;
  loadingAriaLabel: string;
}

export const TRANSLATIONS: Record<Locale, Translations> = {
  fa: {
    brandName: 'نمایشگاه دانش‌آموزی فصلی',
    seasonBadge: 'پاییز',
    festivalBadge: 'جشنواره آنلاین پروژه‌های دانش‌آموزی',
    showcaseTitle: 'آثار و پروژه‌های برگزیده',
    searchPlaceholder: 'جستجو در پروژه‌ها...',
    searchAriaLabel: 'جستجو در پروژه‌ها',
    clearSearchAriaLabel: 'پاک کردن جستجو',
    gradeFilterAriaLabel: 'تفکیک مقاطع تحصیلی پروژه‌ها',
    categoryFilterAriaLabel: 'فیلتر دسته‌بندی پروژه‌ها',
    languageSwitchAriaLabel: 'تغییر زبان نمایش',
    switchToDarkAriaLabel: 'تغییر به تم تاریک',
    switchToLightAriaLabel: 'تغییر به تم روشن',
    showcaseRegionAriaLabel: 'شبکه نمایش پروژه‌ها',
    loadingAriaLabel: 'در حال بارگذاری نمایشگاه دانش‌آموزی فصلی',
  },
  en: {
    brandName: 'Seasonal Student Expo',
    seasonBadge: 'Autumn',
    festivalBadge: 'Online Student Project Exhibition',
    showcaseTitle: 'Featured Student Projects',
    searchPlaceholder: 'Search projects...',
    searchAriaLabel: 'Search projects',
    clearSearchAriaLabel: 'Clear search',
    gradeFilterAriaLabel: 'Filter projects by grade level',
    categoryFilterAriaLabel: 'Filter projects by category',
    languageSwitchAriaLabel: 'Switch display language',
    switchToDarkAriaLabel: 'Switch to dark theme',
    switchToLightAriaLabel: 'Switch to light theme',
    showcaseRegionAriaLabel: 'Project showcase grid',
    loadingAriaLabel: 'Loading Seasonal Student Expo',
  },
};
