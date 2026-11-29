"use client";

import { useEffect, useRef } from "react";
import { Line } from "@/components/ui/Pencil";
import type { methodSteps } from "@/content/method";
import styles from "./Method.module.css";

type Props = { steps: typeof methodSteps };

/**
 * The four acts of the programme. An act counts as passed once it rises above the upper 40% of the
 * viewport; passed acts are struck through in pencil (and un-struck when scrolled back below).
 */
export default function Acts({ steps }: Props) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const passed = e.isIntersecting || e.boundingClientRect.bottom < 0;
          (e.target as HTMLElement).toggleAttribute("data-passed", passed);
        }
      },
      { rootMargin: "0px 0px -60% 0px" },
    );
    for (const item of Array.from(list.children)) io.observe(item);
    return () => io.disconnect();
  }, []);

  return (
    <ol ref={ref} className={styles.acts}>
      {steps.map((step) => (
        <li key={step.n} className={styles.act}>
          <span className={styles.num} aria-hidden="true">
            {step.n}
          </span>
          <h3 className={styles.actTitle}>
            {step.title}
            <Line className={`${styles.strike} pencil-hover`} />
          </h3>
          <p className={styles.actText}>{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
