import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';

interface MorabbiKoochoolooCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Isolated Deep Obsidian & Olive/Moss Green Bento Card for «مربی کوچولو»
 * by Shahrad Besharati (4th Grade Elementary).
 * 100% immune to the main site's Light/Dark theme switcher.
 */
export function MorabbiKoochoolooCard({
  project,
  onOpen,
}: MorabbiKoochoolooCardProps) {
  return (
    <button
      type="button"
      data-testid="morabbi-koochooloo-bento-card"
      onClick={() => onOpen(project)}
      aria-label={`مشاهده جزئیات پروژه ${project.title}`}
      className="group relative flex h-full min-h-[340px] sm:min-h-[360px] lg:min-h-0 w-full flex-col justify-between overflow-hidden rounded-3xl border border-[#7C9A6D]/25 bg-[#0A0C0A] p-5 sm:p-6 text-right text-white transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#9AB988]/50 hover:shadow-[0_24px_56px_rgba(0,0,0,0.68),0_0_40px_rgba(124,154,109,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#86A873]/80 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
    >
      {/* Top Signature Matte-Olive & Sage Rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-90 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'linear-gradient(90deg, transparent 4%, #4D6B44 22%, #86A873 50%, #C6D69F 74%, #D99B52 90%, transparent 96%)',
        }}
      />

      {/* Ambient Olive-Moss & Warm Sunlight Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-16 h-64 w-64 opacity-85 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(circle, rgba(124,154,109,0.24) 0%, rgba(77,107,68,0.09) 46%, transparent 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 h-60 w-60 opacity-75"
        style={{
          background:
            'radial-gradient(circle, rgba(217,155,82,0.14) 0%, rgba(92,122,82,0.06) 50%, transparent 74%)',
        }}
      />

      {/* Subtle Architectural Dot Matrix */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(rgba(167,192,142,0.45) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Subtle Technical Corner Telemetry */}
      <div
        aria-hidden="true"
        dir="ltr"
        className="pointer-events-none hidden sm:flex absolute top-[4.15rem] inset-x-6 items-center justify-between font-mono text-[9.5px] tracking-widest uppercase"
      >
        <span className="rounded-md border border-[#86A873]/25 bg-[#4D6B44]/15 px-1.5 py-0.5 text-[#B9CC96]/90">
          POMODORO · 20:00
        </span>
        <span className="rounded-md border border-[#D99B52]/25 bg-[#D99B52]/10 px-1.5 py-0.5 text-[#E8BC84]/90">
          PYTHON · WEBCAM
        </span>
      </div>

      {/* Top Row: Category + Badge + Open Icon */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center rounded-full border border-[#86A873]/38 bg-[#4D6B44]/22 px-3 py-1 text-[11px] font-bold text-[#D7E6C4] shadow-[0_0_12px_rgba(124,154,109,0.16)]">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-[#D99B52]/32 bg-[#D99B52]/12 px-2.5 py-1 text-[10.5px] font-semibold text-[#E8C594]">
              {project.badgeLabel}
            </span>
          )}
        </div>

        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#86A873]/24 bg-[#121712]/90 text-[#B9CC96] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-[-2px] group-hover:border-[#9AB988]/55 group-hover:bg-[#4D6B44]/30 group-hover:text-white">
          <ArrowUpLeft size={16} aria-hidden="true" />
        </span>
      </div>

      {/* Centerpiece: Minimalist Desktop Dashboard Crest (Timer + Virtual Plant + Sleep/Webcam) */}
      <div className="relative z-10 my-4 flex flex-col items-center justify-center gap-3">
        <div className="relative flex w-full max-w-[285px] items-center justify-center">
          <svg
            aria-hidden="true"
            viewBox="0 0 280 124"
            className="h-auto w-full drop-shadow-[0_10px_24px_rgba(0,0,0,0.55)] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            fill="none"
          >
            {/* Outer Minimal Window Frame */}
            <rect
              x="10"
              y="8"
              width="260"
              height="108"
              rx="14"
              fill="#111511"
              stroke="rgba(134,168,115,0.28)"
              strokeWidth="1.2"
            />
            {/* Window Top Bar Dots */}
            <circle cx="24" cy="18" r="2.2" fill="#5C7A52" />
            <circle cx="32" cy="18" r="2.2" fill="#86A873" />
            <circle cx="40" cy="18" r="2.2" fill="#D99B52" />
            <line
              x1="10"
              y1="26"
              x2="270"
              y2="26"
              stroke="rgba(134,168,115,0.16)"
              strokeWidth="1"
            />

            {/* Left Panel: Pomodoro Timer Ring (20:00) */}
            <rect
              x="20"
              y="34"
              width="76"
              height="72"
              rx="10"
              fill="#0B0E0B"
              stroke="rgba(134,168,115,0.18)"
              strokeWidth="1"
            />
            <circle
              cx="58"
              cy="70"
              r="22"
              stroke="rgba(134,168,115,0.18)"
              strokeWidth="3.5"
            />
            <circle
              cx="58"
              cy="70"
              r="22"
              stroke="#86A873"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray="106 34"
              transform="rotate(-90 58 70)"
            />
            <text
              x="58"
              y="73.5"
              textAnchor="middle"
              fill="#E7F0DC"
              fontSize="10.5"
              fontFamily="ui-monospace, monospace"
              fontWeight="700"
            >
              20:00
            </text>

            {/* Center Panel: 6-Stage Virtual Potted Plant */}
            <rect
              x="104"
              y="34"
              width="78"
              height="72"
              rx="10"
              fill="#0D120D"
              stroke="rgba(167,192,142,0.26)"
              strokeWidth="1"
            />
            {/* Terracotta Pot */}
            <path
              d="M131 82 H155 L151.5 98 H134.5 L131 82 Z"
              fill="#C77848"
              stroke="#E29A6A"
              strokeWidth="0.9"
            />
            <rect x="129" y="79" width="28" height="4" rx="2" fill="#D98B5A" />
            {/* Stem */}
            <path
              d="M143 79 V52"
              stroke="#7C9A6D"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            {/* Olive & Sage Sprout Leaves */}
            <path
              d="M143 68 C131 66 126 57 132 52 C139 51 143 59 143 68 Z"
              fill="#5C7A52"
              stroke="#9AB988"
              strokeWidth="0.8"
            />
            <path
              d="M143 64 C155 62 160 53 154 48 C147 47 143 55 143 64 Z"
              fill="#7C9A6D"
              stroke="#C6D69F"
              strokeWidth="0.8"
            />
            <path
              d="M143 54 C138 45 143 39 147 43 C149 47 146 52 143 54 Z"
              fill="#D99B52"
            />
            {/* Sun Particles */}
            <circle cx="122" cy="46" r="1.6" fill="#E8BC84" />
            <circle cx="164" cy="44" r="1.4" fill="#B9CC96" />
            <circle cx="161" cy="60" r="1.2" fill="#E8BC84" opacity="0.7" />

            {/* Right Panel: Webcam Motion + Sleep Mode */}
            <rect
              x="190"
              y="34"
              width="70"
              height="33"
              rx="8"
              fill="#0B0E0B"
              stroke="rgba(217,155,82,0.22)"
              strokeWidth="1"
            />
            <circle
              cx="225"
              cy="50.5"
              r="8.5"
              stroke="#D99B52"
              strokeWidth="1.5"
            />
            <circle cx="225" cy="50.5" r="3.2" fill="#E8BC84" />
            <circle cx="244" cy="43" r="1.8" fill="#86A873" />

            <rect
              x="190"
              y="73"
              width="70"
              height="33"
              rx="8"
              fill="#0B0E0B"
              stroke="rgba(134,168,115,0.2)"
              strokeWidth="1"
            />
            {/* Calm Crescent Moon + Ripples */}
            <path
              d="M210 83 A6.5 6.5 0 1 0 218 92 A5.2 5.2 0 1 1 210 83 Z"
              fill="#E8BC84"
            />
            <ellipse
              cx="236"
              cy="91"
              rx="12"
              ry="3.5"
              stroke="#7C9A6D"
              strokeWidth="1"
              opacity="0.75"
            />
            <ellipse
              cx="236"
              cy="91"
              rx="6"
              ry="1.7"
              stroke="#B9CC96"
              strokeWidth="0.9"
            />
          </svg>
        </div>

        {/* Sleek Olive Feature Pill */}
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full border border-[#86A873]/28 bg-[#101510]/90 px-3 py-1 font-mono text-[10.5px] text-[#CBE0B5] shadow-[0_6px_18px_rgba(0,0,0,0.45)]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#86A873] shadow-[0_0_8px_rgba(134,168,115,0.9)]" />
          <span>Pomodoro · Webcam · 6-Stage Plant</span>
          <span className="rounded bg-[#4D6B44]/40 px-1.5 py-0.5 text-[9.5px] font-bold text-[#E8BC84]">
            POSTER
          </span>
        </div>
      </div>

      {/* Bottom Title & Hook */}
      <div className="relative z-10 space-y-1.5">
        <h2 className="text-lg sm:text-xl font-black tracking-tight text-white transition-colors duration-200 group-hover:text-[#D7E6C4]">
          {project.title}
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-[#B2C2A8]/85 line-clamp-2">
          {project.subtitle}
        </p>
      </div>
    </button>
  );
}
