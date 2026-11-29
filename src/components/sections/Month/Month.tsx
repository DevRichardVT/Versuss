import Image from "next/image";
import Cta from "@/components/ui/Cta";
import { Camera, Clock, People } from "@/components/ui/Icons";
import { calendarDemo, calendarVideo, eventLabel } from "@/content/calendar";
import s from "@/components/sections/section.module.css";
import CalendarCard from "./CalendarCard";
import styles from "./Month.module.css";

/** `fill` colors the icon disc; without it the disc is the light variant. */
const benefits = [
  { text: "A equipe sabe quando vai participar", Icon: People, fill: "var(--dusk)" },
  { text: "Produção com tempo para ser bem feita", Icon: Camera, fill: "var(--mahogany)" },
  { text: "A operação segue no seu ritmo", Icon: Clock, fill: undefined },
];
const values = [
  { label: "Organização", dot: "var(--dusk)" },
  { label: "Previsibilidade", dot: "var(--mahogany-glow)" },
  { label: "Qualidade", dot: "var(--linen)" },
];

export default function Month() {
  return (
    <section className={s.section} data-field="dark" aria-labelledby="mes-titulo">
      <div className={`${s.wrap} ${s.split}`}>
        <div className={s.copy}>
          <h2 id="mes-titulo" className={s.h2} data-reveal>
            Você sabe o que vai ao ar e <strong>quando vamos gravar.</strong>
          </h2>
          <p className={s.body} data-reveal>
            Todo mês, a Autotec recebe o calendário completo de conteúdos. Na reunião de acompanhamento, a Versuss
            revisa o que foi feito, orienta as próximas pautas e combina as gravações com antecedência,{" "}
            <strong>de acordo com a rotina da oficina.</strong>
          </p>
          <p className={s.body} data-reveal>
            Assim, a equipe sabe quando vai participar, a produção tem tempo para ser bem feita e a operação segue no
            seu ritmo.
          </p>
          <div data-reveal>
            <Cta origin="calendario" />
          </div>
          <ul className={styles.tags} aria-label="Valores" data-reveal>
            {values.map((v) => (
              <li key={v.label}>
                <span className={styles.tagDot} style={{ background: v.dot }} />
                {v.label}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.month}>
          <figure className={styles.videoCard} data-reveal>
            {calendarVideo.src ? (
              <>
                <video
                  className={styles.videoMedia}
                  src={calendarVideo.src}
                  poster={calendarVideo.poster}
                  preload="none"
                  controls
                  playsInline
                />
                <span className={styles.videoBadge}>
                  <span className={styles.badgeDot} aria-hidden="true" />
                  Vídeo
                </span>
              </>
            ) : (
              <Image
                src={calendarVideo.poster}
                alt="Oficina da Autotec por dentro"
                fill
                sizes="(max-width: 860px) 70vw, 300px"
                className={styles.videoMedia}
              />
            )}
            <figcaption className={styles.videoTitle}>{calendarVideo.title}</figcaption>
          </figure>

          <CalendarCard events={calendarDemo} labels={eventLabel} />

          <ul className={styles.benefits}>
            {benefits.map(({ text, Icon, fill }) => (
              <li key={text} data-reveal>
                <span
                  className={fill ? styles.benefitIcon : `${styles.benefitIcon} ${styles.benefitIconLight}`}
                  style={fill ? { background: fill } : undefined}
                >
                  <Icon />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
