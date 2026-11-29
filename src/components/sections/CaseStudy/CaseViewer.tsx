"use client";

import { useEffect, useRef, useState } from "react";
import { Cell, Strip } from "@/components/ui/Film";
import { ArrowLeft, ArrowRight, Pause, Play, VolumeOff, VolumeOn } from "@/components/ui/Icons";
import { Ring } from "@/components/ui/Pencil";
import { posterSrc, videoSrc, type CaseVideo } from "@/content/case-videos";
import { rollOf, type FrameId } from "@/content/frames";
import { useCarousel } from "@/hooks/useCarousel";
import { useSwipe } from "@/hooks/useSwipe";
import styles from "./CaseViewer.module.css";

type Props = {
  videos: CaseVideo[];
  /** One still per roll, shown on the selector strip (same order as `videos`). */
  covers: FrameId[];
};

/**
 * The six Autotec rolls: a viewer that plays the chosen one, and a strip where the chosen roll is circled.
 * Arrow keys, swipe, the arrow buttons and the strip all switch rolls; switching stops playback.
 */
export default function CaseViewer({ videos, covers }: Props) {
  const n = videos.length;
  const carousel = useCarousel(n);
  const { active } = carousel;
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  // A new roll loads paused, at its poster.
  useEffect(() => {
    video.current?.load();
  }, [active]);

  const go = (i: number) => {
    setPlaying(false);
    carousel.go(i);
  };
  const swipe = useSwipe((dir) => go(active + dir));

  const togglePlay = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      v.muted = muted;
      void v.play().catch(() => setPlaying(false));
    } else {
      v.pause();
    }
  };
  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    if (video.current) video.current.muted = next;
  };

  const current = videos[active];

  return (
    <div
      className={styles.viewer}
      role="region"
      aria-roledescription="carrossel"
      aria-label="Vídeos do case Autotec"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") setPlaying(false);
        carousel.onKeyDown(e);
      }}
    >
      <div className={styles.stage}>
        <div
          className={styles.reel}
          role="group"
          aria-roledescription="slide"
          aria-label={`${active + 1} de ${n}: ${current.title}`}
          {...swipe}
        >
          <div className={styles.screen}>
            <video
              ref={video}
              className={styles.video}
              src={videoSrc(current.slug)}
              poster={posterSrc(current.slug)}
              preload="none"
              playsInline
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onEnded={() => setPlaying(false)}
              aria-label={current.title}
            />
            <button
              type="button"
              className={styles.play}
              data-playing={playing || undefined}
              onClick={togglePlay}
              aria-label={playing ? `Pausar ${current.title}` : `Reproduzir ${current.title}`}
            >
              <span className={styles.playDisc}>{playing ? <Pause /> : <Play />}</span>
            </button>
            <button
              type="button"
              className={styles.mute}
              onClick={toggleMute}
              aria-label="Som do vídeo"
              aria-pressed={!muted}
            >
              {muted ? <VolumeOff /> : <VolumeOn />}
            </button>
          </div>
          <span className={styles.reelPrint} aria-hidden="true">
            ROLO {rollOf(current.slug)} · VERSUSS 400
          </span>
        </div>

        <div className={styles.side}>
          <div className={styles.info} aria-live="polite" aria-atomic="true">
            <p className="sr-only">
              Vídeo {active + 1} de {n}
            </p>
            <h3 className={styles.title}>{current.title}</h3>
            {current.caption ? <p className={styles.caption}>{current.caption}</p> : null}
          </div>
          <div className={styles.nav}>
            <button type="button" className={styles.navBtn} onClick={() => go(active - 1)} aria-label="Vídeo anterior">
              <ArrowLeft />
            </button>
            <span className={styles.counter} aria-hidden="true">
              {active + 1}/{n}
            </span>
            <button type="button" className={styles.navBtn} onClick={() => go(active + 1)} aria-label="Próximo vídeo">
              <ArrowRight />
            </button>
          </div>
          <div className={styles.rolls}>
            <Strip className={styles.strip}>
              {videos.map((v, i) => (
                <Cell key={v.slug} id={covers[i]} className={styles.rollCell} color={i === active}>
                  <button
                    type="button"
                    className={styles.pick}
                    onClick={() => go(i)}
                    aria-label={`Ir para o vídeo ${i + 1}: ${v.title}`}
                    aria-current={i === active || undefined}
                  />
                  <span className={styles.rollName} aria-hidden="true">
                    {v.title}
                  </span>
                  {i === active ? <Ring key={active} tone="red" className={`${styles.pickRing} draw-on-load`} /> : null}
                </Cell>
              ))}
            </Strip>
          </div>
        </div>
      </div>
    </div>
  );
}
