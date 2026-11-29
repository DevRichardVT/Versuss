"use client";

import { useState, type KeyboardEvent } from "react";

/** Wrap-around slide index with arrow-key navigation. */
export function useCarousel(count: number) {
  const [active, setActive] = useState(0);
  const go = (i: number) => setActive(((i % count) + count) % count);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    go(active + (e.key === "ArrowRight" ? 1 : -1));
  };

  /** Signed distance from the active slide, shortest way round (e.g. -1, 0, 2). */
  const offset = (i: number) => {
    const off = (i - active + count) % count;
    return off > count / 2 ? off - count : off;
  };

  return { active, go, onKeyDown, offset };
}
