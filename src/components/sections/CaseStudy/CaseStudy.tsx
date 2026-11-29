import Image from "next/image";
import CaseCarousel from "./CaseCarousel";
import Cta from "@/components/ui/Cta";
import { CASE_ID } from "@/config/site";
import { caseVideos } from "@/content/case-videos";
import s from "@/components/sections/section.module.css";
import styles from "./CaseStudy.module.css";

export default function CaseStudy() {
  return (
    <section id={CASE_ID} className={`${s.section} ${styles.case}`} data-field="light" aria-labelledby="case-titulo">
      <div className={`${s.wrap} ${styles.split}`}>
        <div className={s.copy}>
          <div className={styles.logo} data-reveal>
            <Image src="/images/autotec-logo-bordo.png" alt="Autotec Centro Automotivo" width={2856} height={279} sizes="240px" />
          </div>
          <h2 id="case-titulo" className={`${s.h2} ${s.h2Ink}`} data-reveal>
            <span className={s.initial}>O</span> perfil passou a mostrar{" "}
            <strong>o que o cliente já encontrava na oficina.</strong>
          </h2>
          <p className={s.body} data-reveal>
            Quem conhecia a Autotec de perto via uma equipe preparada, tecnologia na oficina e uma estrutura pensada
            para receber bem. A Versuss levou essa experiência para o Instagram com{" "}
            <strong>conteúdo recorrente e produção audiovisual profissional.</strong>
          </p>
          <dl className={styles.beforeAfter} data-reveal>
            <div>
              <dt className={styles.before}>Antes</dt>
              <dd>Publicações sem frequência definida e com baixo profissionalismo.</dd>
            </div>
            <div>
              <dt className={styles.after}>Depois</dt>
              <dd>Conteúdo recorrente que mostra a equipe, a estrutura e o trabalho da oficina.</dd>
            </div>
          </dl>
          <div data-reveal>
            <Cta origin="case-autotec" tone="dark" />
          </div>
        </div>

        <div className={styles.media} data-reveal>
          <CaseCarousel videos={caseVideos} />
        </div>
      </div>
    </section>
  );
}
