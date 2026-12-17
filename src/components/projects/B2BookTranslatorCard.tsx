import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface B2BookTranslatorCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * B2 Book Translator Flagship Featured Bento Card.
 * Self-themed Nocturnal Editorial Ink + Warm Champagne-Gold (#F5C26B) & Sakura Manga-Lens Rose (#FB7185),
 * 100% isolated from the main site's Light/Dark & seasonal orange switcher.
 */
export function B2BookTranslatorCard({
  project,
  onOpen,
}: B2BookTranslatorCardProps) {
  const [pointerHovered, setPointerHovered] = useState(false);
  const { isTouchHolding, consumeLongPress, touchHandlers } =
    useTouchHoldPreview();
  const isHovered = pointerHovered || isTouchHolding;

  const handleClick = () => {
    if (consumeLongPress()) return;
    onOpen(project);
  };

  return (
    <motion.button
      type="button"
      data-testid="b2-translator-bento-card"
      data-project-theme={project.theme?.id ?? 'b2-literary-gold'}
      data-cursor-accent={project.theme?.primaryHex ?? '#F5C26B'}
      data-cursor-surface="dark"
      onClick={handleClick}
      onMouseEnter={() => setPointerHovered(true)}
      onMouseLeave={() => setPointerHovered(false)}
      onFocus={() => setPointerHovered(true)}
      onBlur={() => setPointerHovered(false)}
      {...touchHandlers}
      aria-label={`مشاهده جزئیات پروژه ${project.title}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      whileTap={{ scale: 0.992 }}
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-amber-300/22 bg-gradient-to-b from-[#170D14] via-[#10090E] to-[#080508] p-5 sm:p-7 text-start shadow-[0_18px_48px_rgba(14,5,10,0.34)] transition-all duration-300 hover:border-[#F5C26B]/55 hover:shadow-[0_20px_54px_rgba(14,5,10,0.5),0_0_40px_rgba(245,194,107,0.18),0_0_24px_rgba(251,113,133,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C26B]/75 cursor-pointer"
    >
      {/* Subtle Manuscript Dot-Grid Surface Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45 transition-opacity duration-300 group-hover:opacity-80"
        style={{
          backgroundImage:
            'radial-gradient(rgba(245, 194, 107, 0.16) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
          maskImage:
            'radial-gradient(ellipse 85% 80% at 50% 45%, black 30%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 80% at 50% 45%, black 30%, transparent 100%)',
        }}
      />

      {/* Top-Edge Champagne Gold & Sakura Rose Rim */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
          isHovered ? 'animate-mitrax-aurora opacity-100' : 'opacity-84'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 2%, #FB7185 24%, #F5C26B 52%, #FDE68A 78%, transparent 98%)',
        }}
      />

      {/* Warm Reading-Lamp Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-56 w-[90%] -translate-x-1/2 transition-opacity duration-400"
        style={{
          opacity: isHovered ? 0.95 : 0.62,
          background:
            'radial-gradient(ellipse at 50% 26%, rgba(245, 194, 107, 0.2) 0%, rgba(251, 113, 133, 0.1) 46%, transparent 74%)',
        }}
      />

      {/* Symmetrical Literary-AI HUD Micro-Tags (Zero Overlap on Mobile & Desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.92 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] left-5 sm:left-6 rounded border border-[#F5C26B]/45 bg-[#F5C26B]/12 px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-amber-200"
        >
          EN ⇄ FA
        </motion.span>

        <motion.span
          initial={false}
          animate={{
            opacity: isHovered ? 0.92 : 0,
            y: isHovered ? 0 : 6,
          }}
          transition={{ duration: 0.28, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="absolute top-[22%] right-5 sm:right-6 rounded border border-rose-400/45 bg-rose-500/14 px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-rose-200"
        >
          OCR · PWA
        </motion.span>
      </div>

      {/* Top Row: Category Pill + Feature Badge + Expand Arrow */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-[#F5C26B]/38 bg-[#F5C26B]/14 px-3 py-1 text-xs font-semibold text-amber-100 shadow-[0_0_18px_rgba(245,194,107,0.18)] whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-rose-400/35 bg-rose-500/14 px-2.5 py-1 text-[11px] font-medium text-rose-200 whitespace-nowrap">
              {project.badgeLabel}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-[#F5C26B]/55 group-hover:bg-[#F5C26B]/14 group-hover:text-amber-200 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Bilingual Open Book + MangaLens OCR Scanning Reticle + Status Pill */}
      <div className="relative z-10 my-2.5 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 260 120"
          className="h-[106px] sm:h-[114px] w-full max-w-[260px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="b2-lamp-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F5C26B" stopOpacity="0.48" />
              <stop offset="52%" stopColor="#FB7185" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#170D14" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="b2-page-rim" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FB7185" stopOpacity="0.82" />
              <stop offset="50%" stopColor="#F5C26B" stopOpacity="0.98" />
              <stop offset="100%" stopColor="#FDE68A" stopOpacity="0.88" />
            </linearGradient>
          </defs>

          {/* Warm Nocturnal Reading Glow */}
          <circle
            cx="130"
            cy="60"
            r={isHovered ? '52' : '38'}
            fill="url(#b2-lamp-glow)"
            style={{
              opacity: isHovered ? 0.96 : 0.65,
              transition: 'opacity 400ms ease',
            }}
          />

          {/* Subtle RainCanvas Ambient Streaks (Nod to RainCanvas & AudioAmbiencePanel) */}
          <g
            stroke="rgba(253, 230, 138, 0.28)"
            strokeWidth="1"
            strokeLinecap="round"
            style={{
              opacity: isHovered ? 0.85 : 0.25,
              transition: 'opacity 360ms ease',
            }}
          >
            <line x1="48" y1="22" x2="43" y2="34" />
            <line x1="216" y1="26" x2="211" y2="38" />
            <line x1="205" y1="74" x2="200" y2="85" />
            <line x1="56" y1="78" x2="51" y2="88" />
          </g>

          {/* Open Bilingual Book Silhouette */}
          <g
            style={{
              transformOrigin: '130px 64px',
              transform: isHovered
                ? 'translate3d(0, -3px, 0) scale(1.04)'
                : 'translate3d(0, 0, 0) scale(1)',
              transition: 'transform 460ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Left Page (Source Language / Manga Panel) */}
            <path
              d="M64 31 C86 27, 111 31, 130 40 L130 96 C111 87, 86 84, 64 88 Z"
              fill="rgba(251, 113, 133, 0.08)"
              stroke="url(#b2-page-rim)"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {/* Right Page (Translated Persian Manuscript) */}
            <path
              d="M196 31 C174 27, 149 31, 130 40 L130 96 C149 87, 174 84, 196 88 Z"
              fill="rgba(245, 194, 107, 0.1)"
              stroke="url(#b2-page-rim)"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {/* Spine Luminous Seam */}
            <line
              x1="130"
              y1="40"
              x2="130"
              y2="96"
              stroke="#FDE68A"
              strokeWidth="1.6"
              strokeLinecap="round"
            />

            {/* Left Page Source Lines (LTR) */}
            <g stroke="rgba(253, 164, 175, 0.72)" strokeWidth="1.8" strokeLinecap="round">
              <line x1="76" y1="45" x2="115" y2="49" />
              <line x1="76" y1="55" x2="110" y2="58" />
              <line x1="76" y1="65" x2="118" y2="69" />
              <line x1="76" y1="75" x2="102" y2="77" />
            </g>

            {/* Right Page Translated Lines (RTL Champagne Gold) */}
            <g stroke="#F5C26B" strokeWidth="1.9" strokeLinecap="round">
              <line x1="184" y1="45" x2="145" y2="49" />
              <line x1="184" y1="55" x2="150" y2="58" />
              <line x1="184" y1="65" x2="142" y2="69" />
              <line x1="184" y1="75" x2="158" y2="77" />
            </g>

            {/* Neural Translation Bridge Arc (Left Source -> Right Translation) */}
            <path
              d="M98 44 Q130 16 162 44"
              fill="none"
              stroke="#FDE68A"
              strokeWidth="1.35"
              strokeDasharray="3.5 3"
              opacity={isHovered ? 0.95 : 0.45}
            />
            <circle
              cx="130"
              cy="30"
              r={isHovered ? '4' : '2.8'}
              fill="#F5C26B"
              stroke="#FFFBEB"
              strokeWidth="1"
            />

            {/* Floating MangaLens OCR Scan Brackets (Glides on Hover) */}
            <g
              style={{
                transformOrigin: '96px 60px',
                transform: isHovered
                  ? 'translate3d(68px, -2px, 0)'
                  : 'translate3d(0px, 0px, 0)',
                transition: 'transform 560ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <rect
                x="71"
                y="38"
                width="50"
                height="44"
                rx="6"
                fill="rgba(251, 113, 133, 0.08)"
                stroke="#FB7185"
                strokeWidth="1.25"
                strokeDasharray="8 4"
                opacity={isHovered ? 0.95 : 0.55}
              />
              <line
                x1="75"
                y1="60"
                x2="117"
                y2="60"
                stroke="#FDE68A"
                strokeWidth="1.2"
                opacity={isHovered ? 0.95 : 0.4}
              />
            </g>
          </g>
        </svg>

        {/* B2 MasterBrain Telemetry Pill */}
        <div
          dir="ltr"
          className={`flex items-center gap-2 rounded-full border px-3 py-1 transition-all duration-300 ${
            isHovered
              ? 'border-[#F5C26B]/55 bg-[#160C13]/95 shadow-[0_8px_24px_rgba(0,0,0,0.72),0_0_20px_rgba(245,194,107,0.24)]'
              : 'border-white/[0.11] bg-[#10090E]/90 shadow-[0_6px_18px_rgba(0,0,0,0.6)]'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full transition-colors duration-200 ${
              isHovered
                ? 'bg-[#F5C26B] shadow-[0_0_8px_#F5C26B]'
                : 'bg-rose-400/80'
            }`}
          />
          <span className="font-mono text-[10.5px] font-bold tracking-wide text-white whitespace-nowrap">
            {isHovered ? 'B2 • MANGA LENS' : 'B2 Book Translator'}
          </span>
          <span className="rounded bg-[#F5C26B]/18 px-1.5 py-0.5 font-mono text-[9.5px] font-semibold text-amber-200 whitespace-nowrap">
            PWA
          </span>
        </div>
      </div>

      {/* Bottom Title & Single-Line Fluid Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="whitespace-nowrap text-[clamp(13.5px,4vw,22px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-amber-200">
          {project.title}
        </h2>
        <p className="whitespace-nowrap text-[clamp(9.8px,2.8vw,13.5px)] leading-relaxed text-slate-400">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
