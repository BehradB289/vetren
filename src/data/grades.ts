import type { GradeDefinition } from '../types/project';

/**
 * Educational grade-level division for the seasonal student exhibition:
 * 1. کودکستان و ابتدایی (Kindergarten & Elementary)
 * 2. متوسطه (Middle & High School / Secondary)
 */
export const GRADE_LEVELS: readonly GradeDefinition[] = [
  {
    id: 'all',
    label: { fa: 'همه مقاطع', en: 'All Levels' },
  },
  {
    id: 'kindergarten-elementary',
    label: { fa: 'کودکستان و ابتدایی', en: 'Kindergarten & Elementary' },
  },
  {
    id: 'secondary',
    label: { fa: 'متوسطه', en: 'Secondary' },
  },
];
