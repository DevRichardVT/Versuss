"use client";

import { useEffect } from "react";

/**
 * Arms the [data-reveal] scroll entrances. Without JS (or with reduced motion) everything stays visible.
 * Elements that enter together are staggered in reading order through --i (capped), so markup never sets delays.
 */
export default function Reveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;
    // Automated renderers (screenshots, link previews) get the settled page.
    if (navigator.webdriver) return;

    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    // Anything already on screen stays put, so arming never flashes visible content.
    for (const el of els) {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("is-in");
    }
    document.documentElement.classList.add("reveal-armed");

    const io = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.style.setProperty("--i", String(Math.min(order++, 5)));
          el.classList.add("is-in");
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    els.filter((el) => !el.classList.contains("is-in")).forEach((el) => io.observe(el));

    // A fast fling or an anchor jump can skip past elements without them ever intersecting:
    // once scrolling settles, show everything at or above the viewport so nothing stays hidden.
    const sweep = () => {
      for (const el of els) {
        if (el.classList.contains("is-in")) continue;
        if (el.getBoundingClientRect().top < window.innerHeight) {
          el.classList.add("is-in");
          io.unobserve(el);
        }
      }
    };
    // shortcut: browsers without scrollend skip the sweep (the observer still reveals on normal scrolling).
    window.addEventListener("scrollend", sweep, { passive: true });
    // Keyboard focus must never land on content still waiting to fade in.
    const onFocus = (e: FocusEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-reveal]");
      if (el && !el.classList.contains("is-in")) {
        el.classList.add("is-in");
        io.unobserve(el);
      }
    };
    document.addEventListener("focusin", onFocus);
    return () => {
      document.removeEventListener("focusin", onFocus);
      io.disconnect();
      window.removeEventListener("scrollend", sweep);
    };
  }, []);

  return null;
}
