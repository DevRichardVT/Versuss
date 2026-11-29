import Cta from "@/components/ui/Cta";
import { Cell, Strip } from "@/components/ui/Film";
import { DoubleRing } from "@/components/ui/Pencil";
import type { FrameId } from "@/content/frames";
import s from "@/components/sections/section.module.css";
import styles from "./Closing.module.css";

// The last strip: Autotec frames, then the page's only unexposed frame, circled twice: the reader's. The roll ends there.
const roll: (FrameId | null)[] = ["e5", "d7", "c3", "a2", "f1", null];

export default function Closing() {
  return (
    <section className={`${s.section} ${styles.closing}`} aria-labelledby="final-titulo">
      <div className={styles.roll} data-reveal>
        <Strip className={styles.strip}>
          {roll.map((id, i) =>
            i === 5 ? (
              <Cell key={i} className={styles.yours}>
                <span className={`hand ${styles.note}`} aria-hidden="true">
                  o seu
                </span>
                <DoubleRing className={styles.rings} />
              </Cell>
            ) : (
              <Cell key={i} id={id ?? undefined} />
            ),
          )}
        </Strip>
      </div>

      <div className={s.wrap}>
        <div className={`${s.slip} ${styles.slip}`} data-reveal>
          <h2 id="final-titulo" className={`${s.h2} ${styles.title}`}>
            O que sua empresa já faz bem <strong>e poderia mostrar melhor?</strong>
          </h2>
          <p className={`${s.body} ${styles.body}`}>
            No diagnóstico, conversamos sobre o seu negócio, olhamos como ele aparece no digital e identificamos{" "}
            <strong>o que a comunicação pode mostrar melhor.</strong>
          </p>
          <div className={s.action}>
            <Cta origin="fechamento" size="large" />
          </div>
        </div>
      </div>
    </section>
  );
}
