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
  icon:
    | 'eye'
    | 'workflow'
    | 'audio'
    | 'shield'
    | 'orbit'
    | 'planet'
    | 'moons'
    | 'telescope'
    | 'microscope'
    | 'flask'
    | 'wind'
    | 'sparkles'
    | 'droplet'
    | 'palette'
    | 'flame'
    | 'leaf'
    | 'rocket'
    | 'arrowUpDown'
    | 'wrench'
    | 'lightbulb'
    | 'atom'
    | 'fileText'
    | 'trophy'
    | 'radio'
    | 'bookOpen'
    | 'listChecks'
    | 'scale'
    | 'landmark'
    | 'hourglass'
    | 'compass'
    | 'cpu'
    | 'sprout'
    | 'film'
    | 'cog'
    | 'zap'
    | 'scanEye'
    | 'crosshair'
    | 'history'
    | 'activity'
    | 'penTool'
    | 'box'
    | 'sliders'
    | 'languages'
    | 'brainCircuit'
    | 'bookMarked'
    | 'cloud'
    | 'layers'
    | 'scanLine'
    | 'server'
    | 'gitBranch'
    | 'car'
    | 'pill'
    | 'clapperboard'
    | 'ear'
    | 'waves'
    | 'smartphone'
    | 'messageCircle'
    | 'video'
    | 'thermometer'
    | 'bell'
    | 'batteryCharging';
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
  id: 'github' | 'linkedin' | 'telegram' | 'phone' | 'website' | 'channel' | 'handle';
  label: string;
  subLabel: string;
  href: string;
  copyValue?: string;
}

export interface ProjectThemeConfig {
  id: string;
  /** CSS gradient used on top accent rims across the project's card, modal, and stages */
  rimGradient: string;
  /** Primary neon accent hex color for highlights, orbs, custom cursor, and active controls */
  primaryHex: string;
  /** Secondary accent hex color */
  secondaryHex: string;
  /** Modal dialog surface & border classes (completely isolated from site Light/Dark mode) */
  modalSurfaceClass: string;
  /** Sticky modal header background class */
  modalHeaderClass: string;
  /** Category & festival section badge classes inside modal */
  badgeClass: string;
  /** Close button hover & focus ring classes */
  closeButtonClass: string;
  /** Detail hook subtitle color class */
  hookTextClass: string;
  /** Highlight mini-card surface & hover border classes */
  highlightCardClass: string;
  /** Highlight icon wrapper classes */
  highlightIconBoxClass: string;
  /** Creator side card surface & border classes */
  creatorCardClass: string;
  /** Radial CSS gradient behind creator monogram */
  avatarGlowCss: string;
  /** Creator avatar circle styling classes */
  avatarCircleClass: string;
  /** Creator metadata icon accent classes [primary, secondary] */
  metaIconPrimaryClass: string;
  metaIconSecondaryClass: string;
  /** Active media tab pill background & border classes */
  activeTabClass: string;
  /** Video empty-state container border & surface classes */
  videoEmptyClass: string;
  /** Video empty-state play icon box classes */
  videoIconBoxClass: string;
  /** Video empty-state path pill classes */
  videoPathBadgeClass: string;
  /** Contact links card surface & hover classes matching project theme */
  contactCardClass: string;
  /** Contact links icon box border/bg/text classes */
  contactIconBoxClass: string;
  /** Contact copy button idle classes */
  contactCopyBtnClass: string;
  /** Contact copy button copied confirmation classes */
  contactCopiedBtnClass: string;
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
  /** Optional bundled/attached gallery image paths under public/ displayed directly in Gallery */
  staticGalleryImages?: string[];
  /** Optional target number of photo slots shown in multi-photo gallery guides (e.g., 5) */
  gallerySlots?: number;
  /** Primary file format when the project uses the presentation stage ('pdf' or 'pptx') */
  presentationFormat?: 'pdf' | 'pptx';
  /** Optional custom Persian label for the interactive preview tab */
  previewTabLabel?: string;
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
