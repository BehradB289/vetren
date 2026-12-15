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

test('PROJECTS registry contains Mitrax flagship project under ai category with zero secret leaks', () => {
  assert.equal(PROJECTS.length, 1);
  const mitrax = PROJECTS[0];
  assert.equal(mitrax.slug, 'mitrax');
  assert.equal(mitrax.category, 'ai');
  assert.equal(mitrax.categoryLabel, 'هوش مصنوعی');
  assert.equal(mitrax.creator.fullName, 'بهراد بشارتی');
  assert.equal(mitrax.creator.gradeAndMajor, '۱۱ تجربی');
  assert.deepEqual(mitrax.mediaTabs, ['preview', 'video']);
  assert.equal(mitrax.theme?.id, 'mitrax-obsidian-blue');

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

test('filterProjects matches Mitrax by category and all required Persian/English queries', () => {
  assert.equal(filterProjects(PROJECTS, 'all', '').length, 1);
  assert.equal(filterProjects(PROJECTS, 'ai', '').length, 1);
  assert.equal(filterProjects(PROJECTS, 'medical-bio', '').length, 0);

  for (const query of ['میتراکس', 'Mitrax', 'هوش مصنوعی', 'دستیار', 'بهراد', 'بهراد بشارتي']) {
    const results = filterProjects(PROJECTS, 'all', query);
    assert.equal(results.length, 1, `Expected query "${query}" to match Mitrax`);
    assert.equal(results[0].id, 'mitrax');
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
    getProjectMediaUrl('mitrax', 'demo.mp4', '/vitrine/'),
    '/vitrine/projects/mitrax/demo.mp4',
  );
  assert.equal(
    getProjectMediaUrl('mitrax', 'screen-1.png', '/vitrine'),
    '/vitrine/projects/mitrax/screen-1.png',
  );

  const manifest = buildProjectMediaManifest('mitrax', '/subpath/');
  assert.equal(manifest.demoVideo, '/subpath/projects/mitrax/demo.mp4');
  assert.deepEqual(manifest.screenshots, [
    '/subpath/projects/mitrax/screen-1.png',
    '/subpath/projects/mitrax/screen-2.png',
    '/subpath/projects/mitrax/screen-3.png',
  ]);
  assert.equal(manifest.presentationPdf, '/subpath/projects/mitrax/presentation.pdf');
  assert.equal(manifest.presentationPptx, '/subpath/projects/mitrax/presentation.pptx');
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

test('GRADE_LEVELS separates kindergarten-elementary and secondary stages and filters Mitrax accurately', () => {
  assert.deepEqual(
    GRADE_LEVELS.map((g) => g.label.fa),
    ['همه مقاطع', 'کودکستان و ابتدایی', 'متوسطه'],
  );
  assert.equal(PROJECTS[0].gradeLevel, 'secondary');
  assert.equal(filterProjects(PROJECTS, 'all', '', 'all').length, 1);
  assert.equal(filterProjects(PROJECTS, 'all', '', 'secondary').length, 1);
  assert.equal(
    filterProjects(PROJECTS, 'all', '', 'kindergarten-elementary').length,
    0,
  );
});
