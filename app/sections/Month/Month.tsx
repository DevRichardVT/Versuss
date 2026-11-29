import Image from "next/image";
import Cta from "../../components/Cta";
import { CalendarIcon, Camera, Clock, People } from "../../components/Icons";
import { calendarDemo, calendarVideo, eventLabel, type CalendarEvent } from "../../content";
import s from "../section.module.css";
import styles from "./Month.module.css";

const weekdays = ["D", "S", "T", "Q", "Q", "S", "S"];
const legend: CalendarEvent[] = ["gravacao", "publicacao", "reuniao"];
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

          <div className={styles.calendar} data-reveal>
            <div className={styles.calHead}>
              <p>Calendário do mês</p>
              <CalendarIcon className={styles.calIcon} />
            </div>
            <div className={styles.calGrid} role="list" aria-label="Calendário mensal de conteúdos">
              {weekdays.map((d, i) => (
                <span key={`w${i}`} className={styles.calWeek} aria-hidden="true">
                  {d}
                </span>
              ))}
              {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => {
                const ev = calendarDemo[day];
                return (
                  <span key={day} role="listitem" className={styles.calDay} data-ev={ev}>
                    {day}
                    {ev ? <span className="sr-only">: {eventLabel[ev]}</span> : null}
                  </span>
                );
              })}
            </div>
            <ul className={styles.calLegend} aria-hidden="true">
              {legend.map((ev) => (
                <li key={ev} data-ev={ev}>
                  {eventLabel[ev]}
                </li>
              ))}
            </ul>
          </div>

          <ul className={styles.benefits}>
            <li data-reveal>
              <span className={styles.benefitIcon} style={{ background: "var(--dusk)" }}>
                <People />
              </span>
              A equipe sabe quando vai participar
            </li>
            <li data-reveal>
              <span className={styles.benefitIcon} style={{ background: "var(--mahogany)" }}>
                <Camera />
              </span>
              Produção com tempo para ser bem feita
            </li>
            <li data-reveal>
              <span className={`${styles.benefitIcon} ${styles.benefitIconLight}`}>
                <Clock />
              </span>
              A operação segue no seu ritmo
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
