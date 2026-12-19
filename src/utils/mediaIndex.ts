import { PROJECT_MEDIA_INDEX } from 'virtual:project-media-index';

/**
 * Returns the exact list of real media files auto-discovered inside
 * `public/projects/<slug>/` at dev/build time (regardless of filename or extension).
 */
export function getDiscoveredProjectFiles(slug: string): string[] {
  return PROJECT_MEDIA_INDEX[slug] ?? [];
}
