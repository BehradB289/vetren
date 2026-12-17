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
import { buildProjectMediaManifest, getProjectMediaUrl } from './media';
import { computeTransitionRadius, getInitialTheme } from './theme';
import { isAndroidUserAgent, shouldShowAndroidTouchTip } from './device';

test('PROJECTS registry contains all 14 projects with Behrad’s 5 flagships first and correct media tab order', () => {
  assert.equal(PROJECTS.length, 14);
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

  assert.equal(mitrax.category, 'ai');
  assert.equal(mitrax.categoryLabel, 'هوش مصنوعی');
  assert.equal(mitrax.gradeLevel, 'secondary');
  assert.equal(mitrax.creator.fullName, 'بهراد بشارتی');
  assert.equal(mitrax.creator.gradeAndMajor, '۱۱ تجربی');
  assert.deepEqual(mitrax.mediaTabs, ['preview', 'video', 'gallery']);
  assert.equal(mitrax.theme?.id, 'mitrax-obsidian-blue');

  assert.equal(ocuPilot.title, 'OcuPilot Pro v5.0 — کنترل ماوس با چشم');
  assert.equal(ocuPilot.category, 'coding');
  assert.equal(ocuPilot.categoryLabel, 'کدنویسی');
  assert.equal(ocuPilot.gradeLevel, 'secondary');
  assert.equal(ocuPilot.creator.fullName, 'بهراد بشارتی');
  assert.equal(ocuPilot.creator.gradeAndMajor, '۱۱ تجربی');
  assert.deepEqual(ocuPilot.mediaTabs, ['gallery', 'video']);
  assert.equal(ocuPilot.contactLinks.length, 4);
  assert.equal(ocuPilot.theme?.id, 'ocupilot-optic-mint');

  assert.equal(neuroSpace.title, 'نورواسپیس امگا — NeuroSpace');
  assert.equal(neuroSpace.category, 'medical-bio');
  assert.equal(neuroSpace.categoryLabel, 'پزشکی و زیست');
  assert.equal(neuroSpace.gradeLevel, 'secondary');
  assert.equal(neuroSpace.creator.fullName, 'بهراد بشارتی');
  assert.equal(neuroSpace.creator.gradeAndMajor, '۱۱ تجربی');
  assert.deepEqual(neuroSpace.mediaTabs, ['gallery', 'video']);
  assert.equal(neuroSpace.contactLinks.length, 4);
  assert.equal(neuroSpace.theme?.id, 'neurospace-neural-neon');

  assert.equal(b2Translator.title, 'B2 Book Translator — مترجم هوشمند کتاب');
  assert.equal(b2Translator.category, 'ai');
  assert.equal(b2Translator.categoryLabel, 'هوش مصنوعی');
  assert.equal(b2Translator.gradeLevel, 'secondary');
  assert.equal(b2Translator.creator.fullName, 'بهراد بشارتی');
  assert.equal(b2Translator.creator.gradeAndMajor, '۱۱ تجربی');
  assert.deepEqual(b2Translator.mediaTabs, ['gallery', 'video']);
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

test('filterProjects matches all 14 projects by category and Persian/English queries', () => {
  assert.equal(filterProjects(PROJECTS, 'all', '').length, 14);
  assert.equal(filterProjects(PROJECTS, 'ai', '').length, 2);
  assert.equal(filterProjects(PROJECTS, 'coding', '').length, 1);
  assert.equal(filterProjects(PROJECTS, 'science-research', '').length, 7);
  assert.equal(filterProjects(PROJECTS, 'medical-bio', '').length, 3);
  assert.equal(filterProjects(PROJECTS, 'art-design', '').length, 1);

  for (const query of ['میتراکس', 'Mitrax', 'دستیار']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Mitrax`);
    assert.equal(results[0].id, 'mitrax');
  }

  for (const query of ['OcuPilot', 'اوکوپایلوت', 'پایتون', 'ردیابی چشم', 'OpenCV']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match OcuPilot Pro`);
    assert.equal(results[0].id, 'ocupilot-pro');
  }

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

test('GRADE_LEVELS separates kindergarten-elementary (4) and secondary (10) stages accurately', () => {
  assert.deepEqual(
    GRADE_LEVELS.map((g) => g.label.fa),
    ['همه مقاطع', 'کودکستان و ابتدایی', 'متوسطه'],
  );
  assert.equal(filterProjects(PROJECTS, 'all', '', 'all').length, 14);

  const secondaryResults = filterProjects(PROJECTS, 'all', '', 'secondary');
  assert.equal(secondaryResults.length, 10);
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
    ],
  );

  const elementaryResults = filterProjects(PROJECTS, 'all', '', 'kindergarten-elementary');
  assert.equal(elementaryResults.length, 4);
  assert.deepEqual(
    elementaryResults.map((p) => p.slug),
    ['new-horizons', 'yeast-bubble', 'red-cabbage', 'fiery-rocket'],
  );
});
