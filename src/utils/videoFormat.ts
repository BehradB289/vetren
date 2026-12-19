export type DetectedVideoContainer =
  | 'mp4'
  | 'webm'
  | 'ogg'
  | 'avi'
  | 'flv'
  | 'mpegts'
  | 'git-lfs-pointer'
  | 'html-fallback'
  | 'unknown';

export const VIDEO_EXTENSIONS = [
  '.mp4',
  '.m4v',
  '.webm',
  '.mkv',
  '.mov',
  '.ogv',
  '.ogg',
  '.avi',
  '.3gp',
  '.flv',
  '.m2ts',
  '.ts',
  '.wmv',
] as const;

export const IMAGE_EXTENSIONS = [
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.gif',
  '.avif',
] as const;

const VIDEO_EXTENSION_PRIORITY: Record<string, number> = {
  '.mp4': 1,
  '.webm': 2,
  '.m4v': 3,
  '.mov': 4,
  '.mkv': 5,
  '.ogv': 6,
  '.ogg': 7,
  '.3gp': 8,
  '.ts': 9,
  '.m2ts': 10,
  '.avi': 11,
  '.flv': 12,
  '.wmv': 13,
};

export function getLowerExtension(filename: string): string {
  const clean = filename.split('?')[0].split('#')[0];
  const dotIdx = clean.lastIndexOf('.');
  if (dotIdx < 0) return '';
  return clean.slice(dotIdx).toLowerCase();
}

export function isVideoFilename(filename: string): boolean {
  const ext = getLowerExtension(filename);
  return (VIDEO_EXTENSIONS as readonly string[]).includes(ext);
}

export function isImageFilename(filename: string): boolean {
  const ext = getLowerExtension(filename);
  return (IMAGE_EXTENSIONS as readonly string[]).includes(ext);
}

/**
 * Sorts discovered video filenames so the most universally web-playable formats
 * (MP4, WebM, M4V, MOV, MKV) and canonical names (`demo.*`, `video.*`) are tried first.
 */
export function sortVideoCandidates(filenames: string[]): string[] {
  return [...filenames].sort((a, b) => {
    const extA = getLowerExtension(a);
    const extB = getLowerExtension(b);
    const prioA = VIDEO_EXTENSION_PRIORITY[extA] ?? 99;
    const prioB = VIDEO_EXTENSION_PRIORITY[extB] ?? 99;
    if (prioA !== prioB) return prioA - prioB;

    const baseA = a.toLowerCase();
    const baseB = b.toLowerCase();
    const aIsDemo = baseA.startsWith('demo.') || baseA.startsWith('video.');
    const bIsDemo = baseB.startsWith('demo.') || baseB.startsWith('video.');
    if (aIsDemo !== bIsDemo) return aIsDemo ? -1 : 1;

    return a.localeCompare(b);
  });
}

/**
 * Standard fallback candidate filenames probed at runtime if no build-time
 * index entry was found (covers HandBrake defaults like .mp4, .m4v, .mkv, .webm, .mov).
 */
export function getFallbackVideoFilenames(): string[] {
  return [
    'demo.mp4',
    'demo.m4v',
    'demo.webm',
    'demo.mkv',
    'demo.mov',
    'demo.ogv',
    'video.mp4',
    'video.m4v',
    'video.webm',
    'video.mkv',
    'video.mov',
    'demo.MP4',
    'demo.M4V',
    'demo.MOV',
  ];
}

function asciiSlice(bytes: Uint8Array, start: number, length: number): string {
  const end = Math.min(bytes.length, start + length);
  let out = '';
  for (let i = start; i < end; i++) {
    out += String.fromCharCode(bytes[i]);
  }
  return out;
}

/**
 * Inspects leading binary magic bytes of a video file to reliably classify the
 * real container format (even if the server sent application/octet-stream or
 * HandBrake used .m4v / .mkv) and detect broken HTML fallbacks or Git LFS pointers.
 */
export function detectVideoContainerFromBytes(
  bytes: Uint8Array,
): DetectedVideoContainer {
  if (bytes.length < 4) return 'unknown';

  const headText = asciiSlice(bytes, 0, 96).trimStart();
  if (headText.startsWith('version https://git-lfs.github.com/spec/')) {
    return 'git-lfs-pointer';
  }
  if (/^<(?:!doctype\s+html|html\b)/i.test(headText)) {
    return 'html-fallback';
  }

  // ISO Base Media File Format (MP4, M4V, MOV, 3GP): 'ftyp' at offset 4, or 'moov'/'mdat'/'wide'/'free'
  if (bytes.length >= 8) {
    const boxType = asciiSlice(bytes, 4, 4);
    if (
      boxType === 'ftyp' ||
      boxType === 'moov' ||
      boxType === 'mdat' ||
      boxType === 'wide' ||
      boxType === 'free'
    ) {
      return 'mp4';
    }
  }

  // EBML header (WebM & Matroska / MKV): 0x1A 0x45 0xDF 0xA3
  if (
    bytes[0] === 0x1a &&
    bytes[1] === 0x45 &&
    bytes[2] === 0xdf &&
    bytes[3] === 0xa3
  ) {
    return 'webm';
  }

  // Ogg container: 'OggS'
  if (asciiSlice(bytes, 0, 4) === 'OggS') {
    return 'ogg';
  }

  // AVI container: 'RIFF' .... 'AVI '
  if (
    bytes.length >= 12 &&
    asciiSlice(bytes, 0, 4) === 'RIFF' &&
    asciiSlice(bytes, 8, 4) === 'AVI '
  ) {
    return 'avi';
  }

  // Flash Video: 'FLV'
  if (asciiSlice(bytes, 0, 3) === 'FLV') {
    return 'flv';
  }

  // MPEG-TS sync byte 0x47 every 188 bytes
  if (
    bytes[0] === 0x47 &&
    (bytes.length < 189 || bytes[188] === 0x47)
  ) {
    return 'mpegts';
  }

  return 'unknown';
}

/**
 * Returns the most browser-compatible MIME type for wrapping a Blob URL.
 * Notably maps `.m4v` / `.mov` -> `video/mp4` and `.mkv` -> `video/webm`,
 * allowing Chromium/Safari/Firefox to decode HandBrake `.m4v` and `.mkv`
 * files that servers otherwise tag as `application/octet-stream` or `video/x-matroska`.
 */
export function inferPlayableMimeType(
  filenameOrUrl: string,
  bytes?: Uint8Array,
): string {
  if (bytes && bytes.length >= 4) {
    const detected = detectVideoContainerFromBytes(bytes);
    if (detected === 'mp4') return 'video/mp4';
    if (detected === 'webm') return 'video/webm';
    if (detected === 'ogg') return 'video/ogg';
    if (detected === 'avi') return 'video/x-msvideo';
    if (detected === 'mpegts') return 'video/mp2t';
  }

  const ext = getLowerExtension(filenameOrUrl);
  switch (ext) {
    case '.mp4':
    case '.m4v':
    case '.mov':
    case '.3gp':
      return 'video/mp4';
    case '.webm':
    case '.mkv':
      return 'video/webm';
    case '.ogv':
    case '.ogg':
      return 'video/ogg';
    case '.avi':
      return 'video/x-msvideo';
    case '.ts':
    case '.m2ts':
      return 'video/mp2t';
    default:
      return 'video/mp4';
  }
}

export function getDisplayExtensionBadge(filenameOrUrl: string): string {
  const ext = getLowerExtension(filenameOrUrl).replace(/^\./, '').toUpperCase();
  return ext || 'VIDEO';
}
