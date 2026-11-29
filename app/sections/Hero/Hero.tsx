import Image from "next/image";
import Cta from "../../components/Cta";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="topo" className={styles.hero} data-field="hero">
      <div className={styles.media}>
        <Image
          src="/images/hero-captacao.webp"
          alt="Equipe da Versuss conferindo a câmera durante uma captação externa"
          fill
          preload
          sizes="100vw"
          className={styles.img}
        />
      </div>
      <span className={styles.rec} aria-hidden="true">
        <span className={styles.recDot} />
        REC <span className={styles.recTime}>00:00:12:48</span>
      </span>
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
