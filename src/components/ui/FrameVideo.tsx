"use client";

import { useEffect, useRef, useState } from "react";
import { videoSrc } from "@/content/case-videos";
import { objectY, titleOf, type Frame } from "@/content/frames";
import { Pause, Play } from "./Icons";
import styles from "./FrameVideo.module.css";

/** Connections where a decorative loop costs more than it adds. */
const SLOW_NETWORKS = new Set(["slow-2g", "2g", "3g"]);

type Props = {
  frame: Frame;
  /**
   * Seconds of muted loop to run in the frame once the page is idle (skipped for reduced motion,
   * Save-Data and slow connections). Leave out for a frame that only plays when clicked.
   */
  loop?: number;
};

type Mode = "still" | "loop" | "watch";

/**
 * Laid over a circled frame: clicking the frame plays its source video in place, with sound, from the
 * second the still was cut. An optional muted loop keeps the frame alive meanwhile, with its own pause.
 */
export default function FrameVideo({ frame, loop }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [mode, setMode] = useState<Mode>("still");
  const [paused, setPaused] = useState(true);
  const title = titleOf(frame.slug);

  useEffect(() => {
    if (!loop) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } })
      .connection;
    if (connection?.saveData || (connection?.effectiveType && SLOW_NETWORKS.has(connection.effectiveType))) return;

    let idle = 0;
    const start = () => {
      const v = ref.current;
      if (!v || v.getAttribute("src")) return;
      v.muted = true;
      v.src = `${videoSrc(frame.slug)}#t=${frame.t}`;
      v.play()
        .then(() => setMode((m) => (m === "still" ? "loop" : m)))
        .catch(() => {});
    };
    const later = () => {
      idle = window.requestIdleCallback
        ? window.requestIdleCallback(start, { timeout: 2500 })
        : window.setTimeout(start, 800);
    };
    if (document.readyState === "complete") later();
    else window.addEventListener("load", later, { once: true });
    return () => {
      window.removeEventListener("load", later);
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
    };
  }, [loop, frame.slug, frame.t]);

  // The loop only runs while the frame is on screen.
  useEffect(() => {
    const v = ref.current;
    if (!v || mode !== "loop") return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) v.pause();
      else if (v.dataset.held !== "1") v.play().catch(() => {});
    });
    io.observe(v);
    return () => io.disconnect();
  }, [mode]);

  const watch = () => {
    const v = ref.current;
    if (!v) return;
    if (mode === "watch") {
      if (v.paused) void v.play().catch(() => {});
      else v.pause();
      return;
    }
    if (!v.getAttribute("src")) v.src = videoSrc(frame.slug);
    v.currentTime = frame.t;
    v.muted = false;
    delete v.dataset.held;
    setMode("watch");
    void v.play().catch(() => setMode("still"));
  };

  const toggleLoop = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      delete v.dataset.held;
      void v.play().catch(() => {});
    } else {
      v.dataset.held = "1";
      v.pause();
    }
  };

  const playing = !paused;
  const label =
    mode === "watch" && playing ? `Pausar o vídeo ${title}` : `Assistir com som ao vídeo ${title}, a partir deste quadro`;

  return (
    <div className={styles.player} data-mode={mode} data-playing={playing || undefined}>
      <video
        ref={ref}
        className={styles.video}
        style={{ objectPosition: `50% ${objectY(frame)}` }}
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
        onEnded={() => setMode("still")}
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          if (mode === "loop" && loop && v.currentTime >= frame.t + loop) v.currentTime = frame.t;
        }}
      />
      <button type="button" className={styles.hit} onClick={watch} aria-label={label}>
        <span className={styles.badge} aria-hidden="true">
          {mode === "watch" && playing ? <Pause /> : <Play />}
        </span>
      </button>
      {mode === "loop" ? (
        <button
          type="button"
          className={styles.hold}
          onClick={toggleLoop}
          aria-label={playing ? "Pausar o vídeo em loop" : "Retomar o vídeo em loop"}
        >
          {playing ? <Pause /> : <Play />}
        </button>
      ) : null}
    </div>
  );
}
