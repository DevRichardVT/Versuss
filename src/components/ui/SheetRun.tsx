"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./SheetRun.module.css";

/**
 * Carries the contact sheet through the middle of the page: sprocket rails down both sides, a faint
 * frame register (12 columns, rows at the frame pitch) that slips snap to, and edge-print numerals
 * that continue the page's running frame count (CSS counter `frame`) one per row.
 * The numerals are rendered only for rows that exist, so the count after the run stays honest.
 */
export default function SheetRun({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [rows, setRows] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const pitch = parseFloat(getComputedStyle(el).getPropertyValue("--pitch")) || 208;
      setRows(Math.floor(el.offsetHeight / pitch));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} className={styles.run}>
      <div className={styles.register} aria-hidden="true" />
      <div className={`${styles.rail} ${styles.left}`} aria-hidden="true">
        {Array.from({ length: rows }, (_, k) => (
          <span key={k} className={styles.num} style={{ top: `calc(${k} * var(--pitch))` }} />
        ))}
      </div>
      <div className={`${styles.rail} ${styles.right}`} aria-hidden="true">
        {Array.from({ length: Math.ceil(rows / 3) }, (_, k) => (
          <span key={k} className={styles.brand} style={{ top: `calc(${k * 3 + 1} * var(--pitch))` }}>
            VERSUSS 400
          </span>
        ))}
      </div>
      {children}
    </div>
  );
}
