import Cta from "@/components/ui/Cta";
import s from "@/components/sections/section.module.css";
import styles from "./Closing.module.css";

export default function Closing() {
  return (
    <section className={`${s.section} ${styles.closing}`} data-field="light" aria-labelledby="final-titulo">
      <svg className={styles.rings} viewBox="0 0 1000 600" aria-hidden="true" preserveAspectRatio="xMidYMid slice" data-drift>
        <circle cx="420" cy="330" r="300" />
        <circle cx="580" cy="330" r="300" />
      </svg>
      <div className={styles.inner}>
        <h2 id="final-titulo" className={`${s.h2} ${styles.title}`} data-reveal>
          <span className={`${s.initial} ${s.h2Ink}`}>O</span> que sua empresa já faz bem{" "}
          <strong>e poderia mostrar melhor?</strong>
        </h2>
        <p className={styles.body} data-reveal>
          No diagnóstico, conversamos sobre o seu negócio, olhamos como ele aparece no digital e identificamos{" "}
          <strong>o que a comunicação pode mostrar melhor.</strong>
        </p>
        <div data-reveal>
          <Cta origin="fechamento" tone="dark" size="large" />
        </div>
      </div>
    </section>
  );
}
