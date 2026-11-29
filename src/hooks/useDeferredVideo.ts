"use client";

import { useEffect, useRef, useState } from "react";

export type ResponsiveSources = {
  /** Default file. */
  wide: string;
  /** File for screens matching `narrowQuery`. */
  narrow: string;
  narrowQuery: string;
};

/** Connections where a decorative video costs more than it adds. */
const SLOW_NETWORKS = new Set(["slow-2g", "2g", "3g"]);

/**
 * Starts a muted background video only after the page is idle, picks the file for the screen size
 * (and swaps it when the size crosses the query), and skips it for reduced motion, Save-Data or a slow connection.
 */
export function useDeferredVideo(sources: ResponsiveSources) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const { wide, narrow, narrowQuery } = sources;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Network Information API (Chromium only): elsewhere it is absent and the video loads as usual.
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } })
      .connection;
    if (connection?.saveData) return;
    if (connection?.effectiveType && SLOW_NETWORKS.has(connection.effectiveType)) return;

    const query = window.matchMedia(narrowQuery);
    let idle = 0;
    let started = false;
    const start = () => {
      const v = ref.current;
      if (!v) return;
      started = true;
      v.src = query.matches ? narrow : wide;
      v.play().catch(() => {});
    };
    const swap = () => {
      if (started) start();
    };
    const later = () => {
      idle = window.requestIdleCallback ? window.requestIdleCallback(start, { timeout: 2500 }) : window.setTimeout(start, 600);
    };

    query.addEventListener("change", swap);
    if (document.readyState === "complete") later();
    else window.addEventListener("load", later, { once: true });
    return () => {
      query.removeEventListener("change", swap);
      window.removeEventListener("load", later);
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
    };
  }, [wide, narrow, narrowQuery]);

  return { ref, playing, onPlaying: () => setPlaying(true) };
}
