"use client";

import { useRef, type MouseEvent, type PointerEvent } from "react";

/**
 * Horizontal swipe on any element: calls `onSwipe(+1)` for a swipe left (next) and `-1` for right (previous).
 * A swipe never also counts as a click on whatever is under the finger.
 */
export function useSwipe(onSwipe: (direction: 1 | -1) => void, threshold = 40) {
  const start = useRef<{ x: number; moved: boolean } | null>(null);

  return {
    onPointerDown: (e: PointerEvent) => {
      start.current = { x: e.clientX, moved: false };
    },
    onPointerUp: (e: PointerEvent) => {
      const s = start.current;
      if (!s) return;
      const dx = e.clientX - s.x;
      if (Math.abs(dx) > threshold) {
        s.moved = true;
        onSwipe(dx < 0 ? 1 : -1);
      }
    },
    onClickCapture: (e: MouseEvent) => {
      if (start.current?.moved) {
        e.stopPropagation();
        e.preventDefault();
      }
      start.current = null;
    },
  };
}
