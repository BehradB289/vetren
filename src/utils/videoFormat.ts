export type DetectedVideoContainer =
  | 'mp4'
  | 'webm'
  | 'ogg'
  | 'avi'
  | 'flv'
  | 'wmv'
  | 'mpegts'
  | 'mpegps'
  | 'zip-archive'
  | 'pdf-document'
  | 'git-lfs-pointer'
  | 'html-fallback'
  | 'unknown';

export interface VideoCodecHints {
  hasHevc: boolean;
  hasAvc: boolean;
  hasMpeg4: boolean;
  hasAc3OrDts: boolean;
  isMatroska: boolean;
}

export type TranscodeStrategy = 'remux-then-transcode' | 'full-transcode';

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
  '.mpg',
  '.mpeg',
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
  '.mpg': 11,
  '.mpeg': 12,
  '.avi': 13,
  '.flv': 14,
  '.wmv': 15,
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
 * Checks whether a downloaded video buffer is an empty or truncated placeholder
 * (for example a 2-byte CRLF file).
 */
export function isEmptyOrTruncatedVideoBytes(byteLength: number): boolean {
  return byteLength < 32;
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
    'demo.avi',
    'demo.wmv',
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
 * HandBrake used .m4v / .mkv) and detect broken HTML fallbacks, misnamed archives,
 * or Git LFS pointers.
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

  // ZIP / PPTX / DOCX archive accidentally renamed to .mp4: PK\x03\x04
  if (
    bytes[0] === 0x50 &&
    bytes[1] === 0x4b &&
    bytes[2] === 0x03 &&
    bytes[3] === 0x04
  ) {
    return 'zip-archive';
  }

  // PDF document accidentally renamed to .mp4: %PDF-
  if (asciiSlice(bytes, 0, 5) === '%PDF-') {
    return 'pdf-document';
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

  // Windows Media / ASF container: 30 26 B2 75 8E 66 CF 11
  if (
    bytes.length >= 8 &&
    bytes[0] === 0x30 &&
    bytes[1] === 0x26 &&
    bytes[2] === 0xb2 &&
    bytes[3] === 0x75 &&
    bytes[4] === 0x8e &&
    bytes[5] === 0x66 &&
    bytes[6] === 0xcf &&
    bytes[7] === 0x11
  ) {
    return 'wmv';
  }

  // Flash Video: 'FLV'
  if (asciiSlice(bytes, 0, 3) === 'FLV') {
    return 'flv';
  }

  // MPEG Program Stream (.mpg / .mpeg / .vob): 0x00 0x00 0x01 0xBA
  if (
    bytes[0] === 0x00 &&
    bytes[1] === 0x00 &&
    bytes[2] === 0x01 &&
    bytes[3] === 0xba
  ) {
    return 'mpegps';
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
 * Scans the leading and trailing metadata windows (up to 64KB each, covering
 * both faststart and end-of-file moov atoms) for common video/audio codec FourCCs.
 */
export function detectCodecHintsFromBytes(bytes: Uint8Array): VideoCodecHints {
  const windowSize = 65536;
  const headText = asciiSlice(bytes, 0, Math.min(bytes.length, windowSize));
  const tailStart = Math.max(windowSize, bytes.length - windowSize);
  const tailText =
    tailStart < bytes.length
      ? asciiSlice(bytes, tailStart, bytes.length - tailStart)
      : '';
  const sample = `${headText}\n${tailText}`;

  return {
    hasHevc: /hvc1|hev1|V_MPEGH\/ISO\/HEVC/i.test(sample),
    hasAvc: /avc1|avc3|V_MPEG4\/ISO\/AVC/i.test(sample),
    hasMpeg4: /mp4v|V_MPEG4\/ISO\/ASP|XVID|DIVX|DX50|FMP4/.test(sample),
    hasAc3OrDts: /ac-3|ec-3|A_AC3|A_EAC3|A_DTS/.test(sample),
    isMatroska: /matroska/i.test(headText.slice(0, 256)),
  };
}

/**
 * Decides whether the in-browser FFmpeg engine should try an ultra-fast video
 * stream copy remux (`-c:v copy -c:a aac`) first, or jump directly to full H.264
 * software transcoding (e.g., for HEVC/H.265, Xvid/MPEG-4, AVI, WMV, or audio-only failure).
 */
export function chooseTranscodeStrategy(
  container: DetectedVideoContainer,
  hints: VideoCodecHints,
  hadAudioOnly: boolean,
): TranscodeStrategy {
  if (hadAudioOnly) return 'full-transcode';
  if (hints.hasHevc && !hints.hasAvc) return 'full-transcode';
  if (hints.hasMpeg4 && !hints.hasAvc) return 'full-transcode';
  if (container === 'avi' || container === 'wmv' || container === 'mpegps') {
    return 'full-transcode';
  }
  return 'remux-then-transcode';
}

/**
 * Parses `Duration: HH:MM:SS.xx` from an FFmpeg log line into seconds.
 */
export function parseFfmpegDurationSeconds(logLine: string): number | null {
  const match = logLine.match(/Duration:\s*(\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?/);
  if (!match) return null;
  const hours = Number.parseInt(match[1], 10);
  const minutes = Number.parseInt(match[2], 10);
  const seconds = Number.parseInt(match[3], 10);
  const frac = match[4] ? Number.parseFloat(`0.${match[4]}`) : 0;
  const total = hours * 3600 + minutes * 60 + seconds + frac;
  return Number.isFinite(total) && total > 0 ? total : null;
}

/**
 * Parses `time=HH:MM:SS.xx` from an FFmpeg progress log line into seconds.
 */
export function parseFfmpegProgressTimeSeconds(logLine: string): number | null {
  const match = logLine.match(/time=(\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?/);
  if (!match) return null;
  const hours = Number.parseInt(match[1], 10);
  const minutes = Number.parseInt(match[2], 10);
  const seconds = Number.parseInt(match[3], 10);
  const frac = match[4] ? Number.parseFloat(`0.${match[4]}`) : 0;
  const total = hours * 3600 + minutes * 60 + seconds + frac;
  return Number.isFinite(total) && total >= 0 ? total : null;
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
    if (detected === 'wmv') return 'video/x-ms-wmv';
    if (detected === 'mpegts') return 'video/mp2t';
    if (detected === 'mpegps') return 'video/mpeg';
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
    case '.wmv':
      return 'video/x-ms-wmv';
    case '.ts':
    case '.m2ts':
      return 'video/mp2t';
    case '.mpg':
    case '.mpeg':
      return 'video/mpeg';
    default:
      return 'video/mp4';
  }
}

export function getDisplayExtensionBadge(filenameOrUrl: string): string {
  const ext = getLowerExtension(filenameOrUrl).replace(/^\./, '').toUpperCase();
  return ext || 'VIDEO';
}
