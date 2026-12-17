export interface ProjectMediaManifest {
  demoVideo: string;
  posters: string[];
  screenshots: string[];
  presentationPdf: string;
  presentationPptx: string;
}

/**
 * Resolves a project media file path safely under `import.meta.env.BASE_URL`
 * so assets work reliably both on localhost and GitHub Pages subpaths.
 */
export function getProjectMediaUrl(
  slug: string,
  filename: string,
  baseUrl: string = import.meta.env?.BASE_URL ?? '/',
): string {
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const cleanSlug = slug.replace(/^\/+|\/+$/g, '');
  const cleanFile = filename.replace(/^\/+/, '');
  return `${normalizedBase}projects/${cleanSlug}/${cleanFile}`;
}

export function buildProjectMediaManifest(
  slug: string,
  baseUrl?: string,
): ProjectMediaManifest {
  return {
    demoVideo: getProjectMediaUrl(slug, 'demo.mp4', baseUrl),
    posters: [
      getProjectMediaUrl(slug, 'poster.webp', baseUrl),
      getProjectMediaUrl(slug, 'poster.png', baseUrl),
    ],
    screenshots: [
      getProjectMediaUrl(slug, '1.png', baseUrl),
      getProjectMediaUrl(slug, '1.jpg', baseUrl),
      getProjectMediaUrl(slug, '1.webp', baseUrl),
      getProjectMediaUrl(slug, '2.png', baseUrl),
      getProjectMediaUrl(slug, '2.jpg', baseUrl),
      getProjectMediaUrl(slug, '2.webp', baseUrl),
      getProjectMediaUrl(slug, '3.png', baseUrl),
      getProjectMediaUrl(slug, '3.jpg', baseUrl),
      getProjectMediaUrl(slug, '3.webp', baseUrl),
      getProjectMediaUrl(slug, 'photo.jpg', baseUrl),
      getProjectMediaUrl(slug, 'photo.png', baseUrl),
      getProjectMediaUrl(slug, 'photo.webp', baseUrl),
      getProjectMediaUrl(slug, 'screen-1.png', baseUrl),
      getProjectMediaUrl(slug, 'screen-2.png', baseUrl),
      getProjectMediaUrl(slug, 'screen-3.png', baseUrl),
    ],
    presentationPdf: getProjectMediaUrl(slug, 'presentation.pdf', baseUrl),
    presentationPptx: getProjectMediaUrl(slug, 'presentation.pptx', baseUrl),
  };
}

/**
 * Probes whether a static asset actually exists in `public/` rather than
 * hitting a dev-server HTML SPA fallback.
 */
export async function probeMediaAsset(url: string): Promise<boolean> {
  try {
    const response = await fetch(url, { method: 'HEAD' });
    if (!response.ok) return false;
    const contentType = response.headers.get('content-type') ?? '';
    if (contentType.includes('text/html')) return false;
    return true;
  } catch {
    return false;
  }
}
