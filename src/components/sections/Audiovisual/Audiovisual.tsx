import Image from "next/image";
import { AUTOTEC_INSTAGRAM } from "@/config/site";
import { publicComments } from "@/content/comments";
import Comments from "./Comments";
import styles from "./Audiovisual.module.css";

const benefits = [
  { n: "01", text: "Audiovisual profissional", className: styles.b1 },
  { n: "02", text: "Valorize seus produtos e serviços", className: styles.b2 },
  { n: "03", text: "Gere autoridade, reconhecimento e credibilidade", className: styles.b3 },
];

export default function Audiovisual() {
  return (
    <section className={styles.av} data-field="light" aria-labelledby="av-titulo">
      <div className={styles.bg} aria-hidden="true">
        <Image src="/images/fundo-captacao.webp" alt="" fill sizes="100vw" className={styles.bgImg} data-drift />
      </div>
      <div className={styles.grid}>
        <h2 id="av-titulo" className={styles.word} data-reveal>
          Audiovisual
        </h2>
        <div className={styles.lens} data-drift>
          <Image
            src="/images/objetiva-tamron-recorte.webp"
            alt="Objetiva Tamron com dois filtros"
            width={515}
            height={1123}
            sizes="(max-width: 560px) 34vw, 300px"
          />
        </div>

        <div className={styles.mid}>
          <ul className={styles.bubbles}>
            {benefits.map((b) => (
              <li key={b.n} className={b.className} data-reveal="pop">
                <span>{b.n}</span>
                {b.text}
              </li>
            ))}
          </ul>
          <p className={styles.text} data-reveal>
            Com conteúdo publicado com frequência, mais pessoas conhecem seu trabalho e passam a reconhecer sua empresa
            como <strong>referência no que faz</strong>.
          </p>
        </div>

        <Comments comments={publicComments} sourceUrl={AUTOTEC_INSTAGRAM} />
      </div>
    </section>
  );
}
