import Cta from "@/components/ui/Cta";
import { Line } from "@/components/ui/Pencil";
import { calendarDemo, calendarVideo, eventLabel } from "@/content/calendar";
import s from "@/components/sections/section.module.css";
import CalendarSheet from "./CalendarSheet";
import styles from "./Month.module.css";

const routine = [
  "A equipe sabe quando vai participar",
  "A produção tem tempo para ser bem feita",
  "A operação segue no seu ritmo",
];
const values = ["Organização", "Previsibilidade", "Qualidade"];

export default function Month() {
  return (
    <section className={`${s.section} ${styles.month}`} aria-labelledby="mes-titulo">
      <div className={`${s.wrap} ${styles.grid}`}>
        <div className={`${s.slip} ${styles.copy}`} data-reveal>
          <h2 id="mes-titulo" className={s.h2}>
            Você sabe o que vai ao ar e <strong>quando vamos gravar.</strong>
          </h2>
          <p className={s.body}>
            Todo mês, a Autotec recebe o calendário completo de conteúdos. Na reunião de acompanhamento, a Versuss
            revisa o que foi feito, orienta as próximas pautas e combina as gravações com antecedência,{" "}
            <strong>de acordo com a rotina da oficina.</strong>
          </p>
          <p className={`${s.body} ${styles.so}`}>Assim:</p>
          <ul className={styles.routine}>
            {routine.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className={s.action}>
            <Cta origin="calendario" />
          </div>
        </div>

        <div className={styles.desk}>
          <CalendarSheet events={calendarDemo} labels={eventLabel} />

          <ul className={styles.values} aria-label="Valores" data-reveal>
            {values.map((v, i) => (
              <li key={v}>
                {v}
                <Line tone={i === 1 ? "blue" : "red"} className={styles.valueLine} />
              </li>
            ))}
          </ul>

          {calendarVideo.src ? (
            <figure className={styles.film} data-reveal>
              <video src={calendarVideo.src} poster={calendarVideo.poster} preload="none" controls playsInline />
              <figcaption>{calendarVideo.title}</figcaption>
            </figure>
          ) : null}
        </div>
      </div>
    </section>
  );
}
