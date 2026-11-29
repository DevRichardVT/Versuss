import type { ResponsiveSources } from "@/hooks/useDeferredVideo";

/** Opening loop: Autotec footage framed like the cover photo, with its own crop for narrow screens. */
export const heroLoop: ResponsiveSources = {
  wide: "/videos/hero-loop.mp4",
  narrow: "/videos/hero-loop-mobile.mp4",
  // Same breakpoint as the hero's mobile layout in Hero.module.css.
  narrowQuery: "(max-width: 860px)",
};
