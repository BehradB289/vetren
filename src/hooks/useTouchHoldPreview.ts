import { useCallback, useEffect, useRef, useState } from 'react';
import type { MouseEvent as ReactMouseEvent, TouchEvent as ReactTouchEvent } from 'react';

const HOLD_DELAY_MS = 180;
const MOVE_CANCEL_PX = 12;

/**
 * Reusable touch press-and-hold preview hook for project cards on Android / touch devices.
 * - Quick tap (< 180ms): opens the project modal normally.
 * - Press & hold (>= 180ms): activates the card's interactive preview animation and
 *   suppresses the click on finger lift so visitors can enjoy the preview cleanly.
 * - Scroll gesture (> 12px movement): immediately cancels hold without blocking scrolling.
 */
export function useTouchHoldPreview() {
  const [isTouchHolding, setIsTouchHolding] = useState(false);
  const holdTimerRef = useRef<number | null>(null);
  const startPointRef = useRef<{ x: number; y: number } | null>(null);
  const didLongPressRef = useRef(false);

  const clearTimer = useCallback(() => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearTimer();
    };
  }, [clearTimer]);

  const onTouchStart = useCallback(
    (event: ReactTouchEvent) => {
      if (event.touches.length !== 1) return;
      const touch = event.touches[0];
      startPointRef.current = { x: touch.clientX, y: touch.clientY };
      didLongPressRef.current = false;
      clearTimer();

      holdTimerRef.current = window.setTimeout(() => {
        didLongPressRef.current = true;
        setIsTouchHolding(true);
      }, HOLD_DELAY_MS);
    },
    [clearTimer],
  );

  const onTouchMove = useCallback(
    (event: ReactTouchEvent) => {
      if (!startPointRef.current || event.touches.length !== 1) return;
      const touch = event.touches[0];
      const dx = Math.abs(touch.clientX - startPointRef.current.x);
      const dy = Math.abs(touch.clientY - startPointRef.current.y);
      if (dx > MOVE_CANCEL_PX || dy > MOVE_CANCEL_PX) {
        clearTimer();
        setIsTouchHolding(false);
      }
    },
    [clearTimer],
  );

  const releaseHold = useCallback(() => {
    clearTimer();
    startPointRef.current = null;
    setIsTouchHolding(false);
  }, [clearTimer]);

  const onContextMenu = useCallback((event: ReactMouseEvent) => {
    if (didLongPressRef.current || isTouchHolding) {
      event.preventDefault();
    }
  }, [isTouchHolding]);

  const consumeLongPress = useCallback((): boolean => {
    if (didLongPressRef.current) {
      didLongPressRef.current = false;
      return true;
    }
    return false;
  }, []);

  return {
    isTouchHolding,
    consumeLongPress,
    touchHandlers: {
      onTouchStart,
      onTouchMove,
      onTouchEnd: releaseHold,
      onTouchCancel: releaseHold,
      onContextMenu,
    },
  };
}
