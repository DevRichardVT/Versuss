import Image from "next/image";
import Cta from "@/components/ui/Cta";
import { heroLoop } from "@/content/hero";
import styles from "./Hero.module.css";
import HeroMedia from "./HeroMedia";

export default function Hero() {
  return (
    <section id="topo" className={styles.hero} data-field="hero">
      <HeroMedia
        sources={heroLoop}
        cover={
          <Image
            src="/images/hero-captacao.webp"
            alt="Equipe da Versuss conferindo a câmera durante uma captação externa"
            fill
            preload
            sizes="100vw"
            className={styles.img}
          />
        }
      />
      <span className={`${styles.mark} ${styles.tl}`} aria-hidden="true" />
      <span className={`${styles.mark} ${styles.tr}`} aria-hidden="true" />
      <span className={`${styles.mark} ${styles.bl}`} aria-hidden="true" />
      <span className={`${styles.mark} ${styles.br}`} aria-hidden="true" />

      <div className={styles.inner}>
        <div className={styles.copy}>
          <h1 className={styles.title}>
            Sua presença digital mostra a <strong>qualidade</strong> que sua empresa entrega?
          </h1>
          <p className={styles.lede}>
            A Versuss pensa, produz e conduz a presença digital da sua empresa para mostrar a qualidade que ela já
            entrega.
          </p>
          <Cta origin="abertura" />
        </div>
      </div>
    </section>
  );
}
