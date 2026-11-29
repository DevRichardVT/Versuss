import { Check, DoubleRing, Ring } from "@/components/ui/Pencil";
import type { CalendarEvent } from "@/content/calendar";
import styles from "./Month.module.css";

const weekdays = ["D", "S", "T", "Q", "Q", "S", "S"];
const legend: CalendarEvent[] = ["gravacao", "publicacao", "reuniao"];

type Props = {
  /** Event per day of the month (day 1 falls on a Sunday). */
  events: Record<number, CalendarEvent>;
  labels: Record<CalendarEvent, string>;
  days?: number;
};

/** The pencil mark for each kind of day: a ring for a shoot, a tick for a post, both rings for the meeting. */
function Mark({ ev }: { ev: CalendarEvent }) {
  if (ev === "gravacao") return <Ring shape="round" tone="red" className={styles.ring} />;
  if (ev === "publicacao") return <Check tone="blue" className={styles.tick} />;
  return <DoubleRing shape="round" className={styles.meet} />;
}

/** The month as a printed calendar sheet, marked up by hand. The marks are demonstration data, labelled as such. */
export default function CalendarSheet({ events, labels, days = 30 }: Props) {
  return (
    <div className={styles.sheet} data-reveal>
      <div className={styles.sheetHead}>
        <h3 className={styles.sheetTitle}>Calendário do mês</h3>
        <p className={`hand ${styles.sheetNote}`}>mês ilustrativo</p>
      </div>
      <div className={styles.days} role="list" aria-label="Calendário mensal de conteúdos">
        {weekdays.map((d, i) => (
          <span key={`w${i}`} className={styles.weekday} aria-hidden="true">
            {d}
          </span>
        ))}
        {Array.from({ length: days }, (_, i) => i + 1).map((day) => {
          const ev = events[day];
          return (
            <span key={day} role="listitem" className={styles.day} data-ev={ev}>
              <span className={styles.n}>{day}</span>
              {ev ? (
                <>
                  <Mark ev={ev} />
                  <span className="sr-only">: {labels[ev]}</span>
                </>
              ) : null}
            </span>
          );
        })}
      </div>
      <ul className={styles.legend} aria-hidden="true">
        {legend.map((ev) => (
          <li key={ev}>
            <span className={styles.legendMark}>
              <Mark ev={ev} />
            </span>
            {labels[ev]}
          </li>
        ))}
      </ul>
    </div>
  );
}
