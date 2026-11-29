"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import Cta from "@/components/ui/Cta";
import { Line } from "@/components/ui/Pencil";
import { CASE_ID } from "@/config/site";
import styles from "./Header.module.css";

/** Slim top bar laid over the sheet; once the page scrolls it becomes a strip of film-base with a perforated edge. */
export default function Header() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      el.toggleAttribute("data-compact", window.scrollY > 24);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header ref={ref} className={styles.header}>
      <a href="#topo" className={styles.brand} aria-label="Versuss, início da página">
        <Image src="/images/versuss-logo-linho.png" alt="" width={4424} height={920} sizes="170px" loading="eager" />
      </a>
      <nav className={styles.nav} aria-label="Principal">
        <a href={`#${CASE_ID}`} className={styles.link}>
          Ver case Autotec
          <Line className={`${styles.under} pencil-hover`} />
        </a>
        <Cta origin="topo" tone="paper" size="small" />
      </nav>
    </header>
  );
}
