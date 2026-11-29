"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./Loupe.module.css";

const ZOOM = 2.2;

type Props = {
  /** The real, interactive sheet. */
  children: ReactNode;
  /** A static copy of the same sheet, laid out identically; it is what the glass magnifies. */
  lens: ReactNode;
  className?: string;
};

/**
 * A loupe ring that follows a mouse over the sheet and magnifies the frames under it.
 * Mouse only (touch and pen keep the plain sheet), off under reduced motion.
 * Moves by transform alone: the copy is sized once per resize, never re-laid out per move.
 */
export default function Loupe({ children, lens, className }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const glass = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const h = host.current;
    const g = glass.current;
    const c = copy.current;
    if (!h || !g || !c) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");

    let rect = h.getBoundingClientRect();
    let stale = false;
    let radius = g.offsetWidth / 2;
    let x = 0;
    let y = 0;
    let frame = 0;

    const size = () => {
      rect = h.getBoundingClientRect();
      radius = g.offsetWidth / 2;
      c.style.width = `${rect.width}px`;
      c.style.height = `${rect.height}px`;
    };
    const paint = () => {
      frame = 0;
      g.style.transform = `translate3d(${x - radius}px, ${y - radius}px, 0)`;
      c.style.transform = `translate3d(${radius - x * ZOOM}px, ${radius - y * ZOOM}px, 0) scale(${ZOOM})`;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !fine.matches || still.matches) return;
      if (stale) {
        rect = h.getBoundingClientRect();
        stale = false;
      }
      x = e.clientX - rect.left;
      y = e.clientY - rect.top;
      h.dataset.loupe = "on";
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const hide = () => {
      delete h.dataset.loupe;
    };
    // The page moved under a still pointer: hide until the next move re-measures.
    const onScroll = () => {
      stale = true;
      hide();
    };

    const ro = new ResizeObserver(size);
    ro.observe(h);
    h.addEventListener("pointermove", move);
    h.addEventListener("pointerleave", hide);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      h.removeEventListener("pointermove", move);
      h.removeEventListener("pointerleave", hide);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={host} className={`${styles.host} ${className ?? ""}`}>
      {children}
      <div ref={glass} className={styles.glass} aria-hidden="true" inert>
        <div ref={copy} className={styles.copy}>
          {lens}
        </div>
      </div>
    </div>
  );
}
