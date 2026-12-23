import test from 'node:test';
import assert from 'node:assert/strict';
import { CATEGORIES } from '../data/categories';
import { GRADE_LEVELS } from '../data/grades';
import { PROJECTS } from '../data/projects';
import {
  filterProjects,
  getBentoSpanClass,
  normalizeSearchText,
} from './projects';
import {
  buildProjectMediaManifest,
  getProjectMediaUrl,
  resolvePublicAssetUrl,
} from './media';
import { computeTransitionRadius, getInitialTheme } from './theme';
import { isAndroidUserAgent, shouldShowAndroidTouchTip } from './device';

test('PROJECTS registry contains all 50 projects with Behrad’s 5 flagships first and correct media tab order', () => {
  assert.equal(PROJECTS.length, 50);
  assert.equal(PROJECTS[0].slug, 'mitrax');
  assert.equal(PROJECTS[1].slug, 'ocupilot-pro');
  assert.equal(PROJECTS[2].slug, 'neurospace-omega');
  assert.equal(PROJECTS[3].slug, 'b2-book-translator');
  assert.equal(PROJECTS[4].slug, 'b2-hybrid-cognitive');
  const mitrax = PROJECTS.find((p) => p.slug === 'mitrax');
  const ocuPilot = PROJECTS.find((p) => p.slug === 'ocupilot-pro');
  const neuroSpace = PROJECTS.find((p) => p.slug === 'neurospace-omega');
  const b2Translator = PROJECTS.find((p) => p.slug === 'b2-book-translator');
  const b2Cognitive = PROJECTS.find((p) => p.slug === 'b2-hybrid-cognitive');
  const newHorizons = PROJECTS.find((p) => p.slug === 'new-horizons');
  const yeastBubble = PROJECTS.find((p) => p.slug === 'yeast-bubble');
  const redCabbage = PROJECTS.find((p) => p.slug === 'red-cabbage');
  const fieryRocket = PROJECTS.find((p) => p.slug === 'fiery-rocket');
  const nuclearClub = PROJECTS.find((p) => p.slug === 'nuclear-club');
  const ideationGovernance = PROJECTS.find((p) => p.slug === 'ideation-governance');
  const scienceHistory = PROJECTS.find((p) => p.slug === 'science-tech-history');
  const bodyFoods = PROJECTS.find((p) => p.slug === 'body-supporting-foods');
  const reactorModel = PROJECTS.find((p) => p.slug === 'nuclear-reactor-model');
  const secretOfMotion = PROJECTS.find((p) => p.slug === 'secret-of-motion');
  const microbialResistance = PROJECTS.find((p) => p.slug === 'microbial-resistance');
  const earAnatomy = PROJECTS.find((p) => p.slug === 'ear-anatomy');
  const plantDoctor = PROJECTS.find((p) => p.slug === 'plant-doctor');
  const liquidDensity = PROJECTS.find((p) => p.slug === 'liquid-density');
  const nexus = PROJECTS.find((p) => p.slug === 'nexus');
  const smartHomeEnergy = PROJECTS.find((p) => p.slug === 'smart-home-energy');
  const fantasyCrochet = PROJECTS.find((p) => p.slug === 'fantasy-crochet-crafts');
  const smartPeriodicTable = PROJECTS.find((p) => p.slug === 'smart-periodic-table');
  const citadelGame = PROJECTS.find((p) => p.slug === 'citadel-of-magic-knowledge');
  const brainMriAnalyzer = PROJECTS.find((p) => p.slug === 'brain-mri-ct-analyzer');
  const eagleCharacteristics = PROJECTS.find((p) => p.slug === 'eagle-characteristics');
  const quailLife = PROJECTS.find((p) => p.slug === 'quail-life');
  const escapingPepper = PROJECTS.find((p) => p.slug === 'escaping-pepper');
  const dayAndNight = PROJECTS.find((p) => p.slug === 'day-and-night');
  const solarSystemKids = PROJECTS.find((p) => p.slug === 'solar-system-kids');
  const persianPodcast = PROJECTS.find((p) => p.slug === 'persian-voice-podcast');
  const cipherLabPro = PROJECTS.find((p) => p.slug === 'cipherlab-pro');
  const nasaAsteroid = PROJECTS.find((p) => p.slug === 'nasa-asteroid-search');
  const pangolinLife = PROJECTS.find((p) => p.slug === 'pangolin-life');
  const recycledScience = PROJECTS.find((p) => p.slug === 'recycled-science-inventions');
  const canaryLife = PROJECTS.find((p) => p.slug === 'canary-life');
  const pneumaticCrane = PROJECTS.find((p) => p.slug === 'pneumatic-crane-kids');
  const recycledFan = PROJECTS.find((p) => p.slug === 'recycled-fan-kids');
  const recycledElevator = PROJECTS.find((p) => p.slug === 'recycled-elevator-kids');
  const solubleSofia = PROJECTS.find((p) => p.slug === 'soluble-insoluble-sofia');
  const birdsOfPrey = PROJECTS.find((p) => p.slug === 'birds-of-prey-ali');
  const motorboatCraft = PROJECTS.find((p) => p.slug === 'motorboat-craft-ali');
  const fishingGame = PROJECTS.find((p) => p.slug === 'fishing-focus-game-rayan');
  const magicFeather = PROJECTS.find((p) => p.slug === 'magic-feather-rastin');
  const solubleDelara = PROJECTS.find((p) => p.slug === 'soluble-insoluble-delara');
  const playfulFruits = PROJECTS.find((p) => p.slug === 'playful-fruits-parham');
  const solubleParnian = PROJECTS.find((p) => p.slug === 'soluble-insoluble-parnian');
  const peacockBirds = PROJECTS.find((p) => p.slug === 'peacock-birds-iliya');
  const alefbatec = PROJECTS.find((p) => p.slug === 'alefbatec-school-platform');
  const morabbiKoochooloo = PROJECTS.find((p) => p.slug === 'morabbi-koochooloo');
  assert.ok(mitrax, 'Mitrax project must exist');
  assert.ok(ocuPilot, 'OcuPilot Pro project must exist');
  assert.ok(neuroSpace, 'NeuroSpace project must exist');
  assert.ok(b2Translator, 'B2 Book Translator project must exist');
  assert.ok(b2Cognitive, 'B2-Hybrid-Cognitive project must exist');
  assert.ok(newHorizons, 'New Horizons project must exist');
  assert.ok(yeastBubble, 'Yeast Bubble project must exist');
  assert.ok(redCabbage, 'Red Cabbage project must exist');
  assert.ok(fieryRocket, 'Fiery Rocket project must exist');
  assert.ok(nuclearClub, 'Nuclear Club project must exist');
  assert.ok(ideationGovernance, 'Ideation Governance project must exist');
  assert.ok(scienceHistory, 'Science History project must exist');
  assert.ok(bodyFoods, 'Body-Supporting Foods project must exist');
  assert.ok(reactorModel, 'Nuclear Reactor Model project must exist');
  assert.ok(secretOfMotion, 'Secret of Motion project must exist');
  assert.ok(microbialResistance, 'Microbial Resistance project must exist');
  assert.ok(earAnatomy, 'Ear Anatomy project must exist');
  assert.ok(plantDoctor, 'Plant Doctor project must exist');
  assert.ok(liquidDensity, 'Liquid Density project must exist');
  assert.ok(nexus, 'Nexus project must exist');
  assert.ok(smartHomeEnergy, 'Smart Home Energy project must exist');
  assert.ok(fantasyCrochet, 'Fantasy Crochet Crafts project must exist');
  assert.ok(smartPeriodicTable, 'Smart Periodic Table project must exist');
  assert.ok(citadelGame, 'Citadel of Magic & Knowledge project must exist');
  assert.ok(brainMriAnalyzer, 'Brain MRI & CT Analyzer project must exist');
  assert.ok(eagleCharacteristics, 'Eagle Characteristics project must exist');
  assert.ok(quailLife, 'Quail Life project must exist');
  assert.ok(escapingPepper, 'Escaping Pepper project must exist');
  assert.ok(dayAndNight, 'Day and Night project must exist');
  assert.ok(solarSystemKids, 'Solar System Kids project must exist');
  assert.ok(persianPodcast, 'Persian Voice Podcast project must exist');
  assert.ok(cipherLabPro, 'CipherLab Pro project must exist');
  assert.ok(nasaAsteroid, 'NASA Asteroid Search project must exist');
  assert.ok(pangolinLife, 'Pangolin Life project must exist');
  assert.ok(recycledScience, 'Recycled Science Inventions project must exist');
  assert.ok(canaryLife, 'Canary Life project must exist');
  assert.ok(pneumaticCrane, 'Pneumatic Crane Kids project must exist');
  assert.ok(recycledFan, 'Recycled Fan Kids project must exist');
  assert.ok(recycledElevator, 'Recycled Elevator Kids project must exist');
  assert.ok(solubleSofia, 'Soluble Sofia project must exist');
  assert.ok(birdsOfPrey, 'Birds of Prey Ali project must exist');
  assert.ok(motorboatCraft, 'Motorboat Craft Ali project must exist');
  assert.ok(fishingGame, 'Fishing Focus Game Rayan project must exist');
  assert.ok(magicFeather, 'Magic Feather Rastin project must exist');
  assert.ok(solubleDelara, 'Soluble Delara project must exist');
  assert.ok(playfulFruits, 'Playful Fruits Parham project must exist');
  assert.ok(solubleParnian, 'Soluble Parnian project must exist');
  assert.ok(peacockBirds, 'Peacock Birds Iliya project must exist');
  assert.ok(alefbatec, 'Alefbatec Platform project must exist');
  assert.ok(morabbiKoochooloo, 'Morabbi Koochooloo project must exist');

  assert.equal(mitrax.category, 'ai');
  assert.equal(mitrax.categoryLabel, 'هوش مصنوعی');
  assert.equal(mitrax.gradeLevel, 'secondary');
  assert.equal(mitrax.creator.fullName, 'بهراد بشارتی');
  assert.equal(mitrax.creator.gradeAndMajor, '۱۱ تجربی');
  assert.deepEqual(mitrax.mediaTabs, ['preview']);
  assert.equal(mitrax.theme?.id, 'mitrax-obsidian-blue');

  assert.equal(ocuPilot.title, 'OcuPilot Pro v5.0 — کنترل ماوس با چشم');
  assert.equal(ocuPilot.category, 'coding');
  assert.equal(ocuPilot.categoryLabel, 'کدنویسی');
  assert.equal(ocuPilot.gradeLevel, 'secondary');
  assert.equal(ocuPilot.creator.fullName, 'بهراد بشارتی');
  assert.equal(ocuPilot.creator.gradeAndMajor, '۱۱ تجربی');
  assert.deepEqual(ocuPilot.mediaTabs, ['gallery']);
  assert.equal(ocuPilot.contactLinks.length, 4);
  assert.equal(ocuPilot.theme?.id, 'ocupilot-optic-mint');

  assert.equal(neuroSpace.title, 'نورواسپیس امگا — NeuroSpace');
  assert.equal(neuroSpace.category, 'medical-bio');
  assert.equal(neuroSpace.categoryLabel, 'پزشکی و زیست');
  assert.equal(neuroSpace.gradeLevel, 'secondary');
  assert.equal(neuroSpace.creator.fullName, 'بهراد بشارتی');
  assert.equal(neuroSpace.creator.gradeAndMajor, '۱۱ تجربی');
  assert.deepEqual(neuroSpace.mediaTabs, ['gallery']);
  assert.equal(neuroSpace.contactLinks.length, 4);
  assert.equal(neuroSpace.theme?.id, 'neurospace-neural-neon');

  assert.equal(b2Translator.title, 'B2 Book Translator — مترجم هوشمند کتاب');
  assert.equal(b2Translator.category, 'ai');
  assert.equal(b2Translator.categoryLabel, 'هوش مصنوعی');
  assert.equal(b2Translator.gradeLevel, 'secondary');
  assert.equal(b2Translator.creator.fullName, 'بهراد بشارتی');
  assert.equal(b2Translator.creator.gradeAndMajor, '۱۱ تجربی');
  assert.deepEqual(b2Translator.mediaTabs, ['gallery']);
  assert.equal(b2Translator.contactLinks.length, 4);
  assert.equal(b2Translator.theme?.id, 'b2-literary-gold');

  assert.equal(b2Cognitive.title, 'معماری شناختی B2-Hybrid-Cognitive');
  assert.equal(b2Cognitive.category, 'science-research');
  assert.equal(b2Cognitive.categoryLabel, 'علمی و پژوهشی');
  assert.equal(b2Cognitive.gradeLevel, 'secondary');
  assert.equal(b2Cognitive.creator.fullName, 'بهراد بشارتی');
  assert.equal(b2Cognitive.creator.gradeAndMajor, '۱۱ تجربی');
  assert.deepEqual(b2Cognitive.mediaTabs, ['presentation']);
  assert.equal(b2Cognitive.presentationFormat, 'pptx');
  assert.equal(b2Cognitive.contactLinks.length, 4);
  assert.equal(b2Cognitive.theme?.id, 'b2-cognitive-blueprint');

  assert.equal(newHorizons.title, 'کاوشگر افق‌های نو');
  assert.equal(newHorizons.category, 'science-research');
  assert.equal(newHorizons.gradeLevel, 'kindergarten-elementary');
  assert.equal(newHorizons.creator.fullName, 'امیر علی باهوش');
  assert.deepEqual(newHorizons.mediaTabs, ['video']);
  assert.equal(newHorizons.contactLinks.length, 0);
  assert.equal(newHorizons.theme?.id, 'new-horizons-deep-space');

  assert.equal(yeastBubble.title, 'مخمر کوچک، حباب بزرگ');
  assert.equal(yeastBubble.category, 'medical-bio');
  assert.equal(yeastBubble.gradeLevel, 'kindergarten-elementary');
  assert.equal(yeastBubble.creator.fullName, 'امیر علی زارع');
  assert.deepEqual(yeastBubble.mediaTabs, ['video']);
  assert.equal(yeastBubble.contactLinks.length, 2);
  assert.equal(yeastBubble.theme?.id, 'yeast-bio-emerald');

  assert.equal(redCabbage.title, 'کلم قرمزی، نگهبان رنگی');
  assert.equal(redCabbage.category, 'medical-bio');
  assert.equal(redCabbage.categoryLabel, 'پزشکی و زیست');
  assert.equal(redCabbage.gradeLevel, 'kindergarten-elementary');
  assert.equal(redCabbage.creator.fullName, 'امیر محمد زارع');
  assert.deepEqual(redCabbage.mediaTabs, ['video']);
  assert.equal(redCabbage.contactLinks.length, 2);
  assert.equal(redCabbage.contactLinks[0].href, 'https://amiraaz.ir/');
  assert.equal(redCabbage.contactLinks[1].copyValue, '09171003255');
  assert.equal(redCabbage.theme?.id, 'anthocyanin-magenta');
  assert.ok(redCabbage.theme?.contactCardClass.includes('fuchsia'));

  assert.equal(fieryRocket.title, 'راکت آتشین');
  assert.equal(fieryRocket.category, 'science-research');
  assert.equal(fieryRocket.categoryLabel, 'علمی و پژوهشی');
  assert.equal(fieryRocket.gradeLevel, 'kindergarten-elementary');
  assert.equal(fieryRocket.creator.fullName, 'امیر مهدی زارع');
  assert.equal(fieryRocket.creator.gradeAndMajor, 'اول ابتدایی');
  assert.deepEqual(fieryRocket.mediaTabs, ['video']);
  assert.equal(fieryRocket.contactLinks.length, 2);
  assert.equal(fieryRocket.contactLinks[0].href, 'https://amiraaz.ir/');
  assert.equal(fieryRocket.contactLinks[1].copyValue, '09171003255');
  assert.equal(fieryRocket.theme?.id, 'rocket-ignition-crimson');
  assert.ok(fieryRocket.theme?.contactCardClass.includes('red'));

  assert.equal(nuclearClub.title, 'انجمن علوم و فنون هسته‌ای');
  assert.equal(nuclearClub.category, 'science-research');
  assert.equal(nuclearClub.gradeLevel, 'secondary');
  assert.deepEqual(nuclearClub.mediaTabs, ['presentation']);
  assert.equal(nuclearClub.contactLinks.length, 3);
  assert.equal(nuclearClub.theme?.id, 'nuclear-atomic-gold');
  assert.ok(nuclearClub.theme?.contactCardClass.includes('yellow'));

  assert.equal(ideationGovernance.title, 'ایده‌پردازی در مدیریت و حکمرانی');
  assert.equal(ideationGovernance.category, 'science-research');
  assert.equal(ideationGovernance.gradeLevel, 'secondary');
  assert.equal(ideationGovernance.creator.fullName, 'فاطمه شاه‌علی');
  assert.deepEqual(ideationGovernance.mediaTabs, ['presentation']);
  assert.equal(ideationGovernance.presentationFormat, 'pptx');
  assert.equal(ideationGovernance.contactLinks.length, 1);
  assert.equal(ideationGovernance.contactLinks[0].copyValue, '09173874658');
  assert.equal(ideationGovernance.theme?.id, 'ideation-slate-teal');
  assert.ok(ideationGovernance.theme?.contactCardClass.includes('teal'));

  assert.equal(scienceHistory.title, 'تاریخ علم و فناوری نوین');
  assert.equal(scienceHistory.category, 'science-research');
  assert.equal(scienceHistory.gradeLevel, 'secondary');
  assert.equal(scienceHistory.creator.fullName, 'مهتا خوانچه بمهر');
  assert.deepEqual(scienceHistory.mediaTabs, ['presentation']);
  assert.equal(scienceHistory.presentationFormat, 'pptx');
  assert.equal(scienceHistory.contactLinks.length, 0);
  assert.equal(scienceHistory.theme?.id, 'chronicle-copper-bronze');

  assert.equal(bodyFoods.title, 'غذاهای پشتیبان بدن');
  assert.equal(bodyFoods.category, 'art-design');
  assert.equal(bodyFoods.categoryLabel, 'هنر و طراحی');
  assert.equal(bodyFoods.gradeLevel, 'secondary');
  assert.equal(bodyFoods.creator.fullName, 'آرنیکا تشکر');
  assert.deepEqual(bodyFoods.mediaTabs, ['video']);
  assert.equal(bodyFoods.contactLinks.length, 0);
  assert.equal(bodyFoods.theme?.id, 'botanical-olive-lime');

  assert.equal(reactorModel.title, 'شبیه‌سازی راکتور هسته‌ای');
  assert.equal(reactorModel.category, 'science-research');
  assert.equal(reactorModel.gradeLevel, 'secondary');
  assert.equal(reactorModel.creator.fullName, 'ستایش عباسی و باران فریدونی');
  assert.deepEqual(reactorModel.mediaTabs, ['gallery']);
  assert.equal(reactorModel.contactLinks.length, 1);
  assert.equal(reactorModel.contactLinks[0].copyValue, '09173874658');
  assert.equal(reactorModel.theme?.id, 'reactor-cobalt-indigo');
  assert.ok(reactorModel.theme?.contactCardClass.includes('indigo'));

  assert.equal(secretOfMotion.title, 'راز حرکت و سکون');
  assert.equal(secretOfMotion.category, 'science-research');
  assert.equal(secretOfMotion.categoryLabel, 'علمی و پژوهشی');
  assert.equal(secretOfMotion.gradeLevel, 'secondary');
  assert.equal(secretOfMotion.creator.fullName, 'پارسا مقبول و امیررضا مومن‌زاده');
  assert.equal(secretOfMotion.creator.gradeAndMajor, 'دهم ریاضی یک');
  assert.deepEqual(secretOfMotion.mediaTabs, ['gallery']);
  assert.deepEqual(secretOfMotion.staticGalleryImages, [
    '/assets/aistudio/p3_b1545bf0.png',
  ]);
  assert.equal(secretOfMotion.highlights.length, 4);
  assert.equal(secretOfMotion.contactLinks.length, 0);
  assert.equal(secretOfMotion.theme?.id, 'inertia-kinetic-amber');

  assert.equal(microbialResistance.title, 'علوم آزمایشگاهی و مقاومت میکروبی');
  assert.equal(microbialResistance.category, 'medical-bio');
  assert.equal(microbialResistance.categoryLabel, 'پزشکی و زیست');
  assert.equal(microbialResistance.gradeLevel, 'secondary');
  assert.equal(
    microbialResistance.creator.fullName,
    'آریا اسلامی‌نسب و آراد اسلامی‌نسب',
  );
  assert.equal(microbialResistance.creator.gradeAndMajor, 'یازدهم رشته ریاضی');
  assert.deepEqual(microbialResistance.mediaTabs, ['video']);
  assert.equal(microbialResistance.highlights.length, 4);
  assert.equal(microbialResistance.contactLinks.length, 0);
  assert.equal(microbialResistance.theme?.id, 'microbial-coral-mint');

  assert.equal(earAnatomy.title, 'آناتومی گوش');
  assert.equal(earAnatomy.category, 'science-research');
  assert.equal(earAnatomy.categoryLabel, 'علمی و پژوهشی');
  assert.equal(earAnatomy.gradeLevel, 'kindergarten-elementary');
  assert.equal(earAnatomy.creator.fullName, 'ماهان معماری و رهام معماری');
  assert.equal(earAnatomy.creator.gradeAndMajor, 'پایه پنجم و پایه چهارم');
  assert.deepEqual(earAnatomy.mediaTabs, ['video']);
  assert.equal(earAnatomy.highlights.length, 4);
  assert.equal(earAnatomy.contactLinks.length, 0);
  assert.equal(earAnatomy.theme?.id, 'ear-acoustic-violet');

  assert.equal(plantDoctor.title, 'پزشک گیاه');
  assert.equal(plantDoctor.category, 'engineering');
  assert.equal(plantDoctor.categoryLabel, 'فنی و مهندسی');
  assert.equal(plantDoctor.gradeLevel, 'secondary');
  assert.equal(plantDoctor.creator.fullName, 'میکاییل کاوه');
  assert.equal(plantDoctor.creator.gradeAndMajor, 'یازدهم ریاضی');
  assert.deepEqual(plantDoctor.mediaTabs, ['video']);
  assert.equal(plantDoctor.highlights.length, 4);
  assert.equal(plantDoctor.contactLinks.length, 0);
  assert.equal(plantDoctor.theme?.id, 'plant-doctor-agritech');

  assert.equal(liquidDensity.title, 'بررسی و محاسبه چگالی مایعات');
  assert.equal(liquidDensity.category, 'science-research');
  assert.equal(liquidDensity.categoryLabel, 'علمی و پژوهشی');
  assert.equal(liquidDensity.gradeLevel, 'secondary');
  assert.equal(liquidDensity.creator.fullName, 'محمد مرادی حنیفقانی');
  assert.equal(liquidDensity.creator.gradeAndMajor, 'دهم ریاضی‌فیزیک');
  assert.deepEqual(liquidDensity.mediaTabs, []);
  assert.equal(liquidDensity.highlights.length, 4);
  assert.equal(liquidDensity.contactLinks.length, 0);
  assert.equal(liquidDensity.theme?.id, 'liquid-density-aqua-amber');

  assert.equal(nexus.title, 'نکسوس — پیام‌رسان و شبکه اجتماعی');
  assert.equal(nexus.category, 'engineering');
  assert.equal(nexus.categoryLabel, 'فنی و مهندسی');
  assert.equal(nexus.gradeLevel, 'secondary');
  assert.equal(nexus.creator.fullName, 'مهراد برزه');
  assert.equal(nexus.creator.gradeAndMajor, 'یازدهم ریاضی و فیزیک');
  assert.deepEqual(nexus.mediaTabs, ['video']);
  assert.equal(nexus.highlights.length, 4);
  assert.equal(nexus.contactLinks.length, 1);
  assert.equal(nexus.contactLinks[0].id, 'telegram');
  assert.equal(nexus.contactLinks[0].subLabel, '@mehradbmz');
  assert.equal(nexus.theme?.id, 'nexus-obsidian-cobalt');

  assert.equal(smartHomeEnergy.title, 'سامانه هوشمند مدیریت انرژی خانگی');
  assert.equal(smartHomeEnergy.category, 'engineering');
  assert.equal(smartHomeEnergy.categoryLabel, 'فنی و مهندسی');
  assert.equal(smartHomeEnergy.gradeLevel, 'secondary');
  assert.equal(smartHomeEnergy.creator.fullName, 'ماهانه تهمتن');
  assert.equal(smartHomeEnergy.creator.gradeAndMajor, 'هشتم — دبیرستان علوم پزشکی');
  assert.deepEqual(smartHomeEnergy.mediaTabs, ['gallery']);
  assert.equal(smartHomeEnergy.highlights.length, 4);
  assert.equal(smartHomeEnergy.contactLinks.length, 0);
  assert.equal(smartHomeEnergy.theme?.id, 'smart-energy-thermal-rain');

  assert.equal(fantasyCrochet.title, 'هنر خلق دست‌سازه‌های فانتزی');
  assert.equal(fantasyCrochet.category, 'art-design');
  assert.equal(fantasyCrochet.categoryLabel, 'هنر و طراحی');
  assert.equal(fantasyCrochet.gradeLevel, 'secondary');
  assert.equal(fantasyCrochet.creator.fullName, 'رستا معینی');
  assert.equal(fantasyCrochet.creator.gradeAndMajor, 'پایه هفتم');
  assert.deepEqual(fantasyCrochet.mediaTabs, ['gallery']);
  assert.equal(fantasyCrochet.gallerySlots, 5);
  assert.equal(fantasyCrochet.highlights.length, 5);
  assert.equal(fantasyCrochet.contactLinks.length, 0);
  assert.equal(fantasyCrochet.theme?.id, 'crochet-warm-yarn');

  assert.equal(smartPeriodicTable.title, 'اپلیکیشن هوشمند جدول تناوبی');
  assert.equal(smartPeriodicTable.category, 'ai');
  assert.equal(smartPeriodicTable.categoryLabel, 'هوش مصنوعی');
  assert.equal(smartPeriodicTable.gradeLevel, 'secondary');
  assert.equal(smartPeriodicTable.creator.fullName, 'آوینا خفاجیان و هلینا ادهمی');
  assert.equal(smartPeriodicTable.creator.gradeAndMajor, 'پایه هفتم');
  assert.deepEqual(smartPeriodicTable.mediaTabs, ['video']);
  assert.equal(smartPeriodicTable.highlights.length, 5);
  assert.equal(smartPeriodicTable.contactLinks.length, 0);
  assert.equal(smartPeriodicTable.theme?.id, 'periodic-teal-cyan');

  assert.equal(citadelGame.title, 'ارگ جادو و دانش');
  assert.equal(citadelGame.category, 'coding');
  assert.equal(citadelGame.categoryLabel, 'کدنویسی');
  assert.equal(citadelGame.gradeLevel, 'secondary');
  assert.equal(citadelGame.creator.fullName, 'رونیکا طیبی');
  assert.equal(citadelGame.creator.gradeAndMajor, 'پایه هفتم');
  assert.deepEqual(citadelGame.mediaTabs, ['video']);
  assert.equal(citadelGame.highlights.length, 4);
  assert.equal(citadelGame.contactLinks.length, 0);
  assert.equal(citadelGame.theme?.id, 'citadel-violet-gold');

  assert.equal(brainMriAnalyzer.title, 'طراحی برنامه تحلیل ام‌آر‌آی و سی‌تی‌اسکن مغز');
  assert.equal(brainMriAnalyzer.category, 'ai');
  assert.equal(brainMriAnalyzer.categoryLabel, 'هوش مصنوعی');
  assert.equal(brainMriAnalyzer.gradeLevel, 'secondary');
  assert.equal(
    brainMriAnalyzer.creator.fullName,
    'رزا فرمانی، فاطمه شیبانی و پرنا فخرایی',
  );
  assert.equal(brainMriAnalyzer.creator.gradeAndMajor, 'پایه هشتم');
  assert.deepEqual(brainMriAnalyzer.mediaTabs, ['video']);
  assert.equal(brainMriAnalyzer.highlights.length, 6);
  assert.equal(brainMriAnalyzer.contactLinks.length, 0);
  assert.equal(brainMriAnalyzer.theme?.id, 'brain-scan-ice-blue');

  assert.equal(eagleCharacteristics.title, 'ویژگی‌های عقاب');
  assert.equal(eagleCharacteristics.category, 'medical-bio');
  assert.equal(eagleCharacteristics.gradeLevel, 'kindergarten-elementary');
  assert.equal(eagleCharacteristics.creator.fullName, 'اوین سلطانی');
  assert.equal(eagleCharacteristics.creator.gradeAndMajor, 'کودکستان');
  assert.deepEqual(eagleCharacteristics.mediaTabs, ['video', 'presentation']);
  assert.equal(eagleCharacteristics.presentationFormat, 'pptx');
  assert.equal(eagleCharacteristics.theme?.id, 'eagle-golden-sky');

  assert.equal(quailLife.title, 'آشنایی با زندگی بلدرچین');
  assert.equal(quailLife.category, 'medical-bio');
  assert.equal(quailLife.gradeLevel, 'kindergarten-elementary');
  assert.equal(quailLife.creator.fullName, 'دانیال ودیعه صفت شیرازی');
  assert.equal(quailLife.creator.gradeAndMajor, 'کودکستان');
  assert.deepEqual(quailLife.mediaTabs, ['presentation']);
  assert.equal(quailLife.presentationFormat, 'pptx');
  assert.equal(quailLife.theme?.id, 'quail-meadow-warm');

  assert.equal(escapingPepper.title, 'فلفل‌های فراری');
  assert.equal(escapingPepper.category, 'science-research');
  assert.equal(escapingPepper.gradeLevel, 'kindergarten-elementary');
  assert.equal(escapingPepper.creator.fullName, 'ماهان فلامک');
  assert.equal(escapingPepper.creator.gradeAndMajor, 'کودکستان');
  assert.deepEqual(escapingPepper.mediaTabs, ['video']);
  assert.equal(escapingPepper.theme?.id, 'pepper-aqua-bubble');

  assert.equal(dayAndNight.title, 'شب و روز');
  assert.equal(dayAndNight.category, 'science-research');
  assert.equal(dayAndNight.gradeLevel, 'kindergarten-elementary');
  assert.equal(dayAndNight.creator.fullName, 'مدیسا رخشان');
  assert.equal(dayAndNight.creator.gradeAndMajor, 'کودکستان');
  assert.deepEqual(dayAndNight.mediaTabs, ['video']);
  assert.equal(dayAndNight.theme?.id, 'day-night-duality');

  assert.equal(solarSystemKids.title, 'منظومه شمسی');
  assert.equal(solarSystemKids.category, 'science-research');
  assert.equal(solarSystemKids.gradeLevel, 'kindergarten-elementary');
  assert.equal(solarSystemKids.creator.fullName, 'هومان سیروس');
  assert.equal(solarSystemKids.creator.gradeAndMajor, 'کودکستان');
  assert.deepEqual(solarSystemKids.mediaTabs, ['video']);
  assert.equal(solarSystemKids.theme?.id, 'solar-system-cosmos');

  assert.equal(persianPodcast.title, 'پادکست هوشمند با صدای نویسنده');
  assert.equal(persianPodcast.category, 'ai');
  assert.equal(persianPodcast.gradeLevel, 'secondary');
  assert.equal(persianPodcast.creator.fullName, 'ماهان فاموری، یاسین هنر و رهام آقابیگی');
  assert.deepEqual(persianPodcast.mediaTabs, []);
  assert.equal(persianPodcast.contactLinks.length, 0);
  assert.equal(persianPodcast.theme?.id, 'persian-podcast-slate');

  assert.equal(cipherLabPro.title, 'CipherLab Pro');
  assert.equal(cipherLabPro.category, 'coding');
  assert.equal(cipherLabPro.gradeLevel, 'secondary');
  assert.equal(cipherLabPro.creator.fullName, 'طاها ظهرابی');
  assert.equal(cipherLabPro.creator.gradeAndMajor, 'پایه نهم');
  assert.deepEqual(cipherLabPro.mediaTabs, ['gallery']);
  assert.equal(cipherLabPro.contactLinks.length, 4);
  assert.equal(cipherLabPro.contactLinks[0].href, 'https://github.com/tahazo2012/CipherLab-Pro');
  assert.equal(cipherLabPro.contactLinks[1].href, 'https://gitdiagram.com/tahazo2012/cipherlab-pro');
  assert.equal(cipherLabPro.contactLinks[2].copyValue, '09339396956');
  assert.equal(cipherLabPro.contactLinks[3].subLabel, '@tahazo26');
  assert.equal(cipherLabPro.theme?.id, 'cipherlab-matrix-emerald');

  assert.equal(nasaAsteroid.category, 'science-research');
  assert.equal(nasaAsteroid.gradeLevel, 'secondary');
  assert.deepEqual(nasaAsteroid.mediaTabs, ['gallery']);
  assert.equal(nasaAsteroid.gallerySlots, 5);
  assert.equal(nasaAsteroid.highlights.length, 6);
  assert.equal(nasaAsteroid.theme?.id, 'nasa-asteroid-cobalt');

  assert.equal(pangolinLife.category, 'medical-bio');
  assert.equal(pangolinLife.gradeLevel, 'kindergarten-elementary');
  assert.equal(pangolinLife.creator.fullName, 'دلسا دلدار');
  assert.deepEqual(pangolinLife.mediaTabs, ['video']);

  assert.equal(recycledScience.category, 'science-research');
  assert.equal(recycledScience.gradeLevel, 'kindergarten-elementary');
  assert.equal(recycledScience.creator.fullName, 'آوینا حیدرزاده و ویانا حیدرزاده');
  assert.deepEqual(recycledScience.mediaTabs, ['video']);

  assert.equal(canaryLife.category, 'medical-bio');
  assert.equal(canaryLife.gradeLevel, 'kindergarten-elementary');
  assert.equal(canaryLife.creator.fullName, 'الارا هدایت');
  assert.deepEqual(canaryLife.mediaTabs, ['video']);

  assert.equal(pneumaticCrane.category, 'engineering');
  assert.equal(pneumaticCrane.gradeLevel, 'kindergarten-elementary');
  assert.equal(pneumaticCrane.creator.fullName, 'آبتین بهروزی');
  assert.deepEqual(pneumaticCrane.mediaTabs, ['video']);

  assert.equal(recycledFan.category, 'engineering');
  assert.equal(recycledFan.gradeLevel, 'kindergarten-elementary');
  assert.equal(recycledFan.creator.fullName, 'نیلا رحیمی‌کیا');
  assert.deepEqual(recycledFan.mediaTabs, ['video']);

  assert.equal(recycledElevator.category, 'engineering');
  assert.equal(recycledElevator.gradeLevel, 'kindergarten-elementary');
  assert.equal(recycledElevator.creator.fullName, 'هلما هوشمند');
  assert.deepEqual(recycledElevator.mediaTabs, ['video']);

  assert.equal(solubleSofia.category, 'science-research');
  assert.equal(solubleSofia.gradeLevel, 'kindergarten-elementary');
  assert.equal(solubleSofia.creator.fullName, 'سوفیا مرادی');
  assert.deepEqual(solubleSofia.mediaTabs, ['video']);

  assert.equal(birdsOfPrey.category, 'medical-bio');
  assert.equal(birdsOfPrey.gradeLevel, 'kindergarten-elementary');
  assert.equal(birdsOfPrey.creator.fullName, 'علی عبدالهی');
  assert.deepEqual(birdsOfPrey.mediaTabs, ['video']);

  assert.equal(motorboatCraft.category, 'engineering');
  assert.equal(motorboatCraft.gradeLevel, 'kindergarten-elementary');
  assert.equal(motorboatCraft.creator.fullName, 'علی عبدالهی');
  assert.deepEqual(motorboatCraft.mediaTabs, ['video']);

  assert.equal(fishingGame.category, 'engineering');
  assert.equal(fishingGame.gradeLevel, 'kindergarten-elementary');
  assert.equal(fishingGame.creator.fullName, 'رایان افراسیابی');
  assert.deepEqual(fishingGame.mediaTabs, ['video']);

  assert.equal(magicFeather.category, 'medical-bio');
  assert.equal(magicFeather.gradeLevel, 'kindergarten-elementary');
  assert.equal(magicFeather.creator.fullName, 'راستین رهاور');
  assert.deepEqual(magicFeather.mediaTabs, ['video']);

  assert.equal(solubleDelara.category, 'science-research');
  assert.equal(solubleDelara.gradeLevel, 'kindergarten-elementary');
  assert.equal(solubleDelara.creator.fullName, 'دلارا پوریامهر');
  assert.deepEqual(solubleDelara.mediaTabs, ['video']);

  assert.equal(playfulFruits.category, 'science-research');
  assert.equal(playfulFruits.gradeLevel, 'kindergarten-elementary');
  assert.equal(playfulFruits.creator.fullName, 'پرهام حسینی فهندژسعدی');
  assert.deepEqual(playfulFruits.mediaTabs, ['video']);

  assert.equal(solubleParnian.category, 'science-research');
  assert.equal(solubleParnian.gradeLevel, 'kindergarten-elementary');
  assert.equal(solubleParnian.creator.fullName, 'پرنیان زارع مهذبیه');
  assert.deepEqual(solubleParnian.mediaTabs, ['video']);

  assert.equal(peacockBirds.category, 'medical-bio');
  assert.equal(peacockBirds.gradeLevel, 'kindergarten-elementary');
  assert.equal(peacockBirds.creator.fullName, 'ایلیا نجفی');
  assert.deepEqual(peacockBirds.mediaTabs, ['presentation']);
  assert.equal(peacockBirds.presentationFormat, 'pptx');

  assert.equal(alefbatec.category, 'coding');
  assert.equal(alefbatec.gradeLevel, 'secondary');
  assert.equal(alefbatec.creator.fullName, 'امیر زارع');
  assert.equal(alefbatec.creator.gradeAndMajor, 'یازدهم تجربی');
  assert.deepEqual(alefbatec.mediaTabs, []);
  assert.equal(alefbatec.highlights.length, 4);

  assert.equal(morabbiKoochooloo.category, 'engineering');
  assert.equal(morabbiKoochooloo.gradeLevel, 'kindergarten-elementary');
  assert.equal(morabbiKoochooloo.creator.fullName, 'شهراد بشارتی');
  assert.equal(morabbiKoochooloo.creator.gradeAndMajor, 'پایه چهارم ابتدایی');
  assert.deepEqual(morabbiKoochooloo.mediaTabs, ['gallery']);
  assert.equal(PROJECTS[PROJECTS.length - 1].slug, 'morabbi-koochooloo');
  assert.equal(morabbiKoochooloo.staticGalleryImages?.length, 1);
  assert.equal(morabbiKoochooloo.contactLinks[0]?.href, 'https://github.com/shahradshab/MorabbiKoochooloo');
  assert.equal(morabbiKoochooloo.contactLinks[0]?.copyValue, 'https://github.com/shahradshab/MorabbiKoochooloo');
  assert.equal(morabbiKoochooloo.theme?.id, 'morabbi-obsidian-olive');

  const serialized = JSON.stringify(mitrax);
  const forbidden = [
    'Python',
    'PyQt6',
    'Gemini',
    '9Router',
    'Set-of-Marks',
    'ReAct',
    'Win32',
    'Piper',
    'VAD',
    'JSX',
    '4H-XHIGH',
    'v3.2',
  ];
  for (const term of forbidden) {
    assert.equal(
      serialized.includes(term),
      false,
      `Confidential term "${term}" must not appear in Mitrax UI copy`,
    );
  }
});

test('CATEGORIES contains all 7 Persian categories including separate هوش مصنوعی and کدنویسی', () => {
  assert.deepEqual(
    CATEGORIES.map((c) => c.label.fa),
    [
      'همه',
      'پزشکی و زیست',
      'هوش مصنوعی',
      'کدنویسی',
      'فنی و مهندسی',
      'علمی و پژوهشی',
      'هنر و طراحی',
    ],
  );
  assert.equal(CATEGORIES[2].id, 'ai');
  assert.equal(CATEGORIES[3].id, 'coding');
});

test('filterProjects matches all 50 projects by category and Persian/English queries', () => {
  assert.equal(filterProjects(PROJECTS, 'all', '').length, 50);
  assert.equal(filterProjects(PROJECTS, 'ai', '').length, 5);
  assert.equal(filterProjects(PROJECTS, 'coding', '').length, 4);
  assert.equal(filterProjects(PROJECTS, 'engineering', '').length, 9);
  assert.equal(filterProjects(PROJECTS, 'science-research', '').length, 19);
  assert.equal(filterProjects(PROJECTS, 'medical-bio', '').length, 11);
  assert.equal(filterProjects(PROJECTS, 'art-design', '').length, 2);

  for (const query of ['میتراکس', 'Mitrax', 'دستیار']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Mitrax`);
    assert.equal(results[0].id, 'mitrax');
  }

  for (const query of ['OcuPilot', 'اوکوپایلوت', 'ردیابی چشم', 'OpenCV']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match OcuPilot Pro`);
    assert.equal(results[0].id, 'ocupilot-pro');
  }
  const pythonMatches = filterProjects(PROJECTS, 'all', 'پایتون').map((p) => p.id);
  assert.ok(pythonMatches.includes('ocupilot-pro'), 'Expected "پایتون" to include ocupilot-pro');
  assert.ok(pythonMatches.includes('morabbi-koochooloo'), 'Expected "پایتون" to include morabbi-koochooloo');

  for (const query of ['نورواسپیس', 'NeuroSpace', 'Three.js', 'لرزش دست', 'سفالگری']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match NeuroSpace`);
    assert.equal(results[0].id, 'neurospace-omega');
  }

  for (const query of ['B2 Book Translator', 'مترجم کتاب', 'مانگا', 'IndexedDB']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match B2 Book Translator`);
    assert.equal(results[0].id, 'b2-book-translator');
  }

  for (const query of ['B2-Hybrid-Cognitive', 'معماری شناختی', 'Edge-Cloud', 'Cognitive Chunking', 'گراف دانش']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match B2-Hybrid-Cognitive`);
    assert.equal(results[0].id, 'b2-hybrid-cognitive');
  }

  assert.equal(filterProjects(PROJECTS, 'all', 'MediaPipe').length, 2);
  assert.equal(filterProjects(PROJECTS, 'all', 'بهراد بشارتی').length, 5);
  assert.equal(filterProjects(PROJECTS, 'all', 'بهراد بشارتي').length, 5);

  for (const query of ['کاوشگر', 'پلوتو', 'New Horizons', 'امیر علی باهوش', 'کوییپر', 'آروکات']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match New Horizons`);
    assert.equal(results[0].id, 'new-horizons');
  }

  for (const query of ['مخمر', 'حباب', 'تخمیر', 'امیر علی زارع']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Yeast Bubble`);
    assert.equal(results[0].id, 'yeast-bubble');
  }

  for (const query of ['کلم قرمزی', 'آنتوسیانین', 'اسید و باز', 'امیر محمد زارع']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Red Cabbage`);
    assert.equal(results[0].id, 'red-cabbage');
  }

  for (const query of ['راکت آتشین', 'نیوتون', 'پیشرانش', 'امیر مهدی زارع']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Fiery Rocket`);
    assert.equal(results[0].id, 'fiery-rocket');
  }

  for (const query of ['انجمن علوم و فنون هسته‌ای', 'پادکست اورانیوم', 'نیایش کریمی']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Nuclear Club`);
    assert.equal(results[0].id, 'nuclear-club');
  }

  for (const query of ['ایده‌پردازی', 'حکمرانی', 'فاطمه شاه‌علی']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Ideation Governance`);
    assert.equal(results[0].id, 'ideation-governance');
  }

  for (const query of ['تاریخ علم', 'عصر طلایی اسلام', 'مهتا خوانچه بمهر']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Science History`);
    assert.equal(results[0].id, 'science-tech-history');
  }

  for (const query of ['غذاهای پشتیبان بدن', 'آرنیکا تشکر', 'دیجیتال مارکتینگ', 'تولید محتوا']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Body-Supporting Foods`);
    assert.equal(results[0].id, 'body-supporting-foods');
  }

  for (const query of ['شبیه‌سازی راکتور', 'ستایش عباسی', 'باران فریدونی', 'توربین']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Nuclear Reactor Model`);
    assert.equal(results[0].id, 'nuclear-reactor-model');
  }

  for (const query of ['راز حرکت و سکون', 'لختی', 'اینرسی', 'پارسا مقبول', 'امیررضا مومن']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Secret of Motion`);
    assert.equal(results[0].id, 'secret-of-motion');
  }

  for (const query of ['مقاومت میکروبی', 'آنتی‌بیوتیک', 'آریا اسلامی', 'آراد اسلامی', 'انیمیشن']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Microbial Resistance`);
    assert.equal(results[0].id, 'microbial-resistance');
  }

  for (const query of ['آناتومی گوش', 'گوش داخلی', 'ماهان معماری', 'رهام معماری', 'شنوایی']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Ear Anatomy`);
    assert.equal(results[0].id, 'ear-anatomy');
  }

  for (const query of ['پزشک گیاه', 'پزشک گلخانه', 'میکاییل کاوه', 'سم‌پاشی', 'آفات']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Plant Doctor`);
    assert.equal(results[0].id, 'plant-doctor');
  }

  for (const query of ['آب و روغن', 'محمد مرادی حنیفقانی', 'رفتار مایعات', 'جرم و حجم']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Liquid Density`);
    assert.equal(results[0].id, 'liquid-density');
  }
  const densityMatches = filterProjects(PROJECTS, 'all', 'چگالی').map((p) => p.id);
  assert.ok(densityMatches.includes('liquid-density'), 'Expected "چگالی" to include liquid-density');
  assert.ok(densityMatches.includes('playful-fruits-parham'), 'Expected "چگالی" to include playful-fruits-parham');

  for (const query of ['نکسوس', 'Nexus', 'مهراد برزه', 'فلاتر', 'نکسوس میت', 'کلادفلر']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Nexus`);
    assert.equal(results[0].id, 'nexus');
  }

  for (const query of ['مدیریت انرژی خانگی', 'ماهانه تهمتن', 'آب باران', 'باتری پشتیبان', 'مخزن آب گرم']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Smart Home Energy`);
    assert.equal(results[0].id, 'smart-home-energy');
  }

  for (const query of ['رستا معینی', 'قلاب‌بافی', 'عروسک‌بافی', 'دست‌سازه‌های فانتزی']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Fantasy Crochet Crafts`);
    assert.equal(results[0].id, 'fantasy-crochet-crafts');
  }

  for (const query of ['جدول تناوبی', 'آوینا خفاجیان', 'هلینا ادهمی', 'عناصر شیمیایی']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Smart Periodic Table`);
    assert.equal(results[0].id, 'smart-periodic-table');
  }

  for (const query of ['ارگ جادو و دانش', 'رونیکا طیبی', 'بازی آموزشی']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Citadel of Magic & Knowledge`);
    assert.equal(results[0].id, 'citadel-of-magic-knowledge');
  }

  for (const query of ['ام آر آی', 'سی تی اسکن', 'فاطمه شیبانی', 'پرنا فخرایی', 'PHP']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Brain MRI & CT Analyzer`);
    assert.equal(results[0].id, 'brain-mri-ct-analyzer');
  }
  assert.equal(filterProjects(PROJECTS, 'all', 'رزا فرمانی').length, 2);

  for (const query of ['اوین سلطانی', 'ویژگی‌های عقاب', 'عقاب']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Eagle Characteristics`);
    assert.equal(results[0].id, 'eagle-characteristics');
  }

  for (const query of ['دانیال ودیعه صفت شیرازی', 'بلدرچین', 'زندگی بلدرچین']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Quail Life`);
    assert.equal(results[0].id, 'quail-life');
  }

  for (const query of ['ماهان فلامک', 'فلفل‌های فراری', 'فلفل سیاه', 'کشش سطحی']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Escaping Pepper`);
    assert.equal(results[0].id, 'escaping-pepper');
  }

  for (const query of ['مدیسا رخشان', 'شب و روز', 'چرخش زمین']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Day and Night`);
    assert.equal(results[0].id, 'day-and-night');
  }

  for (const query of ['هومان سیروس', 'هرمان سیروس', 'زحل', 'عطارد']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Solar System Kids`);
    assert.equal(results[0].id, 'solar-system-kids');
  }
  assert.ok(
    filterProjects(PROJECTS, 'all', 'منظومه شمسی').some((p) => p.id === 'solar-system-kids'),
    'Expected query "منظومه شمسی" to include Solar System Kids',
  );

  for (const query of ['ماهان فاموری', 'یاسین هنر', 'رهام آقابیگی', 'صدای اصیل']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Persian Voice Podcast`);
    assert.equal(results[0].id, 'persian-voice-podcast');
  }

  for (const query of ['CipherLab Pro', 'طاها ظهرابی', 'XOR', 'AES']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match CipherLab Pro`);
    assert.equal(results[0].id, 'cipherlab-pro');
  }

  for (const query of ['پویش سیارکی', 'IASC', 'AsteroidHunter', 'مرسانا اینالو', 'فاطیما صفوی']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match NASA Asteroid Search`);
    assert.equal(results[0].id, 'nasa-asteroid-search');
  }

  for (const query of ['پانگولین', 'دلسا دلدار']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Pangolin Life`);
    assert.equal(results[0].id, 'pangolin-life');
  }

  for (const query of ['آوینا حیدرزاده', 'ویانا حیدرزاده', 'بادسنج', 'زیبابین', 'دوربین زیردریایی']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Recycled Science Inventions`);
    assert.equal(results[0].id, 'recycled-science-inventions');
  }

  for (const query of ['قناری', 'الارا هدایت']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Canary Life`);
    assert.equal(results[0].id, 'canary-life');
  }

  for (const query of ['آبتین بهروزی', 'جرثقیل بادی', 'فشار هوا']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Pneumatic Crane Kids`);
    assert.equal(results[0].id, 'pneumatic-crane-kids');
  }

  for (const query of ['نیلا رحیمی‌کیا', 'پنکه بازیافتی', 'چوب آبسلانگ']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Recycled Fan Kids`);
    assert.equal(results[0].id, 'recycled-fan-kids');
  }

  for (const query of ['هلما هوشمند', 'آسانسور', 'بالابر']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Recycled Elevator Kids`);
    assert.equal(results[0].id, 'recycled-elevator-kids');
  }

  for (const query of ['سوفیا مرادی', 'شکلات سنگی']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Soluble Sofia`);
    assert.equal(results[0].id, 'soluble-insoluble-sofia');
  }

  assert.equal(filterProjects(PROJECTS, 'all', 'علی عبدالهی').length, 2);
  assert.ok(
    filterProjects(PROJECTS, 'all', 'پرندگان شکاری').some((p) => p.id === 'birds-of-prey-ali'),
    'Expected "پرندگان شکاری" to include birds-of-prey-ali',
  );
  for (const query of ['آشنایی با پرندگان شکاری']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Birds of Prey Ali`);
    assert.equal(results[0].id, 'birds-of-prey-ali');
  }
  for (const query of ['قایق موتوری']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Motorboat Craft Ali`);
    assert.equal(results[0].id, 'motorboat-craft-ali');
  }

  for (const query of ['رایان افراسیابی', 'بازی ماهیگیری']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Fishing Focus Game`);
    assert.equal(results[0].id, 'fishing-focus-game-rayan');
  }

  for (const query of ['راستین رهاور', 'پر جادویی', 'وازلین']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Magic Feather`);
    assert.equal(results[0].id, 'magic-feather-rastin');
  }

  for (const query of ['دلارا پوریامهر']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Soluble Delara`);
    assert.equal(results[0].id, 'soluble-insoluble-delara');
  }

  for (const query of ['پرهام حسینی فهندژسعدی', 'میوه‌های بازیگوش', 'پوست نارنگی']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Playful Fruits`);
    assert.equal(results[0].id, 'playful-fruits-parham');
  }

  for (const query of ['پرنیان زارع مهذبیه', 'آبلیمو', 'لوبیا']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Soluble Parnian`);
    assert.equal(results[0].id, 'soluble-insoluble-parnian');
  }

  for (const query of ['ایلیا نجفی', 'طاووس']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Peacock Birds`);
    assert.equal(results[0].id, 'peacock-birds-iliya');
  }

  for (const query of ['الفباتک', 'امیر زارع', 'کارنامه‌ساز هوشمند', 'حضور و غیاب هوشمند']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Alefbatec`);
    assert.equal(results[0].id, 'alefbatec-school-platform');
  }

  for (const query of ['مربی کوچولو', 'Morabbi Koochooloo', 'شهراد بشارتی', 'پومودورو', 'گیاه مجازی']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Morabbi Koochooloo`);
    assert.equal(results[0].id, 'morabbi-koochooloo');
  }
});

test('normalizeSearchText handles Persian/Arabic character variants', () => {
  assert.equal(normalizeSearchText('  پزشكي و زيست  '), 'پزشکی و زیست');
});

test('getProjectMediaUrl and buildProjectMediaManifest handle local and GitHub Pages subpaths', () => {
  assert.equal(
    getProjectMediaUrl('mitrax', 'demo.mp4', '/'),
    '/projects/mitrax/demo.mp4',
  );
  assert.equal(
    getProjectMediaUrl('ocupilot-pro', 'demo.mp4', '/vetren/'),
    '/vetren/projects/ocupilot-pro/demo.mp4',
  );
  assert.equal(
    getProjectMediaUrl('neurospace-omega', 'demo.mp4', '/vetren/'),
    '/vetren/projects/neurospace-omega/demo.mp4',
  );
  const b2Manifest = buildProjectMediaManifest('b2-book-translator', '/vetren/');
  assert.equal(b2Manifest.demoVideo, '/vetren/projects/b2-book-translator/demo.mp4');
  assert.ok(b2Manifest.screenshots.includes('/vetren/projects/b2-book-translator/1.png'));
  const b2CogManifest = buildProjectMediaManifest('b2-hybrid-cognitive', '/vetren/');
  assert.equal(b2CogManifest.presentationPptx, '/vetren/projects/b2-hybrid-cognitive/presentation.pptx');
  assert.equal(
    getProjectMediaUrl('new-horizons', 'demo.mp4', '/vetren/'),
    '/vetren/projects/new-horizons/demo.mp4',
  );
  assert.equal(
    getProjectMediaUrl('yeast-bubble', 'demo.mp4', '/vetren/'),
    '/vetren/projects/yeast-bubble/demo.mp4',
  );
  assert.equal(
    getProjectMediaUrl('red-cabbage', 'demo.mp4', '/vetren/'),
    '/vetren/projects/red-cabbage/demo.mp4',
  );
  assert.equal(
    getProjectMediaUrl('fiery-rocket', 'demo.mp4', '/vetren/'),
    '/vetren/projects/fiery-rocket/demo.mp4',
  );

  const nuclearManifest = buildProjectMediaManifest('nuclear-club', '/vetren/');
  assert.equal(nuclearManifest.presentationPdf, '/vetren/projects/nuclear-club/presentation.pdf');

  const govManifest = buildProjectMediaManifest('ideation-governance', '/vetren/');
  assert.equal(govManifest.presentationPptx, '/vetren/projects/ideation-governance/presentation.pptx');

  const histManifest = buildProjectMediaManifest('science-tech-history', '/vetren/');
  assert.equal(histManifest.presentationPptx, '/vetren/projects/science-tech-history/presentation.pptx');

  assert.equal(
    getProjectMediaUrl('body-supporting-foods', 'demo.mp4', '/vetren/'),
    '/vetren/projects/body-supporting-foods/demo.mp4',
  );

  const reactorManifest = buildProjectMediaManifest('nuclear-reactor-model', '/vetren/');
  assert.ok(
    reactorManifest.screenshots.includes(
      '/vetren/projects/nuclear-reactor-model/photo.jpg',
    ),
  );

  const motionManifest = buildProjectMediaManifest('secret-of-motion', '/vetren/');
  assert.equal(
    motionManifest.demoVideo,
    '/vetren/projects/secret-of-motion/demo.mp4',
  );
  assert.equal(
    resolvePublicAssetUrl('/assets/aistudio/p3_b1545bf0.png', '/vetren/'),
    '/vetren/assets/aistudio/p3_b1545bf0.png',
  );

  const microbialManifest = buildProjectMediaManifest('microbial-resistance', '/vetren/');
  assert.equal(
    microbialManifest.demoVideo,
    '/vetren/projects/microbial-resistance/demo.mp4',
  );

  const earManifest = buildProjectMediaManifest('ear-anatomy', '/vetren/');
  assert.equal(
    earManifest.demoVideo,
    '/vetren/projects/ear-anatomy/demo.mp4',
  );

  const plantManifest = buildProjectMediaManifest('plant-doctor', '/vetren/', [
    'handbrake-5min.m4v',
  ]);
  assert.equal(
    plantManifest.demoVideo,
    '/vetren/projects/plant-doctor/handbrake-5min.m4v',
  );
  assert.ok(
    plantManifest.videoCandidates.includes(
      '/vetren/projects/plant-doctor/demo.mkv',
    ),
  );
  assert.ok(
    plantManifest.videoCandidates.includes(
      '/vetren/projects/plant-doctor/demo.m4v',
    ),
  );

  const crochetManifest = buildProjectMediaManifest(
    'fantasy-crochet-crafts',
    '/vetren/',
    ['5.jpg', '2.jpg', '1.jpg', '4.jpg', '3.jpg'],
  );
  assert.deepEqual(crochetManifest.discoveredScreenshots, [
    '/vetren/projects/fantasy-crochet-crafts/1.jpg',
    '/vetren/projects/fantasy-crochet-crafts/2.jpg',
    '/vetren/projects/fantasy-crochet-crafts/3.jpg',
    '/vetren/projects/fantasy-crochet-crafts/4.jpg',
    '/vetren/projects/fantasy-crochet-crafts/5.jpg',
  ]);
  const nasaManifest = buildProjectMediaManifest('nasa-asteroid-search', '/vetren/');
  assert.ok(
    nasaManifest.screenshots.includes('/vetren/projects/nasa-asteroid-search/5.jpg'),
  );
});

test('getBentoSpanClass maps responsive 2x2 featured card correctly', () => {
  const featured = getBentoSpanClass('2x2');
  assert.match(featured, /col-span-1/);
  assert.match(featured, /sm:col-span-2/);
  assert.match(featured, /lg:col-span-2/);
  assert.match(featured, /lg:row-span-2/);
});

test('getInitialTheme defaults strictly to light mode unless dark is explicitly stored', () => {
  assert.equal(getInitialTheme(null), 'light');
  assert.equal(getInitialTheme(undefined), 'light');
  assert.equal(getInitialTheme('light'), 'light');
  assert.equal(getInitialTheme('dark'), 'dark');
});

test('computeTransitionRadius covers the farthest corner of the viewport', () => {
  assert.equal(computeTransitionRadius(0, 0, 300, 400), 500);
  assert.equal(computeTransitionRadius(720, 450, 1440, 900), Math.ceil(Math.hypot(720, 450)));
});

test('isAndroidUserAgent and shouldShowAndroidTouchTip target Android devices accurately', () => {
  const androidChrome =
    'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36';
  const iPhoneSafari =
    'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1';
  const desktopChrome =
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';

  assert.equal(isAndroidUserAgent(androidChrome), true);
  assert.equal(isAndroidUserAgent(iPhoneSafari), false);
  assert.equal(isAndroidUserAgent(desktopChrome), false);

  assert.equal(shouldShowAndroidTouchTip(androidChrome), true);
  assert.equal(shouldShowAndroidTouchTip(desktopChrome), false);
  assert.equal(shouldShowAndroidTouchTip(desktopChrome, '?android=1'), true);
});

test('GRADE_LEVELS separates kindergarten-elementary (26) and secondary (24) stages accurately', () => {
  assert.deepEqual(
    GRADE_LEVELS.map((g) => g.label.fa),
    ['همه مقاطع', 'کودکستان و ابتدایی', 'متوسطه'],
  );
  assert.equal(filterProjects(PROJECTS, 'all', '', 'all').length, 50);

  const secondaryResults = filterProjects(PROJECTS, 'all', '', 'secondary');
  assert.equal(secondaryResults.length, 24);
  assert.deepEqual(
    secondaryResults.map((p) => p.slug),
    [
      'mitrax',
      'ocupilot-pro',
      'neurospace-omega',
      'b2-book-translator',
      'b2-hybrid-cognitive',
      'nuclear-club',
      'ideation-governance',
      'science-tech-history',
      'body-supporting-foods',
      'nuclear-reactor-model',
      'secret-of-motion',
      'microbial-resistance',
      'plant-doctor',
      'liquid-density',
      'nexus',
      'smart-home-energy',
      'fantasy-crochet-crafts',
      'smart-periodic-table',
      'citadel-of-magic-knowledge',
      'brain-mri-ct-analyzer',
      'persian-voice-podcast',
      'cipherlab-pro',
      'nasa-asteroid-search',
      'alefbatec-school-platform',
    ],
  );

  const elementaryResults = filterProjects(PROJECTS, 'all', '', 'kindergarten-elementary');
  assert.equal(elementaryResults.length, 26);
  assert.deepEqual(
    elementaryResults.map((p) => p.slug),
    [
      'new-horizons',
      'yeast-bubble',
      'red-cabbage',
      'fiery-rocket',
      'ear-anatomy',
      'eagle-characteristics',
      'quail-life',
      'escaping-pepper',
      'day-and-night',
      'solar-system-kids',
      'pangolin-life',
      'recycled-science-inventions',
      'canary-life',
      'pneumatic-crane-kids',
      'recycled-fan-kids',
      'recycled-elevator-kids',
      'soluble-insoluble-sofia',
      'birds-of-prey-ali',
      'motorboat-craft-ali',
      'fishing-focus-game-rayan',
      'magic-feather-rastin',
      'soluble-insoluble-delara',
      'playful-fruits-parham',
      'soluble-insoluble-parnian',
      'peacock-birds-iliya',
      'morabbi-koochooloo',
    ],
  );
});
