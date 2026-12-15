import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [role="tab"], label, select';
const NATIVE_PASSTHROUGH_SELECTOR = 'input, textarea, video, iframe';

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.trim().replace(/^#/, '');
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) {
    return `rgba(249, 115, 22, ${alpha})`;
  }
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/**
 * Lightweight, on-demand RAF custom cursor for fine-pointer desktop/laptop devices.
 * Automatically adapts its ring, core dot, and neon glow to match any hovered
 * project card or open project modal via `[data-cursor-accent]`, while keeping
 * the Autumn Orange palette across the main exhibition shell.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const desktopPointerQuery = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (min-width: 768px)',
    );
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const evaluate = () => {
      setEnabled(desktopPointerQuery.matches && !motionQuery.matches);
    };

    evaluate();
    desktopPointerQuery.addEventListener('change', evaluate);
    motionQuery.addEventListener('change', evaluate);

    const disableOnTouch = () => setEnabled(false);
    window.addEventListener('touchstart', disableOnTouch, { passive: true });

    return () => {
      desktopPointerQuery.removeEventListener('change', evaluate);
      motionQuery.removeEventListener('change', evaluate);
      window.removeEventListener('touchstart', disableOnTouch);
    };
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    if (!enabled) {
      html.classList.remove('has-custom-cursor');
      return;
    }

    html.classList.add('has-custom-cursor');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let interactive = false;
    let pressed = false;
    let passthrough = false;
    let projectAccentHex: string | null = null;
    let rafId = 0;

    const applyStyles = () => {
      const dot = dotRef.current;
      const ring = ringRef.current;
      if (!dot || !ring) return;

      const isDark = html.classList.contains('dark');
      const opacity = visible && !passthrough ? '1' : '0';
      dot.style.opacity = opacity;
      ring.style.opacity = opacity;

      const dotScale = pressed ? 0.8 : interactive ? 1.18 : 1;
      const ringScale = pressed ? 0.86 : interactive ? 1.4 : 1;

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${dotScale})`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${ringScale})`;

      if (projectAccentHex) {
        // Project-scoped custom cursor theme (e.g. Electric Cyan/Blue for Mitrax)
        ring.dataset.cursorMode = projectAccentHex;
        dot.style.backgroundColor = projectAccentHex;
        dot.style.boxShadow = `0 0 12px ${hexToRgba(projectAccentHex, 0.92)}`;

        if (interactive) {
          ring.style.borderColor = hexToRgba(projectAccentHex, 0.92);
          ring.style.backgroundColor = hexToRgba(projectAccentHex, 0.13);
          ring.style.boxShadow = `0 0 22px ${hexToRgba(projectAccentHex, 0.42)}`;
        } else {
          ring.style.borderColor = hexToRgba(projectAccentHex, 0.56);
          ring.style.backgroundColor = hexToRgba(projectAccentHex, 0.04);
          ring.style.boxShadow = `0 0 14px ${hexToRgba(projectAccentHex, 0.22)}`;
        }
      } else {
        // Main exhibition shell cursor theme (Autumn Orange)
        ring.dataset.cursorMode = 'site';
        dot.style.backgroundColor = isDark ? '#FB923C' : '#EA580C';
        dot.style.boxShadow = isDark
          ? '0 0 10px rgba(251, 146, 60, 0.85)'
          : '0 0 10px rgba(234, 88, 12, 0.65)';

        if (interactive) {
          ring.style.borderColor = isDark
            ? 'rgba(251, 146, 60, 0.85)'
            : 'rgba(234, 88, 12, 0.82)';
          ring.style.backgroundColor = 'rgba(249, 115, 22, 0.09)';
          ring.style.boxShadow = '0 0 18px rgba(249, 115, 22, 0.28)';
        } else {
          ring.style.borderColor = isDark
            ? 'rgba(255, 255, 255, 0.36)'
            : 'rgba(24, 24, 27, 0.34)';
          ring.style.backgroundColor = 'transparent';
          ring.style.boxShadow = 'none';
        }
      }
    };

    // On-demand RAF loop: runs smoothly during movement and stops cleanly at rest (zero idle CPU!)
    const tick = () => {
      const dx = mouseX - ringX;
      const dy = mouseY - ringY;
      ringX += dx * 0.32;
      ringY += dy * 0.32;
      applyStyles();

      if (Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        ringX = mouseX;
        ringY = mouseY;
        applyStyles();
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const syncTargetAtPointer = () => {
      if (!visible) return;
      const el = document.elementFromPoint(mouseX, mouseY) as HTMLElement | null;
      if (!el) return;
      passthrough = Boolean(el.closest(NATIVE_PASSTHROUGH_SELECTOR));
      interactive = !passthrough && Boolean(el.closest(INTERACTIVE_SELECTOR));
      const themedZone = el.closest<HTMLElement>('[data-cursor-accent]');
      projectAccentHex = themedZone?.dataset.cursorAccent ?? null;
      applyStyles();
    };

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      if (!visible) {
        ringX = mouseX;
        ringY = mouseY;
        visible = true;
      }

      const target = event.target as HTMLElement | null;
      passthrough = Boolean(target?.closest(NATIVE_PASSTHROUGH_SELECTOR));
      interactive = !passthrough && Boolean(target?.closest(INTERACTIVE_SELECTOR));

      const themedZone = target?.closest<HTMLElement>('[data-cursor-accent]');
      projectAccentHex = themedZone?.dataset.cursorAccent ?? null;

      scheduleTick();
    };

    const handleMouseDown = () => {
      pressed = true;
      applyStyles();
    };

    let resyncTimer: number | null = null;
    const handleMouseUp = () => {
      pressed = false;
      applyStyles();
      if (resyncTimer !== null) {
        window.clearTimeout(resyncTimer);
      }
      resyncTimer = window.setTimeout(syncTargetAtPointer, 260);
    };

    const handleMouseLeave = () => {
      visible = false;
      applyStyles();
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      html.classList.remove('has-custom-cursor');
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      if (resyncTimer !== null) {
        window.clearTimeout(resyncTimer);
      }
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [enabled]);

  if (!enabled || typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <>
      <div
        ref={ringRef}
        data-testid="custom-cursor-ring"
        data-cursor-mode="site"
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[200] h-7 w-7 rounded-full border border-zinc-900/35 dark:border-white/35 opacity-0 transition-[opacity,border-color,background-color,box-shadow] duration-150 will-change-transform"
      />
      <div
        ref={dotRef}
        data-testid="custom-cursor-dot"
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[201] h-1.5 w-1.5 rounded-full bg-orange-600 dark:bg-orange-400 opacity-0 shadow-[0_0_10px_rgba(249,115,22,0.85)] transition-[opacity,background-color,box-shadow] duration-150 will-change-transform"
      />
    </>,
    document.body,
  );
}
