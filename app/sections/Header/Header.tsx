"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { CASE_ID, WHATSAPP_URL } from "../../content";
import styles from "./Header.module.css";

/** Fixed top bar: open over the hero, then a compact translucent carbon bar once the page scrolls. */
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
        <Image src="/images/versuss-logo-linho.png" alt="" width={4424} height={920} sizes="180px" loading="eager" />
      </a>
      <nav className={styles.nav} aria-label="Principal">
        <a href={`#${CASE_ID}`} className={styles.link}>
          Ver case Autotec
        </a>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={styles.cta} data-cta="topo">
          Solicitar diagnóstico
          <span className="sr-only"> (abre o WhatsApp em uma nova aba)</span>
        </a>
      </nav>
    </header>
  );
}
