import {
  getFallbackVideoFilenames,
  isImageFilename,
  isVideoFilename,
  sortVideoCandidates,
} from './videoFormat';

export interface ProjectMediaManifest {
  demoVideo: string;
  /** Ordered list of candidate video URLs (discovered files first, then multi-format fallbacks) */
  videoCandidates: string[];
  /** Auto-discovered video URLs known to exist at build/dev time (zero-probe fast path) */
  discoveredVideos: string[];
  posters: string[];
  screenshots: string[];
  discoveredScreenshots: string[];
  presentationPdf: string;
  presentationPptx: string;
  discoveredPdf: string | null;
  discoveredPptx: string | null;
}

/**
 * Resolves any public asset path safely under `import.meta.env.BASE_URL`
 * so bundled assets work reliably both on localhost and GitHub Pages subpaths.
 */
export function resolvePublicAssetUrl(
  assetPath: string,
  baseUrl: string = import.meta.env?.BASE_URL ?? '/',
): string {
  if (/^https?:\/\//i.test(assetPath)) return assetPath;
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const cleanPath = assetPath.replace(/^\/+/, '');
  return `${normalizedBase}${cleanPath}`;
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
  const cleanFile = filename
    .replace(/^\/+/, '')
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');
  return `${normalizedBase}projects/${cleanSlug}/${cleanFile}`;
}

export function buildProjectMediaManifest(
  slug: string,
  baseUrl?: string,
  discoveredFiles: string[] = [],
): ProjectMediaManifest {
  const discoveredVideoNames = sortVideoCandidates(
    discoveredFiles.filter((file) => isVideoFilename(file)),
  );
  const discoveredVideos = discoveredVideoNames.map((file) =>
    getProjectMediaUrl(slug, file, baseUrl),
  );

  const fallbackVideos = getFallbackVideoFilenames().map((file) =>
    getProjectMediaUrl(slug, file, baseUrl),
  );
  const videoCandidates = Array.from(
    new Set([...discoveredVideos, ...fallbackVideos]),
  );

  const discoveredPosterNames = discoveredFiles.filter(
    (file) => isImageFilename(file) && /^poster\./i.test(file),
  );
  const discoveredScreenshotNames = discoveredFiles
    .filter((file) => isImageFilename(file) && !/^poster\./i.test(file))
    .sort((a, b) =>
      a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }),
    );
  const discoveredScreenshots = discoveredScreenshotNames.map((file) =>
    getProjectMediaUrl(slug, file, baseUrl),
  );

  const discoveredPdfName =
    discoveredFiles.find((file) => /\.pdf$/i.test(file)) ?? null;
  const discoveredPptxName =
    discoveredFiles.find((file) => /\.pptx$/i.test(file)) ?? null;

  const numberedScreenshots = [1, 2, 3, 4, 5].flatMap((num) => [
    `${num}.png`,
    `${num}.jpg`,
    `${num}.jpeg`,
    `${num}.webp`,
  ]);
  const defaultScreenshots = [
    ...numberedScreenshots,
    'photo.jpg',
    'photo.jpeg',
    'photo.png',
    'photo.webp',
    'screen-1.png',
    'screen-2.png',
    'screen-3.png',
    'screen-4.png',
    'screen-5.png',
  ].map((file) => getProjectMediaUrl(slug, file, baseUrl));

  return {
    demoVideo: discoveredVideos[0] ?? getProjectMediaUrl(slug, 'demo.mp4', baseUrl),
    videoCandidates,
    discoveredVideos,
    posters: Array.from(
      new Set([
        ...discoveredPosterNames.map((file) =>
          getProjectMediaUrl(slug, file, baseUrl),
        ),
        getProjectMediaUrl(slug, 'poster.webp', baseUrl),
        getProjectMediaUrl(slug, 'poster.png', baseUrl),
        getProjectMediaUrl(slug, 'poster.jpg', baseUrl),
      ]),
    ),
    screenshots: Array.from(
      new Set([...discoveredScreenshots, ...defaultScreenshots]),
    ),
    discoveredScreenshots,
    presentationPdf: discoveredPdfName
      ? getProjectMediaUrl(slug, discoveredPdfName, baseUrl)
      : getProjectMediaUrl(slug, 'presentation.pdf', baseUrl),
    presentationPptx: discoveredPptxName
      ? getProjectMediaUrl(slug, discoveredPptxName, baseUrl)
      : getProjectMediaUrl(slug, 'presentation.pptx', baseUrl),
    discoveredPdf: discoveredPdfName
      ? getProjectMediaUrl(slug, discoveredPdfName, baseUrl)
      : null,
    discoveredPptx: discoveredPptxName
      ? getProjectMediaUrl(slug, discoveredPptxName, baseUrl)
      : null,
  };
}

/**
 * Probes whether a static asset actually exists in `public/` rather than
 * hitting a dev-server HTML SPA fallback. Falls back from `HEAD` to a tiny
 * `Range: bytes=0-1` `GET` request so large videos work even behind hosts
 * or proxies that reject `HEAD` requests.
 */
export async function probeMediaAsset(url: string): Promise<boolean> {
  try {
    const headRes = await fetch(url, { method: 'HEAD' });
    if (headRes.ok) {
      const contentType = (headRes.headers.get('content-type') ?? '').toLowerCase();
      if (contentType.includes('text/html')) return false;
      const contentLength = headRes.headers.get('content-length');
      if (contentLength !== null) {
        const size = Number.parseInt(contentLength, 10);
        if (Number.isFinite(size) && size < 32) return false;
      }
      return true;
    }
    // 404 definitely does not exist; 405/403/501 may just disallow HEAD
    if (headRes.status === 404) return false;
  } catch {
    // Fall through to Range GET probe
  }

  try {
    const rangeRes = await fetch(url, {
      method: 'GET',
      headers: { Range: 'bytes=0-1' },
    });
    if (!rangeRes.ok && rangeRes.status !== 206) return false;
    const contentType = (rangeRes.headers.get('content-type') ?? '').toLowerCase();
    if (contentType.includes('text/html')) return false;
    const contentRange = rangeRes.headers.get('content-range');
    const totalMatch = contentRange?.match(/\/(\d+)$/);
    if (totalMatch) {
      const totalSize = Number.parseInt(totalMatch[1], 10);
      if (Number.isFinite(totalSize) && totalSize < 32) {
        try {
          await rangeRes.body?.cancel();
        } catch {
          // ignore
        }
        return false;
      }
    }
    // Abort body stream immediately if server ignored Range and started full transfer
    try {
      await rangeRes.body?.cancel();
    } catch {
      // ignore cancel errors
    }
    return true;
  } catch {
    return false;
  }
}

/**
 * Probes an ordered list of candidate URLs and returns all existing URLs in order.
 */
export async function probeAvailableAssets(urls: string[]): Promise<string[]> {
  if (urls.length === 0) return [];
  const results = await Promise.all(urls.map((url) => probeMediaAsset(url)));
  return urls.filter((_, idx) => results[idx]);
}
