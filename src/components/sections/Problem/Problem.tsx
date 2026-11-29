import { Cell, Strip } from "@/components/ui/Film";
import { Brackets, Cross, Ring } from "@/components/ui/Pencil";
import type { FrameId } from "@/content/frames";
import s from "@/components/sections/section.module.css";
import styles from "./Problem.module.css";

/** What a customer does before contacting a business, written in pencil on an unexposed roll. */
const journey = ["Abre o perfil", "Vê os conteúdos", "Lê as avaliações"];

/**
 * The unedited roll: real outtakes from the Autotec videos (blurred, badly framed, underexposed).
 * Rejected takes are crossed out, one is bracketed as a keeper, and the customer's journey is
 * written over darkened frames.
 */
const ROLL: { id: FrameId; mark?: "x" | "keep"; step?: number; verdict?: boolean }[] = [
  { id: "d9", mark: "x" },
  { id: "b5", step: 0 },
  { id: "c8", mark: "x" },
  { id: "a5", step: 1 },
  { id: "b7", mark: "keep" },
  { id: "c7", step: 2 },
  { id: "b6", mark: "x" },
  { id: "e8", verdict: true },
  { id: "a6" },
];

export default function Problem() {
  return (
    <section className={`${s.section} ${styles.problem}`} aria-labelledby="problema-titulo">
      <div className={styles.roll} data-reveal>
        <ol className="sr-only" aria-label="Antes de falar com a empresa, o cliente">
          {journey.map((step) => (
            <li key={step}>{step}</li>
          ))}
          <li>Forma uma opinião que influencia a decisão de compra</li>
        </ol>
        <Strip className={styles.strip}>
          {ROLL.map(({ id, mark, step, verdict }) => (
            <Cell key={id} id={id} className={`${styles.cell} ${step !== undefined || verdict ? styles.dim : ""}`}>
              {mark === "x" ? <Cross className={styles.cross} /> : null}
              {mark === "keep" ? <Brackets className={styles.keep} /> : null}
              {step !== undefined ? (
                <span className={styles.note} aria-hidden="true">
                  <span className={styles.num}>
                    {step + 1}
                    <Ring shape="round" variant={step % 2 === 0 ? 0 : 1} tone="blue" className={styles.numRing} />
                  </span>
                  <span className="hand">{journey[step].toLowerCase()}</span>
                </span>
              ) : null}
              {verdict ? (
                <span className={`hand ${styles.verdict}`} aria-hidden="true">
                  forma uma opinião
                </span>
              ) : null}
            </Cell>
          ))}
        </Strip>
      </div>

      <div className={s.wrap}>
        <div className={`${s.slip} ${styles.slip}`} data-reveal>
          <h2 id="problema-titulo" className={`${s.h2} ${styles.title}`}>
            A qualidade que seu cliente vive <strong>também precisa aparecer no digital.</strong>
          </h2>
          <div className={styles.text}>
            <p className={s.body}>
              Antes de comprar ou contratar, muita gente abre o perfil da empresa, vê os conteúdos e lê as avaliações.
            </p>
            <p className={styles.callout}>
              É ali que começa a formar uma opinião sobre{" "}
              <strong className={styles.marked}>a qualidade do trabalho e a confiança</strong>{" "}
              que a empresa transmite.
            </p>
            <p className={s.body}>
              Se o que aparece no digital transmite menos qualidade do que a empresa entrega na prática, o cliente pode
              ficar em dúvida e escolher outra opção antes mesmo de falar com você.{" "}
              <strong>Por isso, mostrar como sua empresa trabalha faz parte da decisão de compra.</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
