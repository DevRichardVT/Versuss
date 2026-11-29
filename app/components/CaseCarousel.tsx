"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { caseVideos, posterSrc, videoSrc } from "../content";
import { ArrowLeft, ArrowRight, Pause, Play, VolumeOff, VolumeOn } from "./Icons";
import styles from "./CaseCarousel.module.css";

const pad = (n: number) => String(n).padStart(2, "0");

export default function CaseCarousel() {
  const n = caseVideos.length;
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const swipe = useRef<{ x: number; moved: boolean } | null>(null);

  // Only the active video may play: pause everything else whenever the slide changes.
  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (v && i !== active && !v.paused) v.pause();
    });
  }, [active]);

  const go = (i: number) => {
    setPlaying(false);
    setActive(((i % n) + n) % n);
  };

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

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(active + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(active - 1);
    }
  };

  const onPointerDown = (e: PointerEvent) => {
    swipe.current = { x: e.clientX, moved: false };
  };
  const onPointerUp = (e: PointerEvent) => {
    const s = swipe.current;
    if (!s) return;
    const dx = e.clientX - s.x;
    if (Math.abs(dx) > 40) {
      s.moved = true;
      go(active + (dx < 0 ? 1 : -1));
    }
  };
  // A swipe must not also count as a tap on the phone under the finger.
  const onClickCapture = (e: React.MouseEvent) => {
    if (swipe.current?.moved) {
      e.stopPropagation();
      e.preventDefault();
    }
    swipe.current = null;
  };

  const current = caseVideos[active];

  return (
    <div
      className={styles.carousel}
      role="region"
      aria-roledescription="carrossel"
      aria-label="Vídeos do case Autotec"
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <div
        className={styles.stage}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onClickCapture={onClickCapture}
      >
        {caseVideos.map((video, i) => {
          let off = (i - active + n) % n;
          if (off > n / 2) off -= n;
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
                      aria-label={muted ? "Ativar som" : "Desativar som"}
                      aria-pressed={muted}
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
            {pad(active + 1)} / {pad(n)}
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
