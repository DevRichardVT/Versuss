"use client";

import { useEffect, useRef, type RefObject } from "react";
import { pad2 } from "@/lib/format";

/**
 * While `running`, writes a camera-style timecode (HH:MM:SS:FF) into the element, starting at `startSeconds`.
 * Writes the text directly so the ticking never re-renders React.
 */
export function useRunningTimecode(target: RefObject<HTMLElement | null>, running: boolean, startSeconds = 12.5, fps = 30) {
  const elapsed = useRef(startSeconds * 1000); // ms, kept across pauses so a resume continues the readout
  useEffect(() => {
    const el = target.current;
    if (!running || !el) return;
    const origin = performance.now() - elapsed.current;
    let raf = 0;
    const tick = (now: number) => {
      elapsed.current = now - origin;
      const f = Math.floor((elapsed.current / 1000) * fps);
      const s = Math.floor(f / fps);
      el.textContent = `${pad2(Math.floor(s / 3600))}:${pad2(Math.floor(s / 60) % 60)}:${pad2(s % 60)}:${pad2(f % fps)}`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, running, startSeconds, fps]);
}
