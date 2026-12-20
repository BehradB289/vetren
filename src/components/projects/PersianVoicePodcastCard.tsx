import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { useTouchHoldPreview } from '../../hooks/useTouchHoldPreview';

interface PersianVoicePodcastCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * Persian Voice Podcast ("پادکست هوشمند با صدای نویسنده") Clean Minimalist Bento Card.
 * Understated Warm Charcoal-Slate & Soft Amber literary audio aesthetic,
 * 100% isolated from the site's Light/Dark & orange switcher.
 */
export function PersianVoicePodcastCard({
  project,
  onOpen,
}: PersianVoicePodcastCardProps) {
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
      data-testid="persian-voice-podcast-bento-card"
      data-project-theme={project.theme?.id ?? 'persian-podcast-slate'}
      data-cursor-accent={project.theme?.primaryHex ?? '#F59E0B'}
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
      className="group relative flex h-full min-h-[330px] sm:min-h-[290px] lg:min-h-0 w-full select-none touch-manipulation flex-col justify-between overflow-hidden rounded-3xl border border-amber-400/20 bg-gradient-to-b from-[#131114] via-[#0D0C0F] to-[#08080A] p-5 sm:p-7 text-start shadow-[0_18px_46px_rgba(6,6,8,0.52)] transition-all duration-300 hover:border-amber-400/45 hover:shadow-[0_20px_52px_rgba(6,6,8,0.64),0_0_32px_rgba(245,158,11,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75 cursor-pointer"
    >
      {/* Top-Edge Subtle Rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-80 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent 8%, #F59E0B 38%, #CBD5E1 68%, transparent 92%)',
        }}
      />

      {/* Top Row: Category + Badge + Expand Arrow */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="inline-flex items-center rounded-full border border-amber-400/34 bg-amber-500/14 px-3 py-1 text-xs font-semibold text-amber-100 whitespace-nowrap">
            {project.categoryLabel}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-slate-400/28 bg-slate-400/10 px-2.5 py-1 text-[11px] font-medium text-slate-200 whitespace-nowrap">
              {project.badgeLabel}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-all duration-200 group-hover:border-amber-400/48 group-hover:bg-amber-500/14 group-hover:text-amber-100 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Centerpiece: Simple Minimalist Studio Microphone & Audio Waveform SVG */}
      <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center gap-2.5">
        <svg
          viewBox="0 0 240 112"
          className="h-[104px] sm:h-[112px] w-full max-w-[240px] overflow-visible"
          aria-hidden="true"
        >
          {/* Left & Right Subtle Audio Bars */}
          <g
            stroke="rgba(245, 158, 11, 0.52)"
            strokeWidth="2.4"
            strokeLinecap="round"
            style={{
              opacity: isHovered ? 0.92 : 0.65,
              transition: 'opacity 300ms ease',
            }}
          >
            <line x1="62" y1="48" x2="62" y2="62" />
            <line x1="74" y1="38" x2="74" y2="72" />
            <line x1="86" y1="44" x2="86" y2="66" />
            <line x1="154" y1="44" x2="154" y2="66" />
            <line x1="166" y1="38" x2="166" y2="72" />
            <line x1="178" y1="48" x2="178" y2="62" />
          </g>

          {/* Clean Center Studio Microphone */}
          <g
            style={{
              transformOrigin: '120px 56px',
              transform: isHovered ? 'scale(1.04)' : 'scale(1)',
              transition: 'transform 360ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <rect
              x="108"
              y="22"
              width="24"
              height="40"
              rx="12"
              fill="#17151A"
              stroke="#F59E0B"
              strokeWidth="1.8"
            />
            <line x1="114" y1="34" x2="126" y2="34" stroke="rgba(253, 224, 71, 0.55)" strokeWidth="1.2" strokeLinecap="round" />
            <line x1="114" y1="42" x2="126" y2="42" stroke="rgba(253, 224, 71, 0.55)" strokeWidth="1.2" strokeLinecap="round" />
            <line x1="114" y1="50" x2="126" y2="50" stroke="rgba(253, 224, 71, 0.55)" strokeWidth="1.2" strokeLinecap="round" />
            <path
              d="M 100 54 A 20 20 0 0 0 140 54"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <line x1="120" y1="74" x2="120" y2="88" stroke="#CBD5E1" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="108" y1="88" x2="132" y2="88" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>

        {/* Simple Status Pill */}
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#121115]/90 px-3.5 py-1"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
          <span className="font-mono text-[10.5px] font-semibold tracking-wide text-slate-200">
            AI Voice · Podcast
          </span>
        </div>
      </div>

      {/* Bottom Title & Subtitle */}
      <div className="relative z-10 w-full space-y-1.5">
        <h2 className="text-[clamp(15px,4vw,20px)] font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-amber-100">
          {project.title}
        </h2>
        <p className="text-[clamp(11px,2.9vw,13.5px)] leading-relaxed text-slate-300/82">
          {project.subtitle}
        </p>
      </div>
    </motion.button>
  );
}
