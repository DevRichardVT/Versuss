"use client";

import { useRef, type MouseEvent, type PointerEvent } from "react";

/**
 * Horizontal swipe on any element: calls `onSwipe(+1)` for a swipe left (next) and `-1` for right (previous).
 * A swipe never also counts as a click on whatever is under the finger.
 */
export function useSwipe(onSwipe: (direction: 1 | -1) => void, threshold = 40) {
  const start = useRef<{ id: number; x: number; y: number } | null>(null);
  // Survives start being cleared by pointerup, so the click that follows can still be swallowed.
  const moved = useRef(false);

  const cancel = () => {
    start.current = null;
  };

  return {
    onPointerDown: (e: PointerEvent) => {
      // Second finger: keep tracking the first. Same id (mouse released outside the stage): start over.
      if (start.current && start.current.id !== e.pointerId) return;
      moved.current = false; // a stale swipe whose click never fired must not eat a later click
      start.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
    },
    onPointerUp: (e: PointerEvent) => {
      const s = start.current;
      if (!s || s.id !== e.pointerId) return;
      start.current = null;
      const dx = e.clientX - s.x;
      const dy = e.clientY - s.y;
      if (Math.abs(dx) > threshold && Math.abs(dx) > Math.abs(dy)) {
        moved.current = true;
        onSwipe(dx < 0 ? 1 : -1);
      }
    },
    onPointerCancel: cancel,
    onLostPointerCapture: cancel,
    onClickCapture: (e: MouseEvent) => {
      if (e.detail === 0) return; // keyboard-originated click (Enter/Space): never swallow
      if (moved.current) {
        e.stopPropagation();
        e.preventDefault();
      }
      moved.current = false;
    },
  };
}
