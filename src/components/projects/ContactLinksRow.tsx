import { useEffect, useRef, useState } from 'react';
import { Copy } from 'lucide-react';
import type { ProjectContactLink, ProjectThemeConfig } from '../../types/project';

interface ContactLinksRowProps {
  links: readonly ProjectContactLink[];
  theme?: ProjectThemeConfig;
}

function BrandLogo({ id }: { id: ProjectContactLink['id'] }) {
  if (id === 'github') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-6 w-6 text-slate-100"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        />
      </svg>
    );
  }

  if (id === 'linkedin') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-6 w-6 text-[#3B9EFF]"
        aria-hidden="true"
      >
        <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
      </svg>
    );
  }

  if (id === 'telegram') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-6 w-6 text-[#26A5E4]"
        aria-hidden="true"
      >
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </svg>
    );
  }

  if (id === 'website') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    );
  }

  if (id === 'channel') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
        aria-hidden="true"
      >
        <path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9" />
        <path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5" />
        <circle cx="12" cy="12" r="2" />
        <path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5" />
        <path d="M19.1 4.9C23 8.8 23 15.1 19.1 19" />
      </svg>
    );
  }

  if (id === 'handle') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

/**
 * Self-themed Contact & Links Row inside the Project Detail Modal.
 * Automatically matches the active project's own theme palette and remains
 * completely independent of the main site's Light/Dark theme.
 */
export function ContactLinksRow({ links, theme }: ContactLinksRowProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = (id: string, value: string) => {
    const fallbackCopy = () => {
      try {
        const temp = document.createElement('textarea');
        temp.value = value;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        temp.style.pointerEvents = 'none';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      } catch {
        // Ignore clipboard fallback errors in restricted sandboxes
      }
    };

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(value).catch(() => {
        fallbackCopy();
      });
    } else {
      fallbackCopy();
    }

    setCopiedId(id);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  const cardThemeClass =
    theme?.contactCardClass ??
    'border-white/[0.09] bg-[#0B101D]/90 hover:border-cyan-400/50 hover:bg-cyan-500/[0.08] hover:shadow-[0_0_26px_rgba(56,189,248,0.2)]';
  const iconBoxThemeClass =
    theme?.contactIconBoxClass ?? 'border-cyan-400/20 bg-black/50 text-cyan-300';
  const copyBtnThemeClass =
    theme?.contactCopyBtnClass ??
    'border-white/[0.1] bg-black/60 text-slate-300 hover:border-cyan-400/45 hover:bg-cyan-500/15 hover:text-cyan-200 focus-visible:ring-cyan-400/75';
  const copiedBtnThemeClass =
    theme?.contactCopiedBtnClass ??
    'border-cyan-400/55 bg-cyan-500/20 text-cyan-100 shadow-[0_0_16px_rgba(56,189,248,0.22)]';

  return (
    <section className="space-y-3.5 border-t border-white/[0.08] pt-6">
      <h3 className="text-sm sm:text-base font-bold text-slate-100">
        راه‌های ارتباطی و لینک‌های پروژه
      </h3>

      <div
        className={`grid gap-2.5 sm:gap-3.5 ${
          links.length <= 2
            ? 'grid-cols-1 sm:grid-cols-2'
            : links.length === 3
              ? 'grid-cols-1 sm:grid-cols-3'
              : 'grid-cols-2 lg:grid-cols-4'
        }`}
      >
        {links.map((item) => {
          const isExternal = item.href.startsWith('http');
          const isCopyOnly = item.href.startsWith('#') && Boolean(item.copyValue);
          const isCopied = copiedId === item.id;

          return (
            <div
              key={item.id}
              data-testid={`contact-link-card-${item.id}`}
              className={`group relative flex flex-col justify-between rounded-2xl border transition-all duration-200 ${cardThemeClass}`}
            >
              {isCopyOnly ? (
                <button
                  type="button"
                  onClick={() => handleCopy(item.id, item.copyValue!)}
                  className="flex h-full w-full flex-col items-start gap-2.5 sm:gap-3 p-3 sm:p-4 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-2xl"
                >
                  <div
                    className={`flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105 ${iconBoxThemeClass}`}
                  >
                    <BrandLogo id={item.id} />
                  </div>

                  <div className="min-w-0 w-full space-y-0.5">
                    <div className="text-[13px] sm:text-sm font-bold text-white whitespace-nowrap">
                      {item.label}
                    </div>
                    <div
                      dir="ltr"
                      className="text-left font-mono text-[clamp(10px,2.65vw,12px)] text-slate-400 transition-colors group-hover:text-slate-200 whitespace-nowrap"
                    >
                      {item.subLabel}
                    </div>
                  </div>
                </button>
              ) : (
                <a
                  href={item.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="flex h-full flex-col items-start gap-2.5 sm:gap-3 p-3 sm:p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-2xl"
                >
                  <div
                    className={`flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105 ${iconBoxThemeClass}`}
                  >
                    <BrandLogo id={item.id} />
                  </div>

                  <div className="min-w-0 w-full space-y-0.5">
                    <div className="text-[13px] sm:text-sm font-bold text-white whitespace-nowrap">
                      {item.label}
                    </div>
                    <div
                      dir="ltr"
                      className="text-left font-mono text-[clamp(10px,2.65vw,12px)] text-slate-400 transition-colors group-hover:text-slate-200 whitespace-nowrap"
                    >
                      {item.subLabel}
                    </div>
                  </div>
                </a>
              )}

              {item.copyValue && (
                <button
                  type="button"
                  onClick={() => handleCopy(item.id, item.copyValue!)}
                  aria-label={`کپی ${item.label}`}
                  className={`absolute top-2.5 left-2.5 sm:top-3 sm:left-3 inline-flex h-7 sm:h-8 items-center gap-1 rounded-lg border px-2 text-[10.5px] sm:text-[11px] font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 whitespace-nowrap ${
                    isCopied ? copiedBtnThemeClass : copyBtnThemeClass
                  }`}
                >
                  {isCopied ? (
                    <span>کپی شد ✓</span>
                  ) : (
                    <>
                      <Copy size={12} aria-hidden="true" />
                      <span>کپی</span>
                    </>
                  )}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
