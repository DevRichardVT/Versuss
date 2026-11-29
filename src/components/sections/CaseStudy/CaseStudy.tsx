import Image from "next/image";
import Cta from "@/components/ui/Cta";
import { Check, Cross } from "@/components/ui/Pencil";
import { CASE_ID } from "@/config/site";
import { caseVideos } from "@/content/case-videos";
import type { FrameId } from "@/content/frames";
import s from "@/components/sections/section.module.css";
import CaseViewer from "./CaseViewer";
import styles from "./CaseStudy.module.css";

/** Cover still for each roll on the selector strip, in case-video order (rolls A to F). */
const covers: FrameId[] = ["a1", "b4", "c3", "d6", "e2", "f4"];

export default function CaseStudy() {
  return (
    <section id={CASE_ID} className={`${s.section} ${styles.case}`} aria-labelledby="case-titulo">
      <div className={`${s.wrap} ${styles.grid}`}>
        <div className={`${s.slip} ${styles.story}`} data-reveal>
          <Image
            src="/images/autotec-logo-bordo.png"
            alt="Autotec Centro Automotivo"
            width={2856}
            height={279}
            sizes="220px"
            className={styles.logo}
          />
          <h2 id="case-titulo" className={s.h2}>
            O perfil passou a mostrar <strong>o que o cliente já encontrava na oficina.</strong>
          </h2>
          <p className={s.body}>
            Quem conhecia a Autotec de perto via uma equipe preparada, tecnologia na oficina e uma estrutura pensada
            para receber bem. A Versuss levou essa experiência para o Instagram com{" "}
            <strong>conteúdo recorrente e produção audiovisual profissional.</strong>
          </p>
          <div className={s.action}>
            <Cta origin="case-autotec" />
          </div>
        </div>

        <dl className={styles.compare}>
          <div className={`${s.slip} ${styles.before}`} data-reveal>
            <dt>
              Antes
              <Cross className={styles.mark} />
            </dt>
            <dd>Publicações sem frequência definida e com baixo profissionalismo.</dd>
          </div>
          <div className={`${s.slip} ${styles.after}`} data-reveal>
            <dt>
              Depois
              <Check className={styles.mark} />
            </dt>
            <dd>Conteúdo recorrente que mostra a equipe, a estrutura e o trabalho da oficina.</dd>
          </div>
        </dl>

        <div className={styles.media} data-reveal>
          <CaseViewer videos={caseVideos} covers={covers} />
        </div>
      </div>
    </section>
  );
}
