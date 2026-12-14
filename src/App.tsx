import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { PROJECTS } from './data/projects';
import { TRANSLATIONS } from './data/translations';
import type { CategoryId, Locale, ProjectItem } from './types/project';
import { filterProjects } from './utils/projects';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { HeroHeader } from './components/HeroHeader';
import { FilterBar } from './components/FilterBar';
import { BentoGridContainer } from './components/BentoGridContainer';
import { EasterEggOverlay } from './components/ThemeEasterEgg';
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
  const [locale, setLocale] = useState<Locale>('fa');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Dark-mode-only Easter Egg state (button permanently removed for the session)
  const [isThemeButtonRemoved, setIsThemeButtonRemoved] = useState(false);
  const [showWhiteFlash, setShowWhiteFlash] = useState(false);
  const [showEasterEggToast, setShowEasterEggToast] = useState(false);

  const flashTimerRef = useRef<number | null>(null);
  const toastDelayTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const t = TRANSLATIONS[locale];

  // Keep HTML lang & dir synced with active locale (default Persian RTL)
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'fa' ? 'rtl' : 'ltr';
  }, [locale]);

  useEffect(() => {
    return () => {
      if (flashTimerRef.current !== null) {
        window.clearTimeout(flashTimerRef.current);
      }
      if (toastDelayTimerRef.current !== null) {
        window.clearTimeout(toastDelayTimerRef.current);
      }
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  const handleTriggerThemeEasterEgg = useCallback(() => {
    setShowWhiteFlash(true);

    if (flashTimerRef.current !== null) {
      window.clearTimeout(flashTimerRef.current);
    }
    flashTimerRef.current = window.setTimeout(() => {
      setShowWhiteFlash(false);
    }, 340);

    if (toastDelayTimerRef.current !== null) {
      window.clearTimeout(toastDelayTimerRef.current);
    }
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }

    // Reveal the toast right as the blinding white flash finishes clearing
    toastDelayTimerRef.current = window.setTimeout(() => {
      setShowEasterEggToast(true);
      toastTimerRef.current = window.setTimeout(() => {
        setShowEasterEggToast(false);
      }, 5600);
    }, 240);
  }, []);

  const handleRemoveThemeButton = useCallback(() => {
    setIsThemeButtonRemoved(true);
  }, []);

  const handleDismissToast = useCallback(() => {
    setShowEasterEggToast(false);
    if (toastDelayTimerRef.current !== null) {
      window.clearTimeout(toastDelayTimerRef.current);
    }
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
  }, []);

  const filteredProjects = useMemo(
    () => filterProjects(PROJECTS, selectedCategory, searchQuery),
    [selectedCategory, searchQuery],
  );

  return (
    <MotionConfig reducedMotion="user">
      <div
        id="top"
        dir={locale === 'fa' ? 'rtl' : 'ltr'}
        className="relative min-h-dvh bg-black text-zinc-100"
      >
        {/* Full-Screen Pitch-Black Preloader (~2.5s) */}
        <AnimatePresence>
          {isLoading && (
            <LoadingScreen
              key="vitrine-preloader"
              durationMs={2500}
              ariaLabel={t.loadingAriaLabel}
              onComplete={handleLoadingComplete}
            />
          )}
        </AnimatePresence>

        {/* Subtle Atmospheric Ambient Lighting Canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 overflow-hidden"
        >
          <div
            className="absolute -top-40 -left-36 h-[520px] w-[520px] rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(34, 211, 238, 0.085) 0%, rgba(59, 130, 246, 0.045) 45%, transparent 72%)',
            }}
          />
          <div
            className="absolute top-12 -right-44 h-[460px] w-[460px] rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(139, 92, 246, 0.08) 0%, rgba(16, 185, 129, 0.03) 48%, transparent 72%)',
            }}
          />
          <div
            className="absolute inset-x-0 top-0 h-px opacity-30"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(255,255,255,0.22), transparent)',
            }}
          />
        </div>

        {/* Main Showcase Shell */}
        <motion.div
          initial={false}
          animate={{
            opacity: isLoading ? 0 : 1,
            scale: isLoading ? 0.985 : 1,
          }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex min-h-dvh flex-col"
        >
          <Navbar
            locale={locale}
            t={t}
            onChangeLocale={setLocale}
            isThemeButtonRemoved={isThemeButtonRemoved}
            onTriggerThemeEasterEgg={handleTriggerThemeEasterEgg}
            onRemoveThemeButton={handleRemoveThemeButton}
          />

          <main className="flex-1">
            <HeroHeader t={t} />
            <FilterBar
              locale={locale}
              t={t}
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

        {/* Sleek Laptop/Desktop Fine-Pointer Custom Cursor */}
        <CustomCursor />

        {/* Portal Overlay for Blinding Flash & Witty Dark-Mode Toast */}
        <EasterEggOverlay
          showFlash={showWhiteFlash}
          showToast={showEasterEggToast}
          toastMessage={t.easterEggToast}
          dismissAriaLabel={t.dismissToastAriaLabel}
          onDismissToast={handleDismissToast}
        />
      </div>
    </MotionConfig>
  );
}
