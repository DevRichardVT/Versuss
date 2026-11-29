import Image from "next/image";
import Cta from "@/components/ui/Cta";
import { methodSteps } from "@/content/method";
import s from "@/components/sections/section.module.css";
import styles from "./Method.module.css";

// Arrowheads on the dotted ring, between the steps (x, y, rotation in the 100×100 viewBox).
const arrows = [
  [75.46, 24.54, 45],
  [75.46, 75.46, 135],
  [24.54, 75.46, 225],
  [24.54, 24.54, 315],
];

export default function Method() {
  return (
    <section className={s.section} data-field="dark" aria-labelledby="como-titulo">
      <div className={`${s.wrap} ${s.split}`}>
        <div className={s.copy}>
          <h2 id="como-titulo" className={s.h2} data-reveal>
            Uma equipe para <strong>orientar e conduzir</strong> a sua comunicação
          </h2>
          <p className={s.body} data-reveal>
            Você quer investir na comunicação da sua empresa, mas as propostas que encontra parecem servir para
            qualquer negócio. Como saber o que vale a pena comunicar para valorizar sua entrega e gerar oportunidades?
          </p>
          <p className={s.body} data-reveal>
            A Versuss entende como sua empresa trabalha e onde ela quer chegar. A partir daí, recomendamos o que
            comunicar, por quê e como mostrar seus diferenciais.{" "}
            <strong>E conduzimos o trabalho da estratégia à publicação.</strong>
          </p>
          <div data-reveal>
            <Cta origin="metodo" />
          </div>
        </div>

        <div className={styles.orbit}>
          <svg className={styles.ring} viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="36" />
            {arrows.map(([x, y, r]) => (
              <path key={r} d="M-1.3,-1.8 L1.1,0 L-1.3,1.8" transform={`translate(${x} ${y}) rotate(${r})`} />
            ))}
          </svg>
          <div className={styles.hub} data-reveal="pop">
            <Image src="/images/versuss-wordmark-linho.png" alt="Versuss" width={900} height={149} sizes="140px" />
            <span>da estratégia à publicação</span>
          </div>
          <ol className={styles.steps}>
            {methodSteps.map((step) => (
              <li key={step.n} className={styles.step} data-tone={step.tone} data-reveal="pop">
                <span className={styles.num}>{step.n}</span>
                <div className={styles.text}>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
