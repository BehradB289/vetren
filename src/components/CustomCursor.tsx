import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [role="tab"], label, select';
const NATIVE_PASSTHROUGH_SELECTOR = 'input, textarea, video, iframe';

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
    let rafId = 0;

    const applyStyles = () => {
      const dot = dotRef.current;
      const ring = ringRef.current;
      if (!dot || !ring) return;

      const opacity = visible && !passthrough ? '1' : '0';
      dot.style.opacity = opacity;
      ring.style.opacity = opacity;

      const dotScale = pressed ? 0.8 : interactive ? 1.15 : 1;
      const ringScale = pressed ? 0.86 : interactive ? 1.38 : 1;

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${dotScale})`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${ringScale})`;

      if (interactive) {
        ring.style.borderColor = 'rgba(56, 206, 248, 0.72)';
        ring.style.backgroundColor = 'rgba(56, 206, 248, 0.08)';
        ring.style.boxShadow = '0 0 18px rgba(56, 206, 248, 0.24)';
      } else {
        ring.style.borderColor = 'rgba(255, 255, 255, 0.34)';
        ring.style.backgroundColor = 'transparent';
        ring.style.boxShadow = 'none';
      }
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.32;
      ringY += (mouseY - ringY) * 0.32;
      applyStyles();
      rafId = window.requestAnimationFrame(tick);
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
    };

    const handleMouseDown = () => {
      pressed = true;
    };

    const handleMouseUp = () => {
      pressed = false;
    };

    const handleMouseLeave = () => {
      visible = false;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    rafId = window.requestAnimationFrame(tick);

    return () => {
      html.classList.remove('has-custom-cursor');
      window.cancelAnimationFrame(rafId);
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
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[200] h-7 w-7 rounded-full border border-white/35 opacity-0 transition-[opacity,border-color,background-color,box-shadow] duration-150 will-change-transform"
      />
      <div
        ref={dotRef}
        data-testid="custom-cursor-dot"
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[201] h-1.5 w-1.5 rounded-full bg-cyan-200 opacity-0 shadow-[0_0_10px_rgba(56,206,248,0.9)] transition-opacity duration-150 will-change-transform"
      />
    </>,
    document.body,
  );
}
