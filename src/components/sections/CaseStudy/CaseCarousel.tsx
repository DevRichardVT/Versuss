"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play, VolumeOff, VolumeOn } from "@/components/ui/Icons";
import { posterSrc, videoSrc, type CaseVideo } from "@/content/case-videos";
import { useCarousel } from "@/hooks/useCarousel";
import { useSwipe } from "@/hooks/useSwipe";
import { pad2 } from "@/lib/format";
import styles from "./CaseCarousel.module.css";

type Props = { videos: CaseVideo[] };

/** Phones carousel of case videos: one plays at a time, with play/mute on the active phone. */
export default function CaseCarousel({ videos: caseVideos }: Props) {
  const n = caseVideos.length;
  const carousel = useCarousel(n);
  const { active, offset } = carousel;
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);

  // Only the active video may play: pause everything else whenever the slide changes.
  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (v && i !== active && !v.paused) v.pause();
    });
  }, [active]);

  const go = (i: number) => {
    setPlaying(false);
    carousel.go(i);
  };
  const swipe = useSwipe((dir) => go(active + dir));

  const togglePlay = () => {
    const v = videos.current[active];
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
    const v = videos.current[active];
    if (v) v.muted = next;
  };

  const current = caseVideos[active];

  return (
    <div
      className={styles.carousel}
      role="region"
      aria-roledescription="carrossel"
      aria-label="Vídeos do case Autotec"
      tabIndex={0}
      onKeyDown={(e) => {
        // Keyboard navigation also stops playback, like the buttons.
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") setPlaying(false);
        carousel.onKeyDown(e);
      }}
    >
      <div className={styles.stage} {...swipe}>
        {caseVideos.map((video, i) => {
          const off = offset(i);
          const abs = Math.abs(off);
          const isActive = off === 0;
          const hidden = abs > 2;
          return (
            <div
              key={video.slug}
              className={styles.phone}
              data-active={isActive || undefined}
              data-far={abs === 2 || undefined}
              style={{ "--off": off, "--abs": abs } as React.CSSProperties}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} de ${n}: ${video.title}`}
              aria-hidden={hidden || undefined}
              inert={hidden || undefined}
            >
              <div className={styles.screen}>
                <span className={styles.island} aria-hidden="true" />
                <video
                  ref={(el) => {
                    videos.current[i] = el;
                  }}
                  className={styles.video}
                  src={videoSrc(video.slug)}
                  poster={posterSrc(video.slug)}
                  preload="none"
                  playsInline
                  onPlay={() => isActive && setPlaying(true)}
                  onPause={() => isActive && setPlaying(false)}
                  onEnded={() => isActive && setPlaying(false)}
                  aria-label={video.title}
                />
                <span className={styles.screenTitle} aria-hidden="true">
                  {video.title}
                </span>

                {isActive ? (
                  <>
                    <button
                      type="button"
                      className={styles.playBtn}
                      data-playing={playing || undefined}
                      onClick={togglePlay}
                      aria-label={playing ? `Pausar ${video.title}` : `Reproduzir ${video.title}`}
                    >
                      {playing ? <Pause /> : <Play />}
                    </button>
                    <button
                      type="button"
                      className={styles.muteBtn}
                      onClick={toggleMute}
                      aria-label="Som do vídeo"
                      aria-pressed={!muted}
                    >
                      {muted ? <VolumeOff /> : <VolumeOn />}
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    className={styles.selectBtn}
                    onClick={() => go(i)}
                    aria-label={`Ver vídeo: ${video.title}`}
                    tabIndex={-1}
                  >
                    <span className={styles.ghostPlay} aria-hidden="true">
                      <Play />
                    </span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className={styles.controls}>
        <button type="button" className={styles.navBtn} onClick={() => go(active - 1)} aria-label="Vídeo anterior">
          <ArrowLeft />
        </button>

        <div className={styles.info} aria-live="polite" aria-atomic="true">
          <p className={styles.counter}>
            <span className="sr-only">Vídeo </span>
            {pad2(active + 1)} / {pad2(n)}
          </p>
          <h3 className={styles.title}>{current.title}</h3>
          {current.caption ? <p className={styles.caption}>{current.caption}</p> : null}
        </div>

        <button type="button" className={styles.navBtn} onClick={() => go(active + 1)} aria-label="Próximo vídeo">
          <ArrowRight />
        </button>
      </div>

      <div className={styles.dots}>
        {caseVideos.map((video, i) => (
          <button
            key={video.slug}
            type="button"
            className={styles.dot}
            onClick={() => go(i)}
            aria-label={`Ir para o vídeo ${i + 1}: ${video.title}`}
            aria-current={i === active || undefined}
          />
        ))}
      </div>
    </div>
  );
}
