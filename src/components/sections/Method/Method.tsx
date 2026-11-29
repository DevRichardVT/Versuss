import Cta from "@/components/ui/Cta";
import { methodSteps } from "@/content/method";
import s from "@/components/sections/section.module.css";
import Acts from "./Acts";
import styles from "./Method.module.css";

export default function Method() {
  return (
    <section className={`${s.section} ${styles.method}`} aria-labelledby="como-titulo">
      <div className={`${s.wrap} ${styles.grid}`}>
        <div className={styles.introCol}>
          <div className={`${s.slip} ${styles.intro}`} data-reveal>
            <h2 id="como-titulo" className={s.h2}>
              Uma equipe para <strong>orientar e conduzir</strong> a sua comunicação
            </h2>
            <p className={s.body}>
              Você quer investir na comunicação da sua empresa, mas as propostas que encontra parecem servir para
              qualquer negócio. Como saber o que vale a pena comunicar para valorizar sua entrega e gerar
              oportunidades?
            </p>
            <p className={s.body}>
              A Versuss entende como sua empresa trabalha e onde ela quer chegar. A partir daí, recomendamos o que
              comunicar, por quê e como mostrar seus diferenciais.{" "}
              <strong>E conduzimos o trabalho da estratégia à publicação.</strong>
            </p>
            <div className={s.action}>
              <Cta origin="metodo" />
            </div>
          </div>
        </div>

        <div className={`${s.slip} ${styles.programme}`} data-reveal>
          <p className={`hand ${styles.margin}`} aria-hidden="true">
            da estratégia à publicação
          </p>
          <Acts steps={methodSteps} />
        </div>
      </div>
    </section>
  );
}
