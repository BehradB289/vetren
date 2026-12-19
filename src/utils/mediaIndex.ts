import {
  PROJECT_CORRUPTED_MEDIA_INDEX,
  PROJECT_MEDIA_INDEX,
} from 'virtual:project-media-index';

export interface CorruptedMediaEntry {
  name: string;
  size: number;
}

/**
 * Returns the exact list of real media files auto-discovered inside
 * `public/projects/<slug>/` at dev/build time (regardless of filename or extension).
 */
export function getDiscoveredProjectFiles(slug: string): string[] {
  return PROJECT_MEDIA_INDEX[slug] ?? [];
}

/**
 * Returns any tiny/empty (<32 bytes) files discovered in `public/projects/<slug>/`,
 * commonly caused by renaming a binary video inside GitHub's web editor.
 */
export function getCorruptedProjectFiles(slug: string): CorruptedMediaEntry[] {
  return PROJECT_CORRUPTED_MEDIA_INDEX[slug] ?? [];
}
