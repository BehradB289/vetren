import { useCallback, useEffect, useMemo, useState } from 'react';
import { flushSync } from 'react-dom';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { PROJECTS } from './data/projects';
import { SITE_COPY } from './data/translations';
import type {
  CategoryId,
  GradeFilterId,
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
import { KindergartenResearchWeekSpotlight } from './components/KindergartenResearchWeekSpotlight';
import { BentoGridContainer } from './components/BentoGridContainer';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { MitraxCard } from './components/projects/MitraxCard';
import { OcuPilotCard } from './components/projects/OcuPilotCard';
import { NeuroSpaceCard } from './components/projects/NeuroSpaceCard';
import { B2BookTranslatorCard } from './components/projects/B2BookTranslatorCard';
import { B2CognitiveCard } from './components/projects/B2CognitiveCard';
import { NewHorizonsCard } from './components/projects/NewHorizonsCard';
import { YeastBubbleCard } from './components/projects/YeastBubbleCard';
import { RedCabbageCard } from './components/projects/RedCabbageCard';
import { FieryRocketCard } from './components/projects/FieryRocketCard';
import { NuclearClubCard } from './components/projects/NuclearClubCard';
import { IdeationGovernanceCard } from './components/projects/IdeationGovernanceCard';
import { ScienceHistoryCard } from './components/projects/ScienceHistoryCard';
import { BodyFoodsCard } from './components/projects/BodyFoodsCard';
import { NuclearReactorCard } from './components/projects/NuclearReactorCard';
import { SecretOfMotionCard } from './components/projects/SecretOfMotionCard';
import { MicrobialResistanceCard } from './components/projects/MicrobialResistanceCard';
import { EarAnatomyCard } from './components/projects/EarAnatomyCard';
import { PlantDoctorCard } from './components/projects/PlantDoctorCard';
import { LiquidDensityCard } from './components/projects/LiquidDensityCard';
import { NexusCard } from './components/projects/NexusCard';
import { SmartHomeEnergyCard } from './components/projects/SmartHomeEnergyCard';
import { FantasyCrochetCard } from './components/projects/FantasyCrochetCard';
import { SmartPeriodicTableCard } from './components/projects/SmartPeriodicTableCard';
import { CitadelGameCard } from './components/projects/CitadelGameCard';
import { BrainMriAnalyzerCard } from './components/projects/BrainMriAnalyzerCard';
import { EagleCharacteristicsCard } from './components/projects/EagleCharacteristicsCard';
import { QuailLifeCard } from './components/projects/QuailLifeCard';
import { EscapingPepperCard } from './components/projects/EscapingPepperCard';
import { DayAndNightCard } from './components/projects/DayAndNightCard';
import { SolarSystemKidsCard } from './components/projects/SolarSystemKidsCard';
import { PersianVoicePodcastCard } from './components/projects/PersianVoicePodcastCard';
import { CipherLabProCard } from './components/projects/CipherLabProCard';
import { NasaAsteroidSearchCard } from './components/projects/NasaAsteroidSearchCard';
import { PangolinLifeCard } from './components/projects/PangolinLifeCard';
import { RecycledScienceInventionsCard } from './components/projects/RecycledScienceInventionsCard';
import { CanaryLifeCard } from './components/projects/CanaryLifeCard';
import { PneumaticCraneKidsCard } from './components/projects/PneumaticCraneKidsCard';
import { RecycledFanKidsCard } from './components/projects/RecycledFanKidsCard';
import { RecycledElevatorKidsCard } from './components/projects/RecycledElevatorKidsCard';
import { SolubleInsolubleSofiaCard } from './components/projects/SolubleInsolubleSofiaCard';
import { BirdsOfPreyAliCard } from './components/projects/BirdsOfPreyAliCard';
import { MotorboatCraftAliCard } from './components/projects/MotorboatCraftAliCard';
import { FishingFocusGameRayanCard } from './components/projects/FishingFocusGameRayanCard';
import { MagicFeatherRastinCard } from './components/projects/MagicFeatherRastinCard';
import { SolubleInsolubleDelaraCard } from './components/projects/SolubleInsolubleDelaraCard';
import { PlayfulFruitsParhamCard } from './components/projects/PlayfulFruitsParhamCard';
import { SolubleInsolubleParnianCard } from './components/projects/SolubleInsolubleParnianCard';
import { PeacockBirdsIliyaCard } from './components/projects/PeacockBirdsIliyaCard';
import { AlefbatecPlatformCard } from './components/projects/AlefbatecPlatformCard';
import { MorabbiKoochoolooCard } from './components/projects/MorabbiKoochoolooCard';
import { CustomCursor } from './components/CustomCursor';

function shouldSkipPreloader(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') === '1';
}

export default function App() {
  const [isLoading, setIsLoading] = useState<boolean>(() => !shouldSkipPreloader());
  const [theme, setTheme] = useState<ThemeMode>(() => readStoredTheme());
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

  const t = SITE_COPY;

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
        dir="rtl"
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
            onDismiss={handleDismissAndroidTip}
          />

          <Navbar
            t={t}
            theme={theme}
            onToggleTheme={handleToggleTheme}
          />

          <main className="flex-1">
            <HeroHeader t={t} />
            <FilterBar
              t={t}
              selectedGrade={selectedGrade}
              onSelectGrade={setSelectedGrade}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />
            <AnimatePresence>
              {selectedGrade === 'kindergarten-elementary' && (
                <KindergartenResearchWeekSpotlight
                  key="kindergarten-research-week-spotlight"
                  pausedExternal={Boolean(selectedProject)}
                />
              )}
            </AnimatePresence>
            <BentoGridContainer
              projects={filteredProjects}
              ariaLabel={t.showcaseRegionAriaLabel}
              onSelectProject={setSelectedProject}
              renderProject={(project, onOpen) => {
                if (project.slug === 'mitrax') {
                  return <MitraxCard project={project} onOpen={onOpen} />;
                }
                if (project.slug === 'ocupilot-pro') {
                  return <OcuPilotCard project={project} onOpen={onOpen} />;
                }
                if (project.slug === 'neurospace-omega') {
                  return <NeuroSpaceCard project={project} onOpen={onOpen} />;
                }
                if (project.slug === 'b2-book-translator') {
                  return (
                    <B2BookTranslatorCard project={project} onOpen={onOpen} />
                  );
                }
                if (project.slug === 'b2-hybrid-cognitive') {
                  return <B2CognitiveCard project={project} onOpen={onOpen} />;
                }
                if (project.slug === 'new-horizons') {
                  return <NewHorizonsCard project={project} onOpen={onOpen} />;
                }
                if (project.slug === 'yeast-bubble') {
                  return <YeastBubbleCard project={project} onOpen={onOpen} />;
                }
                if (project.slug === 'red-cabbage') {
                  return <RedCabbageCard project={project} onOpen={onOpen} />;
                }
                if (project.slug === 'fiery-rocket') {
                  return <FieryRocketCard project={project} onOpen={onOpen} />;
                }
                if (project.slug === 'nuclear-club') {
                  return <NuclearClubCard project={project} onOpen={onOpen} />;
                }
                if (project.slug === 'ideation-governance') {
                  return (
                    <IdeationGovernanceCard project={project} onOpen={onOpen} />
                  );
                }
                if (project.slug === 'science-tech-history') {
                  return (
                    <ScienceHistoryCard project={project} onOpen={onOpen} />
                  );
                }
                if (project.slug === 'body-supporting-foods') {
                  return (
                    <BodyFoodsCard project={project} onOpen={onOpen} />
                  );
                }
                if (project.slug === 'nuclear-reactor-model') {
                  return (
                    <NuclearReactorCard project={project} onOpen={onOpen} />
                  );
                }
                if (project.slug === 'secret-of-motion') {
                  return (
                    <SecretOfMotionCard project={project} onOpen={onOpen} />
                  );
                }
                if (project.slug === 'microbial-resistance') {
                  return (
                    <MicrobialResistanceCard
                      project={project}
                      onOpen={onOpen}
                    />
                  );
                }
                if (project.slug === 'ear-anatomy') {
                  return <EarAnatomyCard project={project} onOpen={onOpen} />;
                }
                if (project.slug === 'plant-doctor') {
                  return <PlantDoctorCard project={project} onOpen={onOpen} />;
                }
                if (project.slug === 'liquid-density') {
                  return (
                    <LiquidDensityCard project={project} onOpen={onOpen} />
                  );
                }
                if (project.slug === 'nexus') {
                  return <NexusCard project={project} onOpen={onOpen} />;
                }
                if (project.slug === 'smart-home-energy') {
                  return (
                    <SmartHomeEnergyCard project={project} onOpen={onOpen} />
                  );
                }
                if (project.slug === 'fantasy-crochet-crafts') {
                  return (
                    <FantasyCrochetCard project={project} onOpen={onOpen} />
                  );
                }
                if (project.slug === 'smart-periodic-table') {
                  return (
                    <SmartPeriodicTableCard project={project} onOpen={onOpen} />
                  );
                }
                if (project.slug === 'citadel-of-magic-knowledge') {
                  return <CitadelGameCard project={project} onOpen={onOpen} />;
                }
                if (project.slug === 'brain-mri-ct-analyzer') {
                  return (
                    <BrainMriAnalyzerCard project={project} onOpen={onOpen} />
                  );
                }
                if (project.slug === 'eagle-characteristics') {
                  return (
                    <EagleCharacteristicsCard
                      project={project}
                      onOpen={onOpen}
                    />
                  );
                }
                if (project.slug === 'quail-life') {
                  return <QuailLifeCard project={project} onOpen={onOpen} />;
                }
                if (project.slug === 'escaping-pepper') {
                  return (
                    <EscapingPepperCard project={project} onOpen={onOpen} />
                  );
                }
                if (project.slug === 'day-and-night') {
                  return <DayAndNightCard project={project} onOpen={onOpen} />;
                }
                if (project.slug === 'solar-system-kids') {
                  return (
                    <SolarSystemKidsCard project={project} onOpen={onOpen} />
                  );
                }
                if (project.slug === 'persian-voice-podcast') {
                  return (
                    <PersianVoicePodcastCard
                      project={project}
                      onOpen={onOpen}
                    />
                  );
                }
                if (project.slug === 'cipherlab-pro') {
                  return <CipherLabProCard project={project} onOpen={onOpen} />;
                }
                if (project.slug === 'nasa-asteroid-search') {
                  return (
                    <NasaAsteroidSearchCard
                      project={project}
                      onOpen={onOpen}
                    />
                  );
                }
                if (project.slug === 'pangolin-life') {
                  return <PangolinLifeCard project={project} onOpen={onOpen} />;
                }
                if (project.slug === 'recycled-science-inventions') {
                  return (
                    <RecycledScienceInventionsCard
                      project={project}
                      onOpen={onOpen}
                    />
                  );
                }
                if (project.slug === 'canary-life') {
                  return <CanaryLifeCard project={project} onOpen={onOpen} />;
                }
                if (project.slug === 'pneumatic-crane-kids') {
                  return (
                    <PneumaticCraneKidsCard
                      project={project}
                      onOpen={onOpen}
                    />
                  );
                }
                if (project.slug === 'recycled-fan-kids') {
                  return (
                    <RecycledFanKidsCard project={project} onOpen={onOpen} />
                  );
                }
                if (project.slug === 'recycled-elevator-kids') {
                  return (
                    <RecycledElevatorKidsCard
                      project={project}
                      onOpen={onOpen}
                    />
                  );
                }
                if (project.slug === 'soluble-insoluble-sofia') {
                  return (
                    <SolubleInsolubleSofiaCard
                      project={project}
                      onOpen={onOpen}
                    />
                  );
                }
                if (project.slug === 'birds-of-prey-ali') {
                  return (
                    <BirdsOfPreyAliCard project={project} onOpen={onOpen} />
                  );
                }
                if (project.slug === 'motorboat-craft-ali') {
                  return (
                    <MotorboatCraftAliCard project={project} onOpen={onOpen} />
                  );
                }
                if (project.slug === 'fishing-focus-game-rayan') {
                  return (
                    <FishingFocusGameRayanCard
                      project={project}
                      onOpen={onOpen}
                    />
                  );
                }
                if (project.slug === 'magic-feather-rastin') {
                  return (
                    <MagicFeatherRastinCard
                      project={project}
                      onOpen={onOpen}
                    />
                  );
                }
                if (project.slug === 'soluble-insoluble-delara') {
                  return (
                    <SolubleInsolubleDelaraCard
                      project={project}
                      onOpen={onOpen}
                    />
                  );
                }
                if (project.slug === 'playful-fruits-parham') {
                  return (
                    <PlayfulFruitsParhamCard
                      project={project}
                      onOpen={onOpen}
                    />
                  );
                }
                if (project.slug === 'soluble-insoluble-parnian') {
                  return (
                    <SolubleInsolubleParnianCard
                      project={project}
                      onOpen={onOpen}
                    />
                  );
                }
                if (project.slug === 'peacock-birds-iliya') {
                  return (
                    <PeacockBirdsIliyaCard project={project} onOpen={onOpen} />
                  );
                }
                if (project.slug === 'alefbatec-school-platform') {
                  return (
                    <AlefbatecPlatformCard project={project} onOpen={onOpen} />
                  );
                }
                if (project.slug === 'morabbi-koochooloo') {
                  return (
                    <MorabbiKoochoolooCard project={project} onOpen={onOpen} />
                  );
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
