// Grease-pencil marks: hand-drawn SVG strokes (never CSS circles). Each path uses pathLength=1 so CSS can
// draw it on with stroke-dashoffset; the shared #grease filter roughens the edge like wax on paper.
import type { CSSProperties } from "react";

type Tone = "red" | "blue";
type Base = { className?: string; tone?: Tone; style?: CSSProperties };

// Loops with a slight spiral and an overshoot where the hand closes the ring.
const RINGS = {
  frame: {
    box: "0 0 180 130",
    d: [
      "M57.1 11.9C60.7 11.1 71.3 7.9 78.6 6.9C85.9 5.8 93.8 5.2 101 5.8C108.2 6.4 115.7 8.1 122 10.3C128.2 12.6 133.7 16.1 138.7 19.3C143.8 22.5 148 26.1 152.4 29.7C156.8 33.3 161.5 36.8 165.2 40.9C168.9 45 172.9 49.6 174.7 54.5C176.4 59.3 176.8 65 175.6 70C174.4 75.1 170.9 80.3 167.3 84.8C163.7 89.3 158.8 93.4 153.9 97.2C149.1 101.1 144 104.7 138.3 107.7C132.6 110.8 126.4 113.7 119.9 115.6C113.5 117.6 106.3 118.8 99.4 119.4C92.5 120.1 85.5 119.9 78.6 119.6C71.7 119.3 64.7 118.7 57.9 117.6C51.1 116.4 43.7 115 37.7 112.5C31.6 110 25.6 106.5 21.7 102.4C17.7 98.4 15.4 93.2 14 88.4C12.6 83.6 13.1 78.4 13.3 73.7C13.4 68.9 14 64.4 14.9 59.7C15.7 55.1 16.4 50.3 18.4 45.7C20.5 41.1 23.3 36.3 27.3 32.3C31.3 28.2 36.8 24.5 42.5 21.5C48.2 18.5 54.8 16.1 61.3 14.1C67.9 12.1 74.8 10.4 81.8 9.6C88.7 8.8 99.5 9.3 103 9.2",
      "M133.2 19.1C136.1 20.6 145.5 24.4 150.9 27.8C156.3 31.3 162 35.5 165.6 40.1C169.3 44.7 171.7 50.3 172.8 55.5C173.9 60.7 173.2 66.3 172.2 71.4C171.2 76.5 169.2 81.4 166.8 86.1C164.4 90.8 161.5 95.4 157.8 99.4C154 103.5 149.3 107.3 144.1 110.2C138.9 113.2 132.6 115.4 126.6 117.3C120.5 119.1 114.1 120.3 107.6 121.4C101.1 122.5 94.5 123.6 87.6 123.9C80.6 124.2 73 124.3 66.1 123C59.2 121.7 51.9 119.2 46.2 116C40.4 112.8 35.6 108.1 31.7 103.7C27.8 99.3 25.3 94.3 22.8 89.7C20.2 85 18.1 80.5 16.3 75.7C14.5 71 12.6 66.2 12.1 61.3C11.6 56.4 11.8 51.1 13.4 46.4C14.9 41.7 17.8 37 21.2 32.8C24.6 28.6 28.9 24.8 33.6 21.3C38.3 17.8 43.5 14.5 49.3 12C55.1 9.6 61.8 7.4 68.5 6.6C75.1 5.8 82.6 6.1 89.2 7.1C95.9 8 102.4 10.3 108.5 12.4C114.5 14.4 120 16.8 125.7 19.2C131.5 21.6 137.4 23.8 142.8 26.8C148.3 29.8 155.8 35.4 158.4 37.2",
    ],
  },
  round: {
    box: "0 0 100 100",
    d: [
      "M29.2 12.3C31 11.6 36.4 8.7 40.2 8C44 7.2 48.2 7.2 51.9 7.7C55.7 8.3 59.4 9.9 62.8 11.3C66.1 12.8 69.1 14.8 72.2 16.6C75.3 18.4 78.4 20.2 81.3 22.4C84.2 24.7 87.4 27.1 89.6 30.1C91.7 33.1 93.6 36.8 94.3 40.4C95.1 44 94.8 48 94.2 51.7C93.6 55.3 92.2 58.9 90.8 62.2C89.3 65.5 87.6 68.8 85.5 71.7C83.4 74.7 81 77.5 78.2 79.8C75.4 82.1 72.1 84 68.8 85.5C65.5 87 61.9 87.8 58.3 88.6C54.8 89.4 51.2 90 47.5 90.3C43.8 90.5 39.7 90.8 36 90C32.3 89.3 28.3 88 25.3 85.9C22.2 83.9 19.5 80.7 17.5 77.7C15.5 74.7 14.5 71 13.3 67.7C12.2 64.4 11.5 61.2 10.8 57.9C10.1 54.6 9.3 51.3 9.2 47.8C9.1 44.4 9.3 40.8 10.2 37.4C11.2 34.1 12.9 30.7 15 27.8C17 24.9 19.7 22.2 22.4 19.9C25.2 17.5 28.2 15.3 31.5 13.6C34.8 12 38.4 10.5 42.1 10C45.7 9.4 51.3 10.2 53.2 10.3",
      "M87.1 24.4C87.9 26.1 91 31.2 92 34.8C93 38.4 93.2 42.5 93.2 46.2C93.2 50 92.7 53.7 92 57.3C91.2 61 90.2 64.6 88.6 67.9C87 71.2 84.9 74.3 82.5 77C80.1 79.6 77.2 81.8 74.2 83.8C71.3 85.8 68.2 87.3 65 88.8C61.8 90.3 58.6 91.8 55.1 92.8C51.6 93.8 47.8 94.7 44.1 94.6C40.5 94.5 36.5 93.6 33.2 92C29.9 90.4 26.9 87.6 24.4 85C21.9 82.3 20.1 79 18.3 76C16.4 72.9 14.9 69.9 13.5 66.7C12.1 63.5 10.6 60.3 9.8 56.9C9 53.5 8.5 49.8 8.7 46.2C8.9 42.7 9.7 39 10.9 35.7C12.1 32.3 13.8 29 15.7 26C17.6 22.9 19.8 19.9 22.4 17.4C24.9 14.9 28 12.4 31.2 10.9C34.4 9.4 38.2 8.5 41.7 8.3C45.1 8.1 48.8 8.9 52.1 9.6C55.4 10.3 58.5 11.5 61.7 12.5C64.8 13.5 67.9 14.4 71 15.8C74.1 17.3 77.5 18.7 80.2 20.9C82.9 23.2 85.5 26.1 87.2 29.2C88.9 32.3 89.9 37.9 90.4 39.6",
    ],
  },
  pill: {
    box: "0 0 320 100",
    d: [
      "M106.1 12C112.6 11.3 132.1 9.1 145.4 8.3C158.6 7.5 172.6 7 185.6 7.2C198.7 7.5 212.2 8.2 223.7 9.6C235.2 11 245.8 13.1 254.9 15.4C263.9 17.7 271.2 20.4 278.2 23.1C285.2 25.9 291.6 28.7 296.9 31.7C302.3 34.8 307.9 38 310.4 41.5C312.9 45 314.1 48.9 312.1 52.6C310.1 56.2 304.7 60.1 298.3 63.5C291.8 66.9 282.5 70 273.3 72.9C264.2 75.7 253.9 78.3 243.2 80.5C232.5 82.8 221 84.9 209.1 86.5C197.1 88 184.1 89.2 171.6 89.8C159 90.4 146 90.4 133.6 90.1C121.2 89.9 109.1 89.2 97.3 88.2C85.5 87.3 73.5 86.1 63 84.3C52.6 82.6 42 80.3 34.7 77.6C27.3 74.9 21.9 71.5 18.9 68.1C16 64.7 16.3 61 17 57.4C17.7 53.9 20.3 50.5 23.1 47.1C25.8 43.7 28.8 40.3 33.5 37C38.2 33.7 43.7 30.2 51.3 27.2C58.8 24.2 68.5 21.4 78.9 19.1C89.3 16.8 101.5 14.9 113.5 13.5C125.4 12 138.3 10.9 150.8 10.3C163.4 9.7 182.5 9.8 188.9 9.7",
    ],
  },
} as const;

type Shape = keyof typeof RINGS;

/** One hand-drawn loop. `variant` picks a second hand so two rings never look stamped. */
export function Ring({
  shape = "frame",
  variant = 0,
  tone = "red",
  stretch,
  className,
  style,
}: Base & { shape?: Shape; variant?: 0 | 1; /** Fill the box instead of keeping the loop's proportions. */ stretch?: boolean }) {
  const ring = RINGS[shape];
  return (
    <svg
      className={`pencil ${className ?? ""}`}
      data-tone={tone}
      viewBox={ring.box}
      preserveAspectRatio={stretch ? "none" : undefined}
      aria-hidden="true"
      style={style}
    >
      <path d={ring.d[Math.min(variant, ring.d.length - 1)]} pathLength={1} />
    </svg>
  );
}

/** The brand symbol drawn by hand: a mahogany ring and a dusk ring overlapping. */
export function DoubleRing({ className, shape = "frame" }: { className?: string; shape?: Shape }) {
  return (
    <span className={`double-ring ${className ?? ""}`} aria-hidden="true">
      <Ring shape={shape} tone="red" />
      <Ring shape={shape} tone="blue" variant={1} />
    </span>
  );
}

export function Check({ className, tone = "red", style }: Base) {
  return (
    <svg className={`pencil ${className ?? ""}`} data-tone={tone} viewBox="0 0 64 48" aria-hidden="true" style={style}>
      <path d="M5 25C9 28 14 33 20 42C27 29 38 16 59 5" pathLength={1} />
    </svg>
  );
}

export function Cross({ className, tone = "red", style }: Base) {
  return (
    <svg className={`pencil ${className ?? ""}`} data-tone={tone} viewBox="0 0 56 56" aria-hidden="true" style={style}>
      <path d="M8 9C20 21 33 35 48 48M47 7C34 19 22 33 9 47" pathLength={1} />
    </svg>
  );
}

/** A wobbly line across a word: underline or strike-through, depending on where it sits. */
export function Line({ className, tone = "red", style }: Base) {
  return (
    <svg
      className={`pencil ${className ?? ""}`}
      data-tone={tone}
      viewBox="0 0 300 20"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={style}
    >
      <path d="M3 12C48 8 96 13 150 10C204 7 252 12 297 8" pathLength={1} />
    </svg>
  );
}

export function Arrow({ className, tone = "red", style }: Base) {
  return (
    <svg className={`pencil ${className ?? ""}`} data-tone={tone} viewBox="0 0 120 40" aria-hidden="true" style={style}>
      <path d="M4 26C30 20 62 17 112 18M96 6C102 11 108 15 113 18C107 22 100 28 94 33" pathLength={1} />
    </svg>
  );
}

/** Square brackets either side of a frame: an editor's "keep this one". */
export function Brackets({ className, tone = "blue", style }: Base) {
  return (
    <svg
      className={`pencil ${className ?? ""}`}
      data-tone={tone}
      viewBox="0 0 150 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={style}
    >
      <path d="M22 6C14 7 9 7 6 8C5 36 6 66 7 93C11 94 16 93 23 93M128 7C135 7 140 8 144 8C145 37 144 66 143 92C139 93 133 93 127 94" pathLength={1} />
    </svg>
  );
}

/** Crop marks at the four corners of an enlargement, as an editor marks a work print. */
export function CropMarks({ className, tone = "red", style }: Base) {
  return (
    <svg
      className={`pencil ${className ?? ""}`}
      data-tone={tone}
      viewBox="0 0 150 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={style}
    >
      <path
        d="M4 22C4 14 5 9 5 5C11 4 18 5 27 4M123 5C132 5 139 4 146 5C146 11 145 17 146 24M146 77C145 85 146 91 145 95C138 96 131 95 123 96M27 95C19 96 11 95 5 95C4 89 5 83 4 76"
        pathLength={1}
      />
    </svg>
  );
}

/** Shared SVG defs, rendered once per page: the wax-edge filter every pencil mark uses. */
export function PencilDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <filter id="grease" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="2.4" />
        </filter>
      </defs>
    </svg>
  );
}
