export type ThemeMode = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'seasonal-expo-theme';

export function getInitialTheme(storageValue?: string | null): ThemeMode {
  if (storageValue === 'dark') {
    return 'dark';
  }
  return 'light';
}

export function readStoredTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    return getInitialTheme(window.localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    return 'light';
  }
}

export function persistTheme(theme: ThemeMode): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

/**
 * Computes the exact minimum circle radius from (originX, originY) needed
 * to cover all four corners of a viewport cleanly without clipping.
 */
export function computeTransitionRadius(
  originX: number,
  originY: number,
  viewportWidth: number,
  viewportHeight: number,
): number {
  const maxHorizontal = Math.max(originX, viewportWidth - originX);
  const maxVertical = Math.max(originY, viewportHeight - originY);
  return Math.ceil(Math.hypot(maxHorizontal, maxVertical));
}

interface ViewTransitionLike {
  ready: Promise<void>;
  finished: Promise<void>;
}

type DocumentWithViewTransition = Document & {
  startViewTransition?: (callback: () => void) => ViewTransitionLike;
};

/**
 * Executes a buttery-smooth, GPU-composited circular expand/contract transition
 * anchored precisely at the Theme Toggle button center:
 * - Light -> Dark: expands smoothly outward from the button
 * - Dark -> Light: contracts smoothly inward back into the button
 */
export function runCircularThemeTransition(
  nextTheme: ThemeMode,
  originX: number,
  originY: number,
  applyThemeCommit: () => void,
): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    applyThemeCommit();
    return;
  }

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;
  const doc = document as DocumentWithViewTransition;

  if (prefersReducedMotion || typeof doc.startViewTransition !== 'function') {
    applyThemeCommit();
    return;
  }

  const root = document.documentElement;
  const radius = computeTransitionRadius(
    originX,
    originY,
    window.innerWidth,
    window.innerHeight,
  );
  const toDark = nextTheme === 'dark';
  const transitionClass = toDark
    ? 'theme-transition-to-dark'
    : 'theme-transition-to-light';

  root.classList.add(transitionClass);

  const transition = doc.startViewTransition(() => {
    applyThemeCommit();
  });

  transition.ready
    .then(() => {
      const startClip = `circle(0px at ${originX}px ${originY}px)`;
      const endClip = `circle(${radius}px at ${originX}px ${originY}px)`;

      document.documentElement.animate(
        {
          clipPath: toDark ? [startClip, endClip] : [endClip, startClip],
        },
        {
          duration: toDark ? 560 : 520,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'forwards',
          pseudoElement: toDark
            ? '::view-transition-new(root)'
            : '::view-transition-old(root)',
        },
      );
    })
    .catch(() => {
      // If transition is interrupted, theme state is already committed cleanly
    });

  transition.finished
    .finally(() => {
      root.classList.remove(transitionClass);
    })
    .catch(() => {
      root.classList.remove(transitionClass);
    });
}
