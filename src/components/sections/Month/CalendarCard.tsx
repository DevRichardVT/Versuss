import { CalendarIcon } from "@/components/ui/Icons";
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

/** The "Calendário do mês" card: a month grid with recording, publishing and meeting days marked. */
export default function CalendarCard({ events, labels, days = 30 }: Props) {
  return (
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
        {Array.from({ length: days }, (_, i) => i + 1).map((day) => {
          const ev = events[day];
          return (
            <span key={day} role="listitem" className={styles.calDay} data-ev={ev}>
              {day}
              {ev ? <span className="sr-only">: {labels[ev]}</span> : null}
            </span>
          );
        })}
      </div>
      <ul className={styles.calLegend} aria-hidden="true">
        {legend.map((ev) => (
          <li key={ev} data-ev={ev}>
            {labels[ev]}
          </li>
        ))}
      </ul>
    </div>
  );
}
