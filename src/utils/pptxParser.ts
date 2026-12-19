import JSZip from 'jszip';

export interface PptxTextRun {
  text: string;
  bold: boolean;
  italic: boolean;
  underline: boolean;
  color: string | null;
  /** Font size expressed as % of slide width (renders cleanly via CSS `cqw`) */
  fontSizeCqw: number;
}

export interface PptxParagraph {
  align: 'left' | 'center' | 'right' | 'justify';
  rtl: boolean;
  bullet: string | null;
  level: number;
  runs: PptxTextRun[];
}

export interface PptxTableCell {
  fill: string | null;
  paragraphs: PptxParagraph[];
  colSpan?: number;
  rowSpan?: number;
}

export interface PptxTableRow {
  cells: PptxTableCell[];
}

export type PptxElement =
  | {
      kind: 'shape';
      id: string;
      x: number;
      y: number;
      w: number;
      h: number;
      rotation: number;
      geom: 'rect' | 'roundRect' | 'ellipse' | 'line';
      fill: string | null;
      stroke: string | null;
      strokeWidthPx: number;
      verticalAlign: 'top' | 'middle' | 'bottom';
      paragraphs: PptxParagraph[];
      imageUrl?: string | null;
    }
  | {
      kind: 'image';
      id: string;
      x: number;
      y: number;
      w: number;
      h: number;
      rotation: number;
      src: string;
      alt: string;
    }
  | {
      kind: 'table';
      id: string;
      x: number;
      y: number;
      w: number;
      h: number;
      rows: PptxTableRow[];
    };

export interface PptxSlideBackground {
  color: string;
  gradientCss?: string | null;
  imageUrl?: string | null;
}

export interface PptxSlide {
  index: number;
  background: PptxSlideBackground;
  elements: PptxElement[];
  plainTextSummary: string;
}

export interface ParsedPptxDeck {
  slideWidthEmu: number;
  slideHeightEmu: number;
  aspectRatio: number;
  slides: PptxSlide[];
  blobUrls: string[];
}

interface XmlNode {
  tag: string;
  localName: string;
  attrs: Record<string, string>;
  children: XmlNode[];
  text: string;
}

interface BoxEmu {
  x: number;
  y: number;
  w: number;
  h: number;
  rotation: number;
}

const DEFAULT_WIDTH_EMU = 12192000; // 13.333in (16:9 widescreen)
const DEFAULT_HEIGHT_EMU = 6858000; // 7.5in
const EMU_PER_POINT = 12700;
const RTL_SCRIPT_RE = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/;

const DEFAULT_THEME_COLORS: Record<string, string> = {
  dk1: '#111827',
  tx1: '#111827',
  lt1: '#FFFFFF',
  bg1: '#FFFFFF',
  dk2: '#1F2937',
  tx2: '#374151',
  lt2: '#F3F4F6',
  bg2: '#F3F4F6',
  accent1: '#2563EB',
  accent2: '#EA580C',
  accent3: '#64748B',
  accent4: '#D97706',
  accent5: '#0891B2',
  accent6: '#16A34A',
  hlink: '#2563EB',
  folHlink: '#7C3AED',
};

function decodeXmlEntities(input: string): string {
  return input
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex: string) =>
      String.fromCodePoint(parseInt(hex, 16)),
    )
    .replace(/&#(\d+);/g, (_, dec: string) =>
      String.fromCodePoint(parseInt(dec, 10)),
    )
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

function getLocalName(tag: string): string {
  const colonIdx = tag.indexOf(':');
  return colonIdx >= 0 ? tag.slice(colonIdx + 1) : tag;
}

/**
 * Lightweight, zero-dependency XML tree parser compatible with both browsers and Node.js.
 */
export function parseXml(xmlText: string): XmlNode {
  const root: XmlNode = {
    tag: '#root',
    localName: '#root',
    attrs: {},
    children: [],
    text: '',
  };
  const stack: XmlNode[] = [root];
  const cleaned = xmlText
    .replace(/^\uFEFF/, '')
    .replace(/<\?[\s\S]*?\?>/g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, (_, inner: string) =>
      inner.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'),
    );

  const tokenRe = /<(\/?)([A-Za-z_][\w:.-]*)((?:\s+[^<>]*?)?)(\/?)>|([^<]+)/g;
  const attrRe = /([A-Za-z_][\w:.-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;

  let match: RegExpExecArray | null;
  while ((match = tokenRe.exec(cleaned)) !== null) {
    const [, closingSlash, tagName, attrChunk, selfClosingSlash, textChunk] =
      match;
    const current = stack[stack.length - 1];

    if (textChunk !== undefined) {
      if (textChunk.length > 0) {
        current.text += decodeXmlEntities(textChunk);
      }
      continue;
    }

    if (closingSlash) {
      if (stack.length > 1) {
        for (let i = stack.length - 1; i >= 1; i--) {
          if (stack[i].tag === tagName) {
            stack.length = i;
            break;
          }
        }
      }
      continue;
    }

    const attrs: Record<string, string> = {};
    if (attrChunk) {
      attrRe.lastIndex = 0;
      let attrMatch: RegExpExecArray | null;
      while ((attrMatch = attrRe.exec(attrChunk)) !== null) {
        const key = attrMatch[1];
        const value = decodeXmlEntities(attrMatch[2] ?? attrMatch[3] ?? '');
        attrs[key] = value;
      }
    }

    const node: XmlNode = {
      tag: tagName,
      localName: getLocalName(tagName),
      attrs,
      children: [],
      text: '',
    };
    current.children.push(node);

    if (!selfClosingSlash) {
      stack.push(node);
    }
  }

  return root;
}

function findChild(node: XmlNode | undefined, localName: string): XmlNode | undefined {
  return node?.children.find((child) => child.localName === localName);
}

function findChildren(node: XmlNode | undefined, localName: string): XmlNode[] {
  return node ? node.children.filter((child) => child.localName === localName) : [];
}

function findDescendant(node: XmlNode | undefined, localName: string): XmlNode | undefined {
  if (!node) return undefined;
  for (const child of node.children) {
    if (child.localName === localName) return child;
    const nested = findDescendant(child, localName);
    if (nested) return nested;
  }
  return undefined;
}

function findDescendants(
  node: XmlNode | undefined,
  localName: string,
  out: XmlNode[] = [],
): XmlNode[] {
  if (!node) return out;
  for (const child of node.children) {
    if (child.localName === localName) out.push(child);
    findDescendants(child, localName, out);
  }
  return out;
}

function normalizeZipPath(baseDir: string, target: string): string {
  if (target.startsWith('/')) {
    return target.replace(/^\/+/, '');
  }
  const baseParts = baseDir.split('/').filter(Boolean);
  const targetParts = target.split('/').filter(Boolean);
  const combined = [...baseParts];
  for (const part of targetParts) {
    if (part === '.') continue;
    if (part === '..') {
      combined.pop();
    } else {
      combined.push(part);
    }
  }
  return combined.join('/');
}

function getDirName(filePath: string): string {
  const idx = filePath.lastIndexOf('/');
  return idx >= 0 ? filePath.slice(0, idx) : '';
}

function getRelsPath(filePath: string): string {
  const idx = filePath.lastIndexOf('/');
  if (idx < 0) return `_rels/${filePath}.rels`;
  const dir = filePath.slice(0, idx);
  const file = filePath.slice(idx + 1);
  return `${dir}/_rels/${file}.rels`;
}

async function readXmlFromZip(
  zip: JSZip,
  path: string,
): Promise<XmlNode | null> {
  const entry = zip.file(path);
  if (!entry) return null;
  const content = await entry.async('string');
  return parseXml(content);
}

async function readRelsMap(
  zip: JSZip,
  ownerPath: string,
): Promise<Record<string, { target: string; type: string }>> {
  const relsNode = await readXmlFromZip(zip, getRelsPath(ownerPath));
  if (!relsNode) return {};
  const baseDir = getDirName(ownerPath);
  const map: Record<string, { target: string; type: string }> = {};
  for (const rel of findDescendants(relsNode, 'Relationship')) {
    const id = rel.attrs.Id;
    const rawTarget = rel.attrs.Target;
    if (!id || !rawTarget) continue;
    const isExternal = rel.attrs.TargetMode === 'External';
    map[id] = {
      target: isExternal ? rawTarget : normalizeZipPath(baseDir, rawTarget),
      type: rel.attrs.Type ?? '',
    };
  }
  return map;
}

function clampByte(v: number): number {
  return Math.max(0, Math.min(255, Math.round(v)));
}

function applyColorModifiers(hex: string, colorNode: XmlNode): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return hex;
  let r = parseInt(clean.slice(0, 2), 16);
  let g = parseInt(clean.slice(2, 4), 16);
  let b = parseInt(clean.slice(4, 6), 16);
  let alpha = 1;

  for (const mod of colorNode.children) {
    const val = parseInt(mod.attrs.val ?? '', 10);
    if (Number.isNaN(val)) continue;
    const factor = val / 100000;
    if (mod.localName === 'tint') {
      r = r + (255 - r) * (1 - factor);
      g = g + (255 - g) * (1 - factor);
      b = b + (255 - b) * (1 - factor);
    } else if (mod.localName === 'shade') {
      r *= factor;
      g *= factor;
      b *= factor;
    } else if (mod.localName === 'lumMod') {
      r *= factor;
      g *= factor;
      b *= factor;
    } else if (mod.localName === 'lumOff') {
      r += 255 * factor;
      g += 255 * factor;
      b += 255 * factor;
    } else if (mod.localName === 'alpha') {
      alpha = Math.max(0, Math.min(1, factor));
    }
  }

  const rr = clampByte(r);
  const gg = clampByte(g);
  const bb = clampByte(b);
  if (alpha < 0.99) {
    return `rgba(${rr}, ${gg}, ${bb}, ${alpha.toFixed(2)})`;
  }
  return `#${rr.toString(16).padStart(2, '0')}${gg
    .toString(16)
    .padStart(2, '0')}${bb.toString(16).padStart(2, '0')}`;
}

function resolveColorFromContainer(
  container: XmlNode | undefined,
  themeColors: Record<string, string>,
): string | null {
  if (!container) return null;
  const srgb = findChild(container, 'srgbClr');
  if (srgb?.attrs.val) {
    return applyColorModifiers(`#${srgb.attrs.val}`, srgb);
  }
  const scheme = findChild(container, 'schemeClr');
  if (scheme?.attrs.val) {
    const base = themeColors[scheme.attrs.val] ?? DEFAULT_THEME_COLORS[scheme.attrs.val];
    if (base) return applyColorModifiers(base, scheme);
  }
  const sys = findChild(container, 'sysClr');
  if (sys?.attrs.lastClr) {
    return applyColorModifiers(`#${sys.attrs.lastClr}`, sys);
  }
  return null;
}

function extractThemeColors(themeNode: XmlNode | null): Record<string, string> {
  const palette: Record<string, string> = { ...DEFAULT_THEME_COLORS };
  if (!themeNode) return palette;
  const clrScheme = findDescendant(themeNode, 'clrScheme');
  if (!clrScheme) return palette;

  for (const entry of clrScheme.children) {
    const srgb = findChild(entry, 'srgbClr');
    const sys = findChild(entry, 'sysClr');
    const hex = srgb?.attrs.val
      ? `#${srgb.attrs.val}`
      : sys?.attrs.lastClr
        ? `#${sys.attrs.lastClr}`
        : null;
    if (hex) {
      palette[entry.localName] = hex;
    }
  }

  // Alias common PowerPoint logical names
  palette.tx1 = palette.dk1;
  palette.tx2 = palette.dk2;
  palette.bg1 = palette.lt1;
  palette.bg2 = palette.lt2;
  return palette;
}

function extractTransform(node: XmlNode | undefined): BoxEmu | null {
  const xfrm = findChild(node, 'xfrm');
  if (!xfrm) return null;
  const off = findChild(xfrm, 'off');
  const ext = findChild(xfrm, 'ext');
  if (!off || !ext) return null;
  const x = parseInt(off.attrs.x ?? '0', 10);
  const y = parseInt(off.attrs.y ?? '0', 10);
  const w = parseInt(ext.attrs.cx ?? '0', 10);
  const h = parseInt(ext.attrs.cy ?? '0', 10);
  if (w <= 0 || h <= 0) return null;
  const rotRaw = parseInt(xfrm.attrs.rot ?? '0', 10);
  const rotation = Number.isNaN(rotRaw) ? 0 : rotRaw / 60000;
  return { x, y, w, h, rotation };
}

function guessMimeType(filePath: string): string {
  const lower = filePath.toLowerCase();
  if (lower.endsWith('.png')) return 'image/png';
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg';
  if (lower.endsWith('.webp')) return 'image/webp';
  if (lower.endsWith('.gif')) return 'image/gif';
  if (lower.endsWith('.svg')) return 'image/svg+xml';
  if (lower.endsWith('.bmp')) return 'image/bmp';
  return 'application/octet-stream';
}

async function extractMediaUrl(
  zip: JSZip,
  mediaPath: string,
  mediaCache: Map<string, string>,
  blobUrls: string[],
): Promise<string | null> {
  const cached = mediaCache.get(mediaPath);
  if (cached) return cached;

  const entry = zip.file(mediaPath);
  if (!entry) return null;

  const mime = guessMimeType(mediaPath);
  if (typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function' && typeof Blob !== 'undefined') {
    const bytes = await entry.async('uint8array');
    const safeBytes = new Uint8Array(bytes.byteLength);
    safeBytes.set(bytes);
    const blob = new Blob([safeBytes.buffer], { type: mime });
    const url = URL.createObjectURL(blob);
    blobUrls.push(url);
    mediaCache.set(mediaPath, url);
    return url;
  }

  const base64 = await entry.async('base64');
  const dataUrl = `data:${mime};base64,${base64}`;
  mediaCache.set(mediaPath, dataUrl);
  return dataUrl;
}

function isDarkHexColor(color: string | null): boolean {
  if (!color || !color.startsWith('#') || color.length !== 7) return false;
  const r = parseInt(color.slice(1, 3), 16);
  const g = parseInt(color.slice(3, 5), 16);
  const b = parseInt(color.slice(5, 7), 16);
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance < 115;
}

function extractGradientCss(
  gradFill: XmlNode | undefined,
  themeColors: Record<string, string>,
): string | null {
  if (!gradFill) return null;
  const gsLst = findChild(gradFill, 'gsLst');
  if (!gsLst) return null;
  const stops = findChildren(gsLst, 'gs')
    .map((gs) => {
      const posRaw = parseInt(gs.attrs.pos ?? '0', 10);
      const pos = Math.max(0, Math.min(100, Math.round(posRaw / 1000)));
      const color = resolveColorFromContainer(gs, themeColors);
      return color ? { pos, color } : null;
    })
    .filter((s): s is { pos: number; color: string } => Boolean(s))
    .sort((a, b) => a.pos - b.pos);

  if (stops.length < 2) return null;
  const lin = findChild(gradFill, 'lin');
  const angRaw = parseInt(lin?.attrs.ang ?? '5400000', 10); // default 90deg
  const cssDeg = Math.round(((angRaw / 60000) + 90) % 360);
  const stopStr = stops.map((s) => `${s.color} ${s.pos}%`).join(', ');
  return `linear-gradient(${cssDeg}deg, ${stopStr})`;
}

async function resolveBackground(
  rootNode: XmlNode | null,
  rels: Record<string, { target: string; type: string }>,
  zip: JSZip,
  themeColors: Record<string, string>,
  mediaCache: Map<string, string>,
  blobUrls: string[],
): Promise<PptxSlideBackground | null> {
  if (!rootNode) return null;
  const cSld = findDescendant(rootNode, 'cSld');
  const bg = findChild(cSld, 'bg');
  if (!bg) return null;

  const bgPr = findChild(bg, 'bgPr');
  if (bgPr) {
    const solidFill = findChild(bgPr, 'solidFill');
    const solid = resolveColorFromContainer(solidFill, themeColors);
    if (solid) return { color: solid };

    const gradFill = findChild(bgPr, 'gradFill');
    const gradientCss = extractGradientCss(gradFill, themeColors);
    if (gradientCss) {
      const firstStop = findDescendant(gradFill, 'gs');
      const fallbackColor =
        resolveColorFromContainer(firstStop, themeColors) ?? '#FFFFFF';
      return { color: fallbackColor, gradientCss };
    }

    const blipFill = findChild(bgPr, 'blipFill');
    const blip = findDescendant(blipFill, 'blip');
    const embedId = blip?.attrs['r:embed'] ?? blip?.attrs.embed;
    if (embedId && rels[embedId]) {
      const imageUrl = await extractMediaUrl(
        zip,
        rels[embedId].target,
        mediaCache,
        blobUrls,
      );
      if (imageUrl) {
        return { color: '#0F172A', imageUrl };
      }
    }
  }

  const bgRef = findChild(bg, 'bgRef');
  const refColor = resolveColorFromContainer(bgRef, themeColors);
  if (refColor) return { color: refColor };

  return null;
}

function parseParagraphs(
  txBody: XmlNode | undefined,
  themeColors: Record<string, string>,
  slideWidthPt: number,
  placeholderType: string,
  defaultTextColor: string,
): PptxParagraph[] {
  if (!txBody) return [];
  const pNodes = findChildren(txBody, 'p');
  const paragraphs: PptxParagraph[] = [];

  const isTitlePlaceholder =
    placeholderType === 'title' ||
    placeholderType === 'ctrTitle' ||
    placeholderType === 'subTitle';
  const fallbackPt =
    placeholderType === 'title' || placeholderType === 'ctrTitle'
      ? 34
      : placeholderType === 'subTitle'
        ? 20
        : 17;

  let numberedIndex = 1;

  for (const pNode of pNodes) {
    const pPr = findChild(pNode, 'pPr');
    const defRPr = findChild(pPr, 'defRPr');
    const level = parseInt(pPr?.attrs.lvl ?? '0', 10) || 0;

    const runs: PptxTextRun[] = [];
    let fullParagraphText = '';

    for (const child of pNode.children) {
      if (child.localName === 'r' || child.localName === 'fld') {
        const tNode = findChild(child, 't');
        const text = tNode?.text ?? '';
        if (!text) continue;
        fullParagraphText += text;

        const rPr = findChild(child, 'rPr') ?? defRPr;
        const szRaw = parseInt(rPr?.attrs.sz ?? defRPr?.attrs.sz ?? '', 10);
        const fontPt = !Number.isNaN(szRaw) && szRaw > 0 ? szRaw / 100 : fallbackPt;
        const clampedPt = Math.max(9, Math.min(72, fontPt));
        const fontSizeCqw = Number(
          ((clampedPt / Math.max(360, slideWidthPt)) * 100).toFixed(3),
        );

        const solidFill = findChild(rPr, 'solidFill') ?? findChild(defRPr, 'solidFill');
        const color = resolveColorFromContainer(solidFill, themeColors) ?? defaultTextColor;

        runs.push({
          text,
          bold: rPr?.attrs.b === '1' || rPr?.attrs.b === 'true' || isTitlePlaceholder,
          italic: rPr?.attrs.i === '1' || rPr?.attrs.i === 'true',
          underline: Boolean(rPr?.attrs.u && rPr.attrs.u !== 'none'),
          color,
          fontSizeCqw,
        });
      } else if (child.localName === 'br') {
        runs.push({
          text: '\n',
          bold: false,
          italic: false,
          underline: false,
          color: defaultTextColor,
          fontSizeCqw: Number(((fallbackPt / Math.max(360, slideWidthPt)) * 100).toFixed(3)),
        });
      }
    }

    if (runs.length === 0) continue;

    const rtlAttr = pPr?.attrs.rtl;
    const rtl =
      rtlAttr === '1' ||
      rtlAttr === 'true' ||
      (rtlAttr !== '0' && RTL_SCRIPT_RE.test(fullParagraphText));

    const algnAttr = pPr?.attrs.algn;
    let align: PptxParagraph['align'] = rtl ? 'right' : 'left';
    if (algnAttr === 'ctr') align = 'center';
    else if (algnAttr === 'r') align = 'right';
    else if (algnAttr === 'l') align = 'left';
    else if (algnAttr === 'just' || algnAttr === 'dist') align = 'justify';
    else if (placeholderType === 'ctrTitle' || placeholderType === 'subTitle') {
      align = 'center';
    }

    const hasBuNone = Boolean(findChild(pPr, 'buNone'));
    const buChar = findChild(pPr, 'buChar')?.attrs.char;
    const hasAutoNum = Boolean(findChild(pPr, 'buAutoNum'));
    let bullet: string | null = null;
    if (!hasBuNone) {
      if (buChar) {
        bullet = buChar;
      } else if (hasAutoNum) {
        bullet = `${numberedIndex++}.`;
      } else if (placeholderType === 'body' && level >= 0 && !isTitlePlaceholder) {
        bullet = '•';
      }
    }

    paragraphs.push({
      align,
      rtl,
      bullet,
      level,
      runs,
    });
  }

  return paragraphs;
}

function collectLayoutPlaceholders(
  layoutNode: XmlNode | null,
): Map<string, BoxEmu> {
  const map = new Map<string, BoxEmu>();
  if (!layoutNode) return map;
  for (const sp of findDescendants(layoutNode, 'sp')) {
    const nvSpPr = findChild(sp, 'nvSpPr');
    const ph = findDescendant(nvSpPr, 'ph');
    const spPr = findChild(sp, 'spPr');
    const box = extractTransform(spPr);
    if (!ph || !box) continue;
    const typeKey = ph.attrs.type ?? 'body';
    const idxKey = ph.attrs.idx ? `idx:${ph.attrs.idx}` : '';
    if (idxKey) map.set(idxKey, box);
    if (!map.has(typeKey)) map.set(typeKey, box);
  }
  return map;
}

function mapGeomType(prst: string | undefined): 'rect' | 'roundRect' | 'ellipse' | 'line' {
  if (!prst) return 'rect';
  if (prst === 'ellipse' || prst === 'oval') return 'ellipse';
  if (prst === 'line' || prst.startsWith('straightConnector')) return 'line';
  if (prst.includes('round') || prst.includes('Round')) return 'roundRect';
  return 'rect';
}

/**
 * Parses a `.pptx` binary ArrayBuffer/Uint8Array completely client-side (zero external services)
 * into structured, responsive slide data ready for rendering.
 */
export async function parsePptxBuffer(
  buffer: ArrayBuffer | Uint8Array,
): Promise<ParsedPptxDeck> {
  const zip = await JSZip.loadAsync(buffer);
  const blobUrls: string[] = [];
  const mediaCache = new Map<string, string>();

  const presentationNode = await readXmlFromZip(zip, 'ppt/presentation.xml');
  if (!presentationNode) {
    throw new Error('فایل پاورپوینت معتبر نیست (ساختار presentation.xml یافت نشد).');
  }

  const presentationRels = await readRelsMap(zip, 'ppt/presentation.xml');

  const sldSz = findDescendant(presentationNode, 'sldSz');
  const slideWidthEmu =
    parseInt(sldSz?.attrs.cx ?? '', 10) || DEFAULT_WIDTH_EMU;
  const slideHeightEmu =
    parseInt(sldSz?.attrs.cy ?? '', 10) || DEFAULT_HEIGHT_EMU;
  const slideWidthPt = slideWidthEmu / EMU_PER_POINT;
  const aspectRatio = slideWidthEmu / slideHeightEmu;

  // Resolve Theme Palette
  const themeEntry = Object.values(presentationRels).find((rel) =>
    rel.type.includes('/theme'),
  );
  const themeNode = themeEntry
    ? await readXmlFromZip(zip, themeEntry.target)
    : await readXmlFromZip(zip, 'ppt/theme/theme1.xml');
  const themeColors = extractThemeColors(themeNode);

  // Determine ordered slide paths from sldIdLst
  const sldIdNodes = findDescendants(presentationNode, 'sldId');
  const orderedSlidePaths: string[] = [];
  for (const sldId of sldIdNodes) {
    const relId = sldId.attrs['r:id'] ?? sldId.attrs.id;
    const rel = relId ? presentationRels[relId] : undefined;
    if (rel?.target) {
      orderedSlidePaths.push(rel.target);
    }
  }

  // Fallback if sldIdLst is missing or empty
  if (orderedSlidePaths.length === 0) {
    const fallbackPaths = Object.keys(zip.files)
      .filter((p) => /^ppt\/slides\/slide\d+\.xml$/i.test(p))
      .sort((a, b) => {
        const na = parseInt(a.match(/slide(\d+)/i)?.[1] ?? '0', 10);
        const nb = parseInt(b.match(/slide(\d+)/i)?.[1] ?? '0', 10);
        return na - nb;
      });
    orderedSlidePaths.push(...fallbackPaths);
  }

  const slides: PptxSlide[] = [];

  for (let i = 0; i < orderedSlidePaths.length; i++) {
    const slidePath = orderedSlidePaths[i];
    const slideNode = await readXmlFromZip(zip, slidePath);
    if (!slideNode) continue;

    const slideRels = await readRelsMap(zip, slidePath);

    // Optional SlideLayout & SlideMaster for inherited backgrounds & placeholder geometry
    const layoutRel = Object.values(slideRels).find((r) =>
      r.type.includes('/slideLayout'),
    );
    const layoutNode = layoutRel
      ? await readXmlFromZip(zip, layoutRel.target)
      : null;
    const layoutRels = layoutRel
      ? await readRelsMap(zip, layoutRel.target)
      : {};
    const masterRel = Object.values(layoutRels).find((r) =>
      r.type.includes('/slideMaster'),
    );
    const masterNode = masterRel
      ? await readXmlFromZip(zip, masterRel.target)
      : null;
    const masterRels = masterRel
      ? await readRelsMap(zip, masterRel.target)
      : {};

    const layoutPlaceholders = collectLayoutPlaceholders(layoutNode);

    const background =
      (await resolveBackground(
        slideNode,
        slideRels,
        zip,
        themeColors,
        mediaCache,
        blobUrls,
      )) ??
      (await resolveBackground(
        layoutNode,
        layoutRels,
        zip,
        themeColors,
        mediaCache,
        blobUrls,
      )) ??
      (await resolveBackground(
        masterNode,
        masterRels,
        zip,
        themeColors,
        mediaCache,
        blobUrls,
      )) ?? { color: '#FFFFFF' };

    const slideDefaultTextColor = isDarkHexColor(background.color)
      ? '#F8FAFC'
      : themeColors.dk1 ?? '#111827';

    const elements: PptxElement[] = [];
    const summaryPieces: string[] = [];

    const spTree = findDescendant(slideNode, 'spTree');

    const processContainer = async (
      container: XmlNode | undefined,
      transformFn: (box: BoxEmu) => BoxEmu,
    ) => {
      if (!container) return;

      for (let childIdx = 0; childIdx < container.children.length; childIdx++) {
        const node = container.children[childIdx];

        if (node.localName === 'grpSp') {
          const grpSpPr = findChild(node, 'grpSpPr');
          const grpXfrm = findChild(grpSpPr, 'xfrm');
          const grpBox = extractTransform(grpSpPr);
          const chOff = findChild(grpXfrm, 'chOff');
          const chExt = findChild(grpXfrm, 'chExt');
          if (grpBox && chOff && chExt) {
            const chX = parseInt(chOff.attrs.x ?? '0', 10);
            const chY = parseInt(chOff.attrs.y ?? '0', 10);
            const chW = parseInt(chExt.attrs.cx ?? '1', 10) || 1;
            const chH = parseInt(chExt.attrs.cy ?? '1', 10) || 1;
            const scaleX = grpBox.w / chW;
            const scaleY = grpBox.h / chH;

            await processContainer(node, (inner) =>
              transformFn({
                x: grpBox.x + (inner.x - chX) * scaleX,
                y: grpBox.y + (inner.y - chY) * scaleY,
                w: inner.w * scaleX,
                h: inner.h * scaleY,
                rotation: inner.rotation + grpBox.rotation,
              }),
            );
          } else {
            await processContainer(node, transformFn);
          }
          continue;
        }

        if (node.localName === 'pic') {
          const spPr = findChild(node, 'spPr');
          const rawBox = extractTransform(spPr);
          const blipFill = findChild(node, 'blipFill');
          const blip = findDescendant(blipFill, 'blip');
          const embedId = blip?.attrs['r:embed'] ?? blip?.attrs.embed;
          const rel = embedId ? slideRels[embedId] : undefined;
          if (!rawBox || !rel) continue;

          const src = await extractMediaUrl(zip, rel.target, mediaCache, blobUrls);
          if (!src) continue;

          const cNvPr = findDescendant(findChild(node, 'nvPicPr'), 'cNvPr');
          const box = transformFn(rawBox);
          elements.push({
            kind: 'image',
            id: `s${i}-img-${elements.length}`,
            x: (box.x / slideWidthEmu) * 100,
            y: (box.y / slideHeightEmu) * 100,
            w: (box.w / slideWidthEmu) * 100,
            h: (box.h / slideHeightEmu) * 100,
            rotation: box.rotation,
            src,
            alt: cNvPr?.attrs.descr || cNvPr?.attrs.name || `تصویر اسلاید ${i + 1}`,
          });
          continue;
        }

        if (node.localName === 'sp' || node.localName === 'cxnSp') {
          const nvSpPr = findChild(node, 'nvSpPr');
          const ph = findDescendant(nvSpPr, 'ph');
          const placeholderType = ph?.attrs.type ?? '';
          const placeholderIdx = ph?.attrs.idx ? `idx:${ph.attrs.idx}` : '';

          const spPr = findChild(node, 'spPr');
          let rawBox = extractTransform(spPr);
          if (!rawBox && placeholderIdx) {
            rawBox = layoutPlaceholders.get(placeholderIdx) ?? null;
          }
          if (!rawBox && placeholderType) {
            rawBox = layoutPlaceholders.get(placeholderType) ?? null;
          }
          if (!rawBox && ph) {
            rawBox = layoutPlaceholders.get('body') ?? null;
          }
          if (!rawBox) continue;

          const box = transformFn(rawBox);

          // Shape fill (solid, gradient, or embedded picture)
          const solidFill = findChild(spPr, 'solidFill');
          const gradFill = findChild(spPr, 'gradFill');
          const noFill = Boolean(findChild(spPr, 'noFill'));
          let fill: string | null = null;
          let imageUrl: string | null = null;

          if (!noFill) {
            fill =
              resolveColorFromContainer(solidFill, themeColors) ??
              extractGradientCss(gradFill, themeColors);

            const blipFill = findChild(spPr, 'blipFill');
            const blip = findDescendant(blipFill, 'blip');
            const embedId = blip?.attrs['r:embed'] ?? blip?.attrs.embed;
            if (embedId && slideRels[embedId]) {
              imageUrl = await extractMediaUrl(
                zip,
                slideRels[embedId].target,
                mediaCache,
                blobUrls,
              );
            }
          }

          // Shape stroke
          const ln = findChild(spPr, 'ln');
          const lnNoFill = Boolean(findChild(ln, 'noFill'));
          const stroke = lnNoFill
            ? null
            : resolveColorFromContainer(findChild(ln, 'solidFill'), themeColors);
          const strokeW = parseInt(ln?.attrs.w ?? '12700', 10);
          const strokeWidthPx = stroke
            ? Math.max(1, Math.min(6, Math.round(strokeW / EMU_PER_POINT)))
            : 0;

          const prstGeom = findChild(spPr, 'prstGeom');
          const geom =
            node.localName === 'cxnSp'
              ? 'line'
              : mapGeomType(prstGeom?.attrs.prst);

          const txBody = findChild(node, 'txBody');
          const bodyPr = findChild(txBody, 'bodyPr');
          const anchor = bodyPr?.attrs.anchor;
          const verticalAlign: 'top' | 'middle' | 'bottom' =
            anchor === 'ctr'
              ? 'middle'
              : anchor === 'b'
                ? 'bottom'
                : placeholderType === 'title' || placeholderType === 'ctrTitle'
                  ? 'middle'
                  : 'top';

          const shapeTextDefault =
            fill && !fill.startsWith('linear-gradient')
              ? isDarkHexColor(fill)
                ? '#F8FAFC'
                : '#111827'
              : slideDefaultTextColor;

          const paragraphs = parseParagraphs(
            txBody,
            themeColors,
            slideWidthPt,
            placeholderType,
            shapeTextDefault,
          );

          if (!fill && !stroke && !imageUrl && paragraphs.length === 0) {
            continue;
          }

          for (const p of paragraphs) {
            const line = p.runs.map((r) => r.text).join('').trim();
            if (line) summaryPieces.push(line);
          }

          elements.push({
            kind: 'shape',
            id: `s${i}-sp-${elements.length}`,
            x: (box.x / slideWidthEmu) * 100,
            y: (box.y / slideHeightEmu) * 100,
            w: (box.w / slideWidthEmu) * 100,
            h: (box.h / slideHeightEmu) * 100,
            rotation: box.rotation,
            geom,
            fill,
            stroke,
            strokeWidthPx,
            verticalAlign,
            paragraphs,
            imageUrl,
          });
          continue;
        }

        if (node.localName === 'graphicFrame') {
          const rawBox = extractTransform(node);
          const tbl = findDescendant(node, 'tbl');
          if (!rawBox || !tbl) continue;

          const box = transformFn(rawBox);
          const rows: PptxTableRow[] = [];
          for (const tr of findChildren(tbl, 'tr')) {
            const cells: PptxTableCell[] = [];
            for (const tc of findChildren(tr, 'tc')) {
              if (tc.attrs.hMerge === '1' || tc.attrs.vMerge === '1') continue;
              const tcPr = findChild(tc, 'tcPr');
              const cellFill = resolveColorFromContainer(
                findChild(tcPr, 'solidFill'),
                themeColors,
              );
              const cellTextColor = isDarkHexColor(cellFill)
                ? '#F8FAFC'
                : slideDefaultTextColor;
              const paragraphs = parseParagraphs(
                findChild(tc, 'txBody'),
                themeColors,
                slideWidthPt,
                '',
                cellTextColor,
              );
              for (const p of paragraphs) {
                const line = p.runs.map((r) => r.text).join('').trim();
                if (line) summaryPieces.push(line);
              }
              cells.push({
                fill: cellFill,
                paragraphs,
                colSpan: parseInt(tc.attrs.gridSpan ?? '1', 10) || 1,
                rowSpan: parseInt(tc.attrs.rowSpan ?? '1', 10) || 1,
              });
            }
            if (cells.length > 0) {
              rows.push({ cells });
            }
          }

          if (rows.length > 0) {
            elements.push({
              kind: 'table',
              id: `s${i}-tbl-${elements.length}`,
              x: (box.x / slideWidthEmu) * 100,
              y: (box.y / slideHeightEmu) * 100,
              w: (box.w / slideWidthEmu) * 100,
              h: (box.h / slideHeightEmu) * 100,
              rows,
            });
          }
        }
      }
    };

    await processContainer(spTree, (b) => b);

    slides.push({
      index: i,
      background,
      elements,
      plainTextSummary: summaryPieces.slice(0, 2).join(' — '),
    });
  }

  return {
    slideWidthEmu,
    slideHeightEmu,
    aspectRatio,
    slides,
    blobUrls,
  };
}
