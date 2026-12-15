import type {
  BentoSpan,
  CategoryId,
  GradeFilterId,
  ProjectItem,
} from '../types/project';

export const BENTO_SPAN_CLASSES: Record<BentoSpan, string> = {
  '1x1': 'col-span-1 row-span-1',
  '2x1': 'col-span-1 sm:col-span-2 row-span-1',
  '1x2': 'col-span-1 row-span-2',
  // Featured 2x2 on desktop, 2x1 on tablet, 1x1 on mobile
  '2x2': 'col-span-1 row-span-1 sm:col-span-2 sm:row-span-1 lg:col-span-2 lg:row-span-2',
};

/**
 * Normalizes Persian/Arabic character variants (ي -> ی, ك -> ک) and whitespace
 * so Persian search queries match consistently regardless of keyboard layout.
 */
export function normalizeSearchText(value: string): string {
  return value
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/\u200c/g, ' ')
    .trim()
    .toLowerCase();
}

export function getBentoSpanClass(span: BentoSpan): string {
  return BENTO_SPAN_CLASSES[span] ?? BENTO_SPAN_CLASSES['1x1'];
}

export function filterProjects(
  projects: readonly ProjectItem[],
  selectedCategory: CategoryId,
  searchQuery: string,
  selectedGrade: GradeFilterId = 'all',
): ProjectItem[] {
  const normalizedQuery = normalizeSearchText(searchQuery);

  return projects.filter((project) => {
    const matchesGrade =
      selectedGrade === 'all' || project.gradeLevel === selectedGrade;

    if (!matchesGrade) {
      return false;
    }

    const matchesCategory =
      selectedCategory === 'all' || project.category === selectedCategory;

    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const gradeKeyword =
      project.gradeLevel === 'secondary'
        ? 'متوسطه دبیرستان راهنمایی'
        : 'کودکستان ابتدایی پیش دبستانی';

    const searchableHaystack = [
      project.title,
      project.subtitle,
      project.slug,
      project.categoryLabel,
      project.author,
      project.detailHeading,
      gradeKeyword,
      ...project.tags,
      ...project.capabilities,
    ]
      .map(normalizeSearchText)
      .join(' ');

    return searchableHaystack.includes(normalizedQuery);
  });
}
