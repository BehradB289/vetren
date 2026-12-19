import { ArrowUp, Droplet, Scale } from 'lucide-react';

/**
 * Clean, accurate scientific hero banner rendered inside ProjectDetailModal
 * for the text-only "بررسی و محاسبه چگالی مایعات" project (which has no video,
 * gallery, or presentation files). Displays the physical formula ρ = m / V and
 * the two-phase oil-on-water separation diagram with zero fake upload boxes.
 */
export function LiquidDensityShowcase() {
  return (
    <section
      data-testid="liquid-density-visual-banner"
      aria-label="نمودار علمی مقایسه چگالی آب و روغن"
      className="relative overflow-hidden rounded-2xl border border-sky-400/24 bg-gradient-to-br from-[#071A2F] via-[#04101E] to-[#081320] p-4 sm:p-6"
    >
      {/* Top Signature Rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
        style={{
          background:
            'linear-gradient(90deg, transparent 4%, #0EA5E9 26%, #38BDF8 48%, #FBBF24 76%, transparent 96%)',
        }}
      />

      {/* Subtle Volumetric Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(rgba(56, 189, 248, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(251, 191, 36, 0.06) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      />

      <div className="relative z-10 grid grid-cols-1 items-center gap-5 md:grid-cols-12">
        {/* Right (in RTL): Core Formula & Layer Explanation */}
        <div className="space-y-4 md:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/35 bg-amber-400/14 px-3 py-1 text-[11px] font-semibold text-amber-200">
              <Scale size={13} aria-hidden="true" />
              <span>گزارش آزمایش فیزیک</span>
            </span>
            <span
              dir="ltr"
              className="inline-flex items-center rounded-full border border-sky-400/32 bg-sky-500/12 px-3 py-1 font-mono text-[11px] font-bold text-sky-200"
            >
              ρ = m / V
            </span>
          </div>

          <div className="space-y-1.5">
            <h3 className="text-base sm:text-lg font-extrabold text-white">
              رابطه میان جرم، حجم و چگالی دو مایع
            </h3>
            <p className="text-xs sm:text-[13.5px] leading-relaxed text-slate-300/90">
              چگالی هر ماده از نسبت جرم آن به حجمش به‌دست می‌آید. به دلیل کمتر بودن چگالی روغن نسبت به آب، پس از ترکیب در ظرف آزمایش، لایه روغن همواره روی سطح آب قرار می‌گیرد.
            </p>
          </div>

          {/* Compact Scientific Comparison Cards */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div className="rounded-xl border border-amber-300/28 bg-amber-500/[0.08] p-3">
              <div className="mb-1 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-200">
                  <ArrowUp size={14} aria-hidden="true" />
                  <span>لایه بالایی: روغن</span>
                </span>
                <span
                  dir="ltr"
                  className="rounded border border-amber-300/30 bg-amber-400/12 px-1.5 py-0.5 font-mono text-[10px] font-bold text-amber-100"
                >
                  ρ کمتر
                </span>
              </div>
              <p className="text-[11.5px] leading-relaxed text-amber-100/80">
                به دلیل چگالی پایین‌تر نسبت به آب، روی سطح شناور می‌ماند.
              </p>
            </div>

            <div className="rounded-xl border border-sky-400/28 bg-sky-500/[0.08] p-3">
              <div className="mb-1 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-200">
                  <Droplet size={14} aria-hidden="true" />
                  <span>لایه زیرین: آب</span>
                </span>
                <span
                  dir="ltr"
                  className="rounded border border-sky-400/30 bg-sky-400/12 px-1.5 py-0.5 font-mono text-[10px] font-bold text-sky-100"
                >
                  ρ بیشتر
                </span>
              </div>
              <p className="text-[11.5px] leading-relaxed text-sky-100/80">
                چگالی بالاتری دارد و در بخش پایینی ظرف آزمایش قرار می‌گیرد.
              </p>
            </div>
          </div>
        </div>

        {/* Left (in RTL): High-Contrast Scientific Two-Layer Beaker Schematic */}
        <div className="flex flex-col items-center justify-center md:col-span-5">
          <div className="flex w-full max-w-[290px] flex-col items-center rounded-2xl border border-white/[0.08] bg-[#030A14]/85 px-4 py-4">
            <svg
              viewBox="0 0 240 132"
              className="h-[124px] w-full max-w-[240px]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="lds-oil" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.94" />
                  <stop offset="55%" stopColor="#FBBF24" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#D97706" stopOpacity="0.94" />
                </linearGradient>
                <linearGradient id="lds-water" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.88" />
                  <stop offset="60%" stopColor="#0284C7" stopOpacity="0.92" />
                  <stop offset="100%" stopColor="#075985" stopOpacity="0.96" />
                </linearGradient>
                <clipPath id="lds-clip">
                  <path d="M 80 18 L 80 104 Q 80 114 90 114 L 150 114 Q 160 114 160 104 L 160 18 Z" />
                </clipPath>
              </defs>

              <g clipPath="url(#lds-clip)">
                <rect x="78" y="68" width="84" height="48" fill="url(#lds-water)" />
                <rect x="78" y="38" width="84" height="30" fill="url(#lds-oil)" />
                <ellipse
                  cx="120"
                  cy="38"
                  rx="40"
                  ry="3.4"
                  fill="#FEF3C7"
                  fillOpacity="0.7"
                />
                <line
                  x1="80"
                  y1="68"
                  x2="160"
                  y2="68"
                  stroke="#FEF08A"
                  strokeWidth="1.8"
                />
                <circle cx="102" cy="94" r="2.2" fill="#BAE6FD" fillOpacity="0.55" />
                <circle cx="136" cy="85" r="1.8" fill="#E0F2FE" fillOpacity="0.5" />
              </g>

              {/* Glass Cylinder Outline */}
              <path
                d="M 80 18 L 80 104 Q 80 114 90 114 L 150 114 Q 160 114 160 104 L 160 18"
                fill="none"
                stroke="rgba(186, 230, 253, 0.72)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M 74 15 Q 80 15 80 20 M 160 20 Q 160 15 166 15"
                fill="none"
                stroke="rgba(224, 242, 254, 0.8)"
                strokeWidth="2"
                strokeLinecap="round"
              />

              {/* Graduations */}
              <g stroke="rgba(224, 242, 254, 0.65)" strokeWidth="1.2">
                <line x1="146" y1="34" x2="156" y2="34" />
                <line x1="150" y1="48" x2="156" y2="48" />
                <line x1="146" y1="62" x2="156" y2="62" />
                <line x1="150" y1="76" x2="156" y2="76" />
                <line x1="146" y1="90" x2="156" y2="90" />
                <line x1="150" y1="102" x2="156" y2="102" />
              </g>

              {/* Oil label */}
              <line
                x1="50"
                y1="53"
                x2="76"
                y2="53"
                stroke="#FBBF24"
                strokeWidth="1.3"
                strokeDasharray="2 2"
              />
              <circle cx="76" cy="53" r="2.5" fill="#FBBF24" />
              <text
                x="44"
                y="57"
                textAnchor="end"
                fill="#FDE68A"
                fontSize="11"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
                fontWeight="700"
              >
                OIL
              </text>

              {/* Water label */}
              <line
                x1="164"
                y1="90"
                x2="190"
                y2="90"
                stroke="#38BDF8"
                strokeWidth="1.3"
                strokeDasharray="2 2"
              />
              <circle cx="164" cy="90" r="2.5" fill="#38BDF8" />
              <text
                x="196"
                y="94"
                textAnchor="start"
                fill="#BAE6FD"
                fontSize="11"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
                fontWeight="700"
              >
                H₂O
              </text>
            </svg>

            <div
              dir="ltr"
              className="mt-2 inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.04] px-3 py-1 font-mono text-[11px] font-semibold text-slate-200"
            >
              <span className="text-amber-300">ρ(Oil)</span>
              <span className="text-slate-400">&lt;</span>
              <span className="text-sky-300">ρ(Water)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
