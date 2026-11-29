"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "@/components/ui/Icons";
import { useDeferredVideo, type ResponsiveSources } from "@/hooks/useDeferredVideo";
import { useRunningTimecode } from "@/hooks/useRunningTimecode";
import styles from "./Hero.module.css";

type Props = {
  /** Server-rendered cover image; stays visible until the loop plays and wherever it never loads. */
  cover: ReactNode;
  sources: ResponsiveSources;
};

/**
 * The hero's moving picture: the cover photo, a muted loop framed exactly like it (rings baked in) that
 * fades in over it, and the REC readout that runs while the loop plays.
 */
export default function HeroMedia({ cover, sources }: Props) {
  const { ref, playing, onPlaying } = useDeferredVideo(sources);
  const timecode = useRef<HTMLSpanElement>(null);
  const [paused, setPaused] = useState(false);
  const media = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const running = playing && !paused && visible;
  useRunningTimecode(timecode, running);
  useEffect(() => {
    const el = media.current;
    if (!el) return;
    // Off-screen frames are wasted decode and battery: pause the loop until the hero is back in view.
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const v = ref.current;
    if (!v || !playing) return;
    if (running) v.play().catch(() => {});
    else v.pause();
  }, [ref, playing, running]);

  return (
    <>
      <div ref={media} className={styles.media}>
        {cover}
        <video
          ref={ref}
          className={styles.video}
          data-playing={playing ? "" : undefined}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => {
            onPlaying();
            // A source swap restarts playback; keep a paused or off-screen loop paused.
            // Not `running`: on the first play `playing` is still false and would pause the loop it just started.
            if (paused || !visible) ref.current?.pause();
          }}
        />
      </div>
      <div className={styles.rec}>
        <span className={styles.recReadout} aria-hidden="true">
          <span className={styles.recDot} data-paused={!running || undefined} />
          REC{" "}
          <span ref={timecode} className={styles.recTime}>
            00:00:12:15
          </span>
        </span>
        {playing && (
          <button
            type="button"
            className={styles.recToggle}
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Reproduzir vídeo de fundo" : "Pausar vídeo de fundo"}
          >
            {paused ? <Play /> : <Pause />}
          </button>
        )}
      </div>
    </>
  );
}
