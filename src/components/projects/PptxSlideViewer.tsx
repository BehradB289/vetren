import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Download,
  Grid2X2,
  Loader2,
  Maximize2,
  Minimize2,
  Presentation,
  RotateCcw,
  X,
} from 'lucide-react';
import type { ProjectThemeConfig } from '../../types/project';
import {
  parsePptxBuffer,
  type ParsedPptxDeck,
  type PptxElement,
  type PptxParagraph,
  type PptxSlide,
} from '../../utils/pptxParser';

interface PptxSlideViewerProps {
  pptxUrl?: string;
  localFile?: File | null;
  projectTitle: string;
  theme?: ProjectThemeConfig;
  onClearLocalFile?: () => void;
}

function toPersianDigits(num: number): string {
  return String(num).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
}

function SlideParagraphBlock({ paragraph }: { paragraph: PptxParagraph }) {
  const justifyMap: Record<PptxParagraph['align'], string> = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
    justify: 'text-justify',
  };

  const baseFontSizeCqw = paragraph.runs.reduce(
    (max, r) => Math.max(max, r.fontSizeCqw),
    1.6,
  );

  return (
    <p
      dir={paragraph.rtl ? 'rtl' : 'ltr'}
      className={`break-words ${justifyMap[paragraph.align]}`}
      style={{
        fontSize: `${baseFontSizeCqw}cqw`,
        lineHeight: 1.28,
        paddingInlineStart:
          paragraph.level > 0 ? `${paragraph.level * 1.4}cqw` : undefined,
      }}
    >
      {paragraph.bullet && (
        <span
          aria-hidden="true"
          className="inline-block me-[0.45em] opacity-85"
          style={{
            color: paragraph.runs[0]?.color ?? undefined,
          }}
        >
          {paragraph.bullet}
        </span>
      )}
      {paragraph.runs.map((run, idx) => {
        if (run.text === '\n') {
          return <br key={idx} />;
        }
        return (
          <span
            key={idx}
            style={{
              fontSize: `${run.fontSizeCqw}cqw`,
              fontWeight: run.bold ? 700 : 400,
              fontStyle: run.italic ? 'italic' : 'normal',
              textDecoration: run.underline ? 'underline' : 'none',
              color: run.color ?? undefined,
            }}
          >
            {run.text}
          </span>
        );
      })}
    </p>
  );
}

function SlideElementNode({ element }: { element: PptxElement }) {
  const baseStyle: React.CSSProperties = {
    position: 'absolute',
    left: `${element.x}%`,
    top: `${element.y}%`,
    width: `${element.w}%`,
    height: `${element.h}%`,
  };

  if (element.kind === 'image') {
    return (
      <div
        style={{
          ...baseStyle,
          transform: element.rotation ? `rotate(${element.rotation}deg)` : undefined,
        }}
        className="overflow-hidden"
      >
        <img
          src={element.src}
          alt={element.alt}
          draggable={false}
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  if (element.kind === 'table') {
    return (
      <div style={baseStyle} className="overflow-hidden">
        <table className="h-full w-full border-collapse table-fixed">
          <tbody>
            {element.rows.map((row, rIdx) => (
              <tr key={rIdx}>
                {row.cells.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    colSpan={cell.colSpan}
                    rowSpan={cell.rowSpan}
                    className="border border-slate-400/45 align-middle"
                    style={{
                      backgroundColor: cell.fill ?? 'rgba(255,255,255,0.06)',
                      padding: '0.5cqw 0.7cqw',
                    }}
                  >
                    <div className="space-y-[0.25cqw]">
                      {cell.paragraphs.map((p, pIdx) => (
                        <SlideParagraphBlock key={pIdx} paragraph={p} />
                      ))}
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  // Shape / TextBox
  const isGradient = Boolean(element.fill?.startsWith('linear-gradient'));
  const borderRadius =
    element.geom === 'ellipse'
      ? '9999px'
      : element.geom === 'roundRect'
        ? '1.2cqw'
        : '0px';

  const alignItemsClass =
    element.verticalAlign === 'middle'
      ? 'justify-center'
      : element.verticalAlign === 'bottom'
        ? 'justify-end'
        : 'justify-start';

  if (element.geom === 'line') {
    return (
      <div
        style={{
          ...baseStyle,
          height: `${Math.max(0.25, element.h)}%`,
          transform: element.rotation ? `rotate(${element.rotation}deg)` : undefined,
        }}
        className="flex items-center"
      >
        <div
          className="w-full"
          style={{
            height: `${Math.max(1, element.strokeWidthPx)}px`,
            backgroundColor: element.stroke ?? '#94A3B8',
          }}
        />
      </div>
    );
  }

  return (
    <div
      style={{
        ...baseStyle,
        transform: element.rotation ? `rotate(${element.rotation}deg)` : undefined,
        backgroundColor: !isGradient && element.fill ? element.fill : undefined,
        backgroundImage: element.imageUrl
          ? `url(${element.imageUrl})`
          : isGradient && element.fill
            ? element.fill
            : undefined,
        backgroundSize: element.imageUrl ? 'cover' : undefined,
        backgroundPosition: element.imageUrl ? 'center' : undefined,
        border:
          element.stroke && element.strokeWidthPx > 0
            ? `${element.strokeWidthPx}px solid ${element.stroke}`
            : undefined,
        borderRadius,
        padding: element.paragraphs.length > 0 ? '0.6cqw 0.95cqw' : undefined,
      }}
      className={`flex flex-col overflow-hidden ${alignItemsClass}`}
    >
      {element.paragraphs.length > 0 && (
        <div className="w-full space-y-[0.45cqw]">
          {element.paragraphs.map((p, idx) => (
            <SlideParagraphBlock key={idx} paragraph={p} />
          ))}
        </div>
      )}
    </div>
  );
}

function SlideCanvas({
  slide,
  aspectRatio,
}: {
  slide: PptxSlide;
  aspectRatio: number;
}) {
  return (
    <div
      className="relative w-full overflow-hidden select-none"
      style={{
        aspectRatio: String(aspectRatio),
        containerType: 'inline-size',
        backgroundColor: slide.background.color,
        backgroundImage: slide.background.imageUrl
          ? `url(${slide.background.imageUrl})`
          : slide.background.gradientCss ?? undefined,
        backgroundSize: slide.background.imageUrl ? 'cover' : undefined,
        backgroundPosition: slide.background.imageUrl ? 'center' : undefined,
      }}
    >
      {slide.elements.map((element) => (
        <SlideElementNode key={element.id} element={element} />
      ))}
    </div>
  );
}

/**
 * Responsive, client-side interactive PowerPoint (.pptx) Slide Player.
 * Unpacks and renders OpenXML slides directly inside the website with proportional
 * `@container` (`cqw`) scaling, RTL Persian text support, thumbnails, touch swipe,
 * keyboard shortcuts, and full-viewport theater presentation mode.
 */
export function PptxSlideViewer({
  pptxUrl,
  localFile,
  projectTitle,
  theme,
  onClearLocalFile,
}: PptxSlideViewerProps) {
  const [deck, setDeck] = useState<ParsedPptxDeck | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [showThumbnails, setShowThumbnails] = useState(false);
  const [isTheaterOpen, setIsTheaterOpen] = useState(false);

  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    let allocatedBlobUrls: string[] = [];

    async function loadDeck() {
      setLoading(true);
      setError(null);
      setCurrentIndex(0);

      try {
        let buffer: ArrayBuffer;
        if (localFile) {
          buffer = await localFile.arrayBuffer();
        } else if (pptxUrl) {
          const response = await fetch(pptxUrl);
          if (!response.ok) {
            throw new Error('بارگذاری فایل پاورپوینت با خطا مواجه شد.');
          }
          buffer = await response.arrayBuffer();
        } else {
          throw new Error('مسیر فایل پاورپوینت مشخص نیست.');
        }

        const parsed = await parsePptxBuffer(buffer);
        allocatedBlobUrls = parsed.blobUrls;

        if (cancelled) {
          parsed.blobUrls.forEach((u) => URL.revokeObjectURL(u));
          return;
        }

        if (parsed.slides.length === 0) {
          throw new Error('اسلایدی در این فایل پاورپوینت یافت نشد.');
        }

        setDeck(parsed);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'خطا در خواندن فایل پاورپوینت.',
          );
          setDeck(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadDeck();

    return () => {
      cancelled = true;
      allocatedBlobUrls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, [pptxUrl, localFile]);

  const totalSlides = deck?.slides.length ?? 0;

  const goToSlide = useCallback(
    (nextIndex: number) => {
      if (totalSlides === 0) return;
      const clamped = Math.max(0, Math.min(totalSlides - 1, nextIndex));
      if (clamped === currentIndex) return;
      setDirection(clamped > currentIndex ? 1 : -1);
      setCurrentIndex(clamped);
    },
    [currentIndex, totalSlides],
  );

  const handleNext = useCallback(() => {
    goToSlide(currentIndex + 1);
  }, [currentIndex, goToSlide]);

  const handlePrev = useCallback(() => {
    goToSlide(currentIndex - 1);
  }, [currentIndex, goToSlide]);

  // Keyboard navigation when viewing slides (especially smooth in theater mode)
  useEffect(() => {
    if (!deck) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isTheaterOpen) {
        event.stopPropagation();
        setIsTheaterOpen(false);
        return;
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handleNext();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [deck, handleNext, handlePrev, isTheaterOpen]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 42) return;
    // In RTL reading flow: swipe right-to-left (delta < 0) or left-to-right (delta > 0)
    if (delta > 0) {
      handleNext();
    } else {
      handlePrev();
    }
  };

  const rimGradient =
    theme?.rimGradient ??
    'linear-gradient(90deg, transparent 4%, #60A5FA 24%, #38BDF8 52%, #34D399 78%, transparent 96%)';
  const badgeClass =
    theme?.badgeClass ??
    'border-blue-400/35 bg-blue-500/14 text-blue-100';
  const videoEmptyClass =
    theme?.videoEmptyClass ??
    'border-blue-400/24 bg-gradient-to-b from-[#0A1424] to-[#050A14]';
  const videoIconBoxClass =
    theme?.videoIconBoxClass ??
    'border-blue-400/35 bg-blue-500/14 text-blue-200';
  const primaryHex = theme?.primaryHex ?? '#60A5FA';

  if (loading) {
    return (
      <div
        data-testid="pptx-viewer-loading"
        className={`relative flex aspect-video w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-xl border p-6 text-center ${videoEmptyClass}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
          style={{ background: rimGradient }}
        />
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${videoIconBoxClass}`}
        >
          <Loader2 size={22} className="animate-spin" aria-hidden="true" />
        </div>
        <p className="text-xs sm:text-sm font-semibold text-white">
          در حال آماده‌سازی اسلایدهای پاورپوینت...
        </p>
      </div>
    );
  }

  if (error || !deck) {
    return (
      <div
        data-testid="pptx-viewer-error"
        className={`relative flex aspect-video w-full flex-col items-center justify-center gap-3.5 overflow-hidden rounded-xl border p-5 sm:p-6 text-center ${videoEmptyClass}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
          style={{ background: rimGradient }}
        />
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${videoIconBoxClass}`}
        >
          <AlertCircle size={22} aria-hidden="true" />
        </div>
        <div className="max-w-md space-y-1">
          <p className="text-xs sm:text-sm font-bold text-white">
            نمایشگر داخلی نتوانست این فایل را باز کند
          </p>
          <p className="text-[11.5px] sm:text-xs leading-relaxed text-slate-400">
            {error ?? 'می‌توانید فایل اصلی پاورپوینت را مستقیماً دانلود کنید.'}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {pptxUrl && (
            <a
              href={pptxUrl}
              download
              className={`inline-flex min-h-[38px] items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${badgeClass}`}
            >
              <Download size={14} aria-hidden="true" />
              <span>دانلود فایل پاورپوینت (PPTX)</span>
            </a>
          )}
          {onClearLocalFile && (
            <button
              type="button"
              onClick={onClearLocalFile}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-white/[0.1]"
            >
              <RotateCcw size={13} aria-hidden="true" />
              <span>بازگشت</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  const currentSlide = deck.slides[currentIndex];
  const progressPercent = ((currentIndex + 1) / totalSlides) * 100;

  const renderPlayerBody = (inTheater: boolean) => (
    <div
      data-testid={inTheater ? 'pptx-theater-viewer' : 'pptx-slide-viewer'}
      className={`flex flex-col overflow-hidden rounded-xl border border-white/[0.1] bg-[#060912] ${
        inTheater ? 'h-full w-full max-w-6xl max-h-[94dvh] shadow-2xl' : 'w-full'
      }`}
    >
      {/* Top Signature Rim */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full shrink-0"
        style={{ background: rimGradient }}
      />

      {/* Theater Header (only in full-viewport theater mode) */}
      {inTheater && (
        <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] bg-black/50 px-4 py-2.5 sm:px-5">
          <div className="flex min-w-0 items-center gap-2">
            <Presentation size={16} style={{ color: primaryHex }} aria-hidden="true" />
            <span className="truncate text-xs sm:text-sm font-bold text-white">
              {projectTitle}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setIsTheaterOpen(false)}
            aria-label="خروج از حالت تمام‌صفحه اسلایدها"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.05] text-slate-200 hover:bg-white/[0.12]"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* Responsive Slide Stage */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className={`group/stage relative flex w-full items-center justify-center overflow-hidden bg-[#04070E] ${
          inTheater ? 'flex-1 p-2 sm:p-5' : 'p-1.5 sm:p-3'
        }`}
      >
        <div
          className={`relative w-full overflow-hidden rounded-lg shadow-[0_14px_44px_rgba(0,0,0,0.65)] ring-1 ring-white/[0.1] ${
            inTheater ? 'max-h-full max-w-[1120px]' : ''
          }`}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`slide-${currentSlide.index}`}
              initial={{ opacity: 0, x: direction > 0 ? -18 : 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? 18 : -18 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <SlideCanvas slide={currentSlide} aspectRatio={deck.aspectRatio} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Desktop On-Stage Quick Prev/Next Buttons */}
        {totalSlides > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              disabled={currentIndex === 0}
              aria-label="اسلاید قبلی"
              className="hidden sm:flex absolute right-3.5 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/65 text-white backdrop-blur-md opacity-0 transition-all duration-200 group-hover/stage:opacity-100 hover:bg-black/85 disabled:opacity-0 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
            >
              <ChevronRight size={20} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={currentIndex === totalSlides - 1}
              aria-label="اسلاید بعدی"
              className="hidden sm:flex absolute left-3.5 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/65 text-white backdrop-blur-md opacity-0 transition-all duration-200 group-hover/stage:opacity-100 hover:bg-black/85 disabled:opacity-0 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
            >
              <ChevronLeft size={20} />
            </button>
          </>
        )}
      </div>

      {/* Slim Slide Progress Bar */}
      <div className="h-[3px] w-full bg-white/[0.06]">
        <div
          className="h-full transition-all duration-300"
          style={{
            width: `${progressPercent}%`,
            background: rimGradient,
          }}
        />
      </div>

      {/* Responsive Bottom Control Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 border-t border-white/[0.08] bg-[#070B14]/95 px-2 py-2 sm:px-4 sm:py-2.5">
        {/* Slide Navigation & Counter */}
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={handlePrev}
            disabled={currentIndex === 0}
            aria-label="اسلاید قبلی"
            className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-white/[0.04] text-slate-200 transition-colors hover:bg-white/[0.1] hover:text-white disabled:opacity-35 disabled:pointer-events-none"
          >
            <ChevronRight size={16} />
          </button>

          <span
            data-testid="pptx-slide-counter"
            className="min-w-[66px] sm:min-w-[96px] text-center text-[11px] sm:text-xs font-semibold text-slate-200 tabular-nums whitespace-nowrap"
          >
            اسلاید {toPersianDigits(currentIndex + 1)} از {toPersianDigits(totalSlides)}
          </span>

          <button
            type="button"
            onClick={handleNext}
            disabled={currentIndex === totalSlides - 1}
            aria-label="اسلاید بعدی"
            className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-white/[0.04] text-slate-200 transition-colors hover:bg-white/[0.1] hover:text-white disabled:opacity-35 disabled:pointer-events-none"
          >
            <ChevronLeft size={16} />
          </button>
        </div>

        {/* Utility Controls: Thumbnails, Theater Fullscreen, Download */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {totalSlides > 1 && (
            <button
              type="button"
              onClick={() => setShowThumbnails((prev) => !prev)}
              aria-pressed={showThumbnails}
              aria-label="نمایش یا مخفی کردن فهرست اسلایدها"
              className={`inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-lg border px-2 sm:px-3 text-[11px] sm:text-xs font-medium transition-colors ${
                showThumbnails
                  ? badgeClass
                  : 'border-white/[0.12] bg-white/[0.04] text-slate-300 hover:bg-white/[0.1] hover:text-white'
              }`}
            >
              <Grid2X2 size={14} aria-hidden="true" />
              <span className="hidden sm:inline">اسلایدها</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsTheaterOpen((prev) => !prev)}
            aria-label={inTheater ? 'خروج از تمام‌صفحه' : 'نمایش تمام‌صفحه اسلایدها'}
            className="inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-lg border border-white/[0.12] bg-white/[0.04] px-2 sm:px-3 text-[11px] sm:text-xs font-medium text-slate-300 transition-colors hover:bg-white/[0.1] hover:text-white"
          >
            {inTheater ? (
              <Minimize2 size={14} aria-hidden="true" />
            ) : (
              <Maximize2 size={14} aria-hidden="true" />
            )}
            <span className="hidden sm:inline">
              {inTheater ? 'بستن تمام‌صفحه' : 'تمام‌صفحه'}
            </span>
          </button>

          {pptxUrl && !localFile && (
            <a
              href={pptxUrl}
              download
              className={`inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-lg border px-2.5 sm:px-3 text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-colors ${badgeClass}`}
            >
              <Download size={13} aria-hidden="true" />
              <span className="sm:hidden">دانلود</span>
              <span className="hidden sm:inline">دانلود PPTX</span>
            </a>
          )}

          {localFile && onClearLocalFile && (
            <button
              type="button"
              onClick={onClearLocalFile}
              className="inline-flex h-8 sm:h-9 items-center gap-1 rounded-lg border border-white/[0.12] bg-white/[0.04] px-2.5 text-[11px] font-medium text-slate-300 hover:bg-white/[0.1] hover:text-white"
            >
              <X size={13} aria-hidden="true" />
              <span>بستن پیش‌نمایش</span>
            </button>
          )}
        </div>
      </div>

      {/* Collapsible Live Slide Thumbnails Strip */}
      <AnimatePresence initial={false}>
        {showThumbnails && totalSlides > 1 && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-white/[0.08] bg-[#04070D]"
          >
            <div className="no-scrollbar flex items-center gap-2.5 overflow-x-auto p-2.5 sm:p-3">
              {deck.slides.map((slide, idx) => {
                const isSelected = idx === currentIndex;
                return (
                  <button
                    key={slide.index}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    aria-label={`رفتن به اسلاید ${idx + 1}`}
                    className={`group relative w-28 sm:w-32 shrink-0 overflow-hidden rounded-lg border transition-all ${
                      isSelected
                        ? 'border-white/70 ring-2 ring-white/25 scale-[1.02]'
                        : 'border-white/15 opacity-70 hover:opacity-100 hover:border-white/35'
                    }`}
                  >
                    <SlideCanvas slide={slide} aspectRatio={deck.aspectRatio} />
                    <span className="absolute bottom-1 left-1 rounded bg-black/75 px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">
                      {toPersianDigits(idx + 1)}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <>
      {renderPlayerBody(false)}

      {/* Full-Viewport Theater Overlay (Works reliably inside iframes and mobile browsers) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {isTheaterOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setIsTheaterOpen(false)}
                dir="rtl"
                className="fixed inset-0 z-[130] flex items-center justify-center bg-[#02040A]/92 p-2.5 sm:p-6 backdrop-blur-lg"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="flex h-full w-full items-center justify-center"
                >
                  {renderPlayerBody(true)}
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
