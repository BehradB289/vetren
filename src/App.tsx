import { useCallback, useEffect, useMemo, useState } from 'react';
import { flushSync } from 'react-dom';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { PROJECTS } from './data/projects';
import { TRANSLATIONS } from './data/translations';
import type {
  CategoryId,
  GradeFilterId,
  Locale,
  ProjectItem,
} from './types/project';
import { filterProjects } from './utils/projects';
import {
  persistTheme,
  readStoredTheme,
  runCircularThemeTransition,
  type ThemeMode,
} from './utils/theme';
import {
  dismissAndroidTip,
  isAndroidTipDismissed,
  shouldShowAndroidTouchTip,
} from './utils/device';
import { LoadingScreen } from './components/LoadingScreen';
import { AndroidTouchTipBanner } from './components/AndroidTouchTipBanner';
import { Navbar } from './components/Navbar';
import { HeroHeader } from './components/HeroHeader';
import { FilterBar } from './components/FilterBar';
import { BentoGridContainer } from './components/BentoGridContainer';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { MitraxCard } from './components/projects/MitraxCard';
import { CustomCursor } from './components/CustomCursor';

function shouldSkipPreloader(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') === '1';
}

export default function App() {
  const [isLoading, setIsLoading] = useState<boolean>(() => !shouldSkipPreloader());
  const [theme, setTheme] = useState<ThemeMode>(() => readStoredTheme());
  const [locale, setLocale] = useState<Locale>('fa');
  const [selectedGrade, setSelectedGrade] = useState<GradeFilterId>('all');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [showAndroidTip, setShowAndroidTip] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof navigator === 'undefined') {
      return false;
    }
    return (
      shouldShowAndroidTouchTip(navigator.userAgent, window.location.search) &&
      !isAndroidTipDismissed()
    );
  });

  const handleDismissAndroidTip = useCallback(() => {
    dismissAndroidTip();
    setShowAndroidTip(false);
  }, []);

  const t = TRANSLATIONS[locale];

  // Keep HTML lang & dir synced with active locale (default Persian RTL)
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'fa' ? 'rtl' : 'ltr';
  }, [locale]);

  // Keep `.dark` class and persisted preference synced cleanly
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    persistTheme(theme);
  }, [theme]);

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  const handleToggleTheme = useCallback(
    (originX: number, originY: number) => {
      const nextTheme: ThemeMode = theme === 'dark' ? 'light' : 'dark';
      runCircularThemeTransition(nextTheme, originX, originY, () => {
        document.documentElement.classList.toggle('dark', nextTheme === 'dark');
        persistTheme(nextTheme);
        flushSync(() => {
          setTheme(nextTheme);
        });
      });
    },
    [theme],
  );

  const filteredProjects = useMemo(
    () =>
      filterProjects(PROJECTS, selectedCategory, searchQuery, selectedGrade),
    [selectedCategory, searchQuery, selectedGrade],
  );

  return (
    <MotionConfig reducedMotion="user">
      <div
        id="top"
        dir={locale === 'fa' ? 'rtl' : 'ltr'}
        className="relative min-h-dvh bg-[#FAF9F7] text-zinc-950 dark:bg-[#050507] dark:text-zinc-100"
      >
        {/* Full-Screen Adaptive Preloader (~2.2s) */}
        <AnimatePresence>
          {isLoading && (
            <LoadingScreen
              key="seasonal-expo-preloader"
              durationMs={2200}
              brandName={t.brandName}
              seasonBadge={t.seasonBadge}
              ariaLabel={t.loadingAriaLabel}
              onComplete={handleLoadingComplete}
            />
          )}
        </AnimatePresence>

        {/* Lightweight Pure Radial Ambient Glows (Zero Heavy Blur Filters for 60fps on Every Device) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 overflow-hidden"
        >
          <div
            className="absolute -top-36 -left-32 h-[540px] w-[540px] opacity-90 dark:opacity-100"
            style={{
              background:
                'radial-gradient(circle, rgba(249, 115, 22, 0.13) 0%, rgba(251, 146, 60, 0.05) 42%, transparent 72%)',
            }}
          />
          <div
            className="absolute top-10 -right-40 h-[480px] w-[480px] opacity-80 dark:opacity-100"
            style={{
              background:
                'radial-gradient(circle, rgba(245, 158, 11, 0.1) 0%, rgba(234, 88, 12, 0.04) 46%, transparent 72%)',
            }}
          />
        </div>

        {/* Main Showcase Shell */}
        <motion.div
          initial={false}
          animate={{
            opacity: isLoading ? 0 : 1,
            scale: isLoading ? 0.99 : 1,
          }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex min-h-dvh flex-col"
        >
          <AndroidTouchTipBanner
            visible={showAndroidTip && !isLoading}
            locale={locale}
            onDismiss={handleDismissAndroidTip}
          />

          <Navbar
            locale={locale}
            t={t}
            theme={theme}
            onChangeLocale={setLocale}
            onToggleTheme={handleToggleTheme}
          />

          <main className="flex-1">
            <HeroHeader t={t} />
            <FilterBar
              locale={locale}
              t={t}
              selectedGrade={selectedGrade}
              onSelectGrade={setSelectedGrade}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />
            <BentoGridContainer
              projects={filteredProjects}
              ariaLabel={t.showcaseRegionAriaLabel}
              onSelectProject={setSelectedProject}
              renderProject={(project, onOpen) => {
                if (project.slug === 'mitrax') {
                  return <MitraxCard project={project} onOpen={onOpen} />;
                }
                return null;
              }}
            />
          </main>
        </motion.div>

        {/* Project Detail Modal */}
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        {/* Sleek Lightweight Desktop Fine-Pointer Custom Cursor */}
        <CustomCursor />
      </div>
    </MotionConfig>
  );
}
