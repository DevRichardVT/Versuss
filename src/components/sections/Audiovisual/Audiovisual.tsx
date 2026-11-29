import Image from "next/image";
import { CropMarks } from "@/components/ui/Pencil";
import { AUTOTEC_INSTAGRAM } from "@/config/site";
import { publicComments } from "@/content/comments";
import { frames, type FrameId } from "@/content/frames";
import s from "@/components/sections/section.module.css";
import Comments from "./Comments";
import styles from "./Audiovisual.module.css";

// Each benefit is shown on a work print: a frame from the sheet enlarged with its rebate, marked for cropping.
const prints: { id: FrameId; text: string }[] = [
  { id: "c5", text: "Audiovisual profissional" },
  { id: "c3", text: "Valorize seus produtos e serviços" },
  { id: "a1", text: "Gere autoridade, reconhecimento e credibilidade" },
];

export default function Audiovisual() {
  return (
    <section className={`${s.section} ${styles.av}`} aria-labelledby="av-titulo">
      <div className={`${s.wrap} ${styles.top}`}>
        <div className={`${s.slip} ${styles.lead}`} data-reveal>
          <h2 id="av-titulo" className={`${s.h2} ${styles.word}`}>
            Audiovisual
          </h2>
          <p className={styles.text}>
            Com conteúdo publicado com frequência, mais pessoas conhecem seu trabalho e passam a reconhecer sua empresa
            como <strong>referência no que faz</strong>.
          </p>
        </div>

        <ul className={styles.prints}>
          {prints.map((p) => (
            <li key={p.id} className={styles.print} data-reveal>
              <div className={styles.paper}>
                <div className={styles.photo}>
                  <Image
                    src={`/frames/${p.id}-print.webp`}
                    alt={frames[p.id].alt}
                    width={720}
                    height={480}
                    unoptimized
                    className={styles.img}
                  />
                  <CropMarks className={styles.crop} />
                </div>
                <span className={styles.edge} aria-hidden="true">
                  <i />
                  {p.id.toUpperCase()} · VERSUSS 400
                </span>
              </div>
              <h3 className={styles.caption}>{p.text}</h3>
            </li>
          ))}
        </ul>
      </div>

      <Comments comments={publicComments} sourceUrl={AUTOTEC_INSTAGRAM} />
    </section>
  );
}
