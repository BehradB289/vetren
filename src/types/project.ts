import type { ReactNode } from 'react';

export type Locale = 'fa' | 'en';

export type CategoryId =
  | 'all'
  | 'medical-bio'
  | 'ai'
  | 'coding'
  | 'engineering'
  | 'science-research'
  | 'art-design';

export type GradeLevel = 'kindergarten-elementary' | 'secondary';

export type GradeFilterId = 'all' | GradeLevel;

export type MediaTabId = 'preview' | 'video' | 'gallery' | 'presentation';

export type BentoSpan = '1x1' | '2x1' | '1x2' | '2x2';

export interface GradeDefinition {
  id: GradeFilterId;
  label: Record<Locale, string>;
}

export interface CategoryDefinition {
  id: CategoryId;
  label: Record<Locale, string>;
  accentClass: string;
  glowClass: string;
}

export interface ProjectHighlight {
  id: string;
  title: string;
  description: string;
  icon: 'eye' | 'workflow' | 'audio' | 'shield';
}

export interface ProjectCreatorInfo {
  fullName: string;
  monogram: string;
  gradeAndMajor: string;
  festivalSection: string;
  role: string;
  bio: string;
}

export interface ProjectContactLink {
  id: 'github' | 'linkedin' | 'telegram' | 'phone';
  label: string;
  subLabel: string;
  href: string;
  copyValue?: string;
}

export interface ProjectThemeConfig {
  id: string;
  /** CSS gradient used on top accent rims across the project's card, modal, and stages */
  rimGradient: string;
  /** Primary neon accent hex color for highlights, orbs, and active controls */
  primaryHex: string;
  /** Secondary neon accent hex color */
  secondaryHex: string;
  /** Modal dialog surface & border classes (completely isolated from site Light/Dark mode) */
  modalSurfaceClass: string;
  /** Modal scrollbar class (isolated from site scrollbar) */
  scrollbarClass: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  gradeLevel: GradeLevel;
  badgeLabel?: string;
  span: BentoSpan;
  author: string;
  tags: string[];
  detailHeading: string;
  detailHook: string;
  overviewParagraphs: string[];
  highlights: ProjectHighlight[];
  capabilities: string[];
  creator: ProjectCreatorInfo;
  contactLinks: ProjectContactLink[];
  mediaTabs?: MediaTabId[];
  /**
   * Independent project theme palette — completely isolated from the site's
   * Light/Dark theme switcher and seasonal accent color.
   */
  theme?: ProjectThemeConfig;
  /**
   * Optional custom cover renderer for bespoke interactive Bento cards.
   */
  renderCard?: (onOpen: (project: ProjectItem) => void) => ReactNode;
}
