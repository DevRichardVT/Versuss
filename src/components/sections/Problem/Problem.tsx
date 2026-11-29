import Image from "next/image";
import { GoogleGlyph, InstagramGlyph, Star } from "@/components/ui/Icons";
import { caseVideos, posterSrc } from "@/content/case-videos";
import s from "@/components/sections/section.module.css";
import styles from "./Problem.module.css";

export default function Problem() {
  return (
    <section className={s.section} data-field="light" aria-labelledby="problema-titulo">
      <div className={`${s.wrap} ${s.split}`}>
        <div className={s.copy}>
          <h2 id="problema-titulo" className={`${s.h2} ${s.h2Ink}`} data-reveal>
            <span className={s.initial}>A</span> qualidade que seu cliente vive{" "}
            <strong>também precisa aparecer no digital.</strong>
          </h2>
          <p className={s.body} data-reveal>
            Antes de comprar ou contratar, muita gente abre o perfil da empresa, vê os conteúdos e lê as avaliações.
          </p>
          <p className={styles.callout} data-reveal>
            <span className={s.dot} aria-hidden="true" />
            <span>
              É ali que começa a formar uma opinião sobre <strong>a qualidade do trabalho e a confiança</strong> que a
              empresa transmite.
            </span>
          </p>
          <p className={s.body} data-reveal>
            Se o que aparece no digital transmite menos qualidade do que a empresa entrega na prática, o cliente pode
            ficar em dúvida e escolher outra opção antes mesmo de falar com você.{" "}
            <strong>Por isso, mostrar como sua empresa trabalha faz parte da decisão de compra.</strong>
          </p>
        </div>

        <ProfileJourney />
      </div>
    </section>
  );
}

/** A phone showing an Instagram-like profile, with the three steps a customer takes before buying. */
function ProfileJourney() {
  return (
    <figure className={styles.profile} data-reveal>
      <span className={styles.ring} aria-hidden="true" data-drift style={{ "--drift": "18px" } as React.CSSProperties} />
      <span className={styles.speck} aria-hidden="true" />
      <div className={styles.phone} role="img" aria-label="Ilustração de um perfil de Instagram com os vídeos da Autotec">
        <div className={styles.screen}>
          <div className={styles.status} aria-hidden="true">
            <span>9:41</span>
            <span className={styles.island} />
            <span className={styles.battery} />
          </div>
          <div className={styles.head} aria-hidden="true">
            <span className={styles.avatar}>
              <Image src={posterSrc("historia-autotec")} alt="" fill sizes="48px" />
            </span>
            <span className={styles.stats}>
              <i />
              <i />
              <i />
            </span>
          </div>
          <div className={styles.buttons} aria-hidden="true">
            <span>Seguir</span>
            <span>Mensagem</span>
          </div>
          <div className={styles.highlights} aria-hidden="true">
            {caseVideos.slice(0, 4).map((v) => (
              <span key={v.slug}>
                <Image src={posterSrc(v.slug)} alt="" fill sizes="32px" />
              </span>
            ))}
          </div>
          <div className={styles.grid} aria-hidden="true">
            {caseVideos.map((v) => (
              <span key={v.slug}>
                <Image src={posterSrc(v.slug)} alt="" fill sizes="(max-width: 860px) 22vw, 90px" />
              </span>
            ))}
          </div>
        </div>
      </div>

      <ol className={styles.journey}>
        <li className={styles.j1}>
          <span className={styles.disc}>
            <InstagramGlyph />
            <span className={styles.num}>01</span>
          </span>
          <span className={styles.label}>Abre o perfil</span>
        </li>
        <li className={styles.j2}>
          <span className={styles.pill}>
            <span className={styles.numInline}>02</span>
            <span className={styles.label}>Vê os conteúdos</span>
          </span>
        </li>
        <li className={styles.j3}>
          <span className={styles.disc}>
            <GoogleGlyph />
            <span className={`${styles.num} ${styles.numMahogany}`}>03</span>
          </span>
          <span className={styles.label}>Lê as avaliações</span>
          <span className={styles.stars} aria-hidden="true">
            <Star />
            <Star />
            <Star />
            <Star />
            <Star />
          </span>
        </li>
      </ol>
      <figcaption className={styles.note}>
        <span className={s.dot} aria-hidden="true" />
        Forma uma opinião que influencia a decisão de compra
      </figcaption>
    </figure>
  );
}
