// Editable page data. Copy here is fixed by the client brief; change captions and files, not claims.

/**
 * Monthly-process video. The file does not exist yet: set `src` to e.g. "/videos/calendario-mes.mp4"
 * (and optionally a matching poster) once the client delivers it.
 */
export const calendarVideo: { title: string; src: string | null; poster: string } = {
  title: "Como funciona o calendário e a reunião do mês",
  src: null,
  poster: "/images/calendario-oficina.webp",
};

export type CalendarEvent = "gravacao" | "publicacao" | "reuniao";

/** Demonstration month for the "Calendário do mês" card (30 days, day 1 on a Sunday). */
export const calendarDemo: Record<number, CalendarEvent> = {
  2: "reuniao",
  3: "gravacao",
  4: "publicacao",
  6: "publicacao",
  9: "publicacao",
  12: "publicacao",
  16: "publicacao",
  17: "gravacao",
  19: "publicacao",
  23: "publicacao",
  26: "publicacao",
  29: "publicacao",
  30: "reuniao",
};

export const eventLabel: Record<CalendarEvent, string> = {
  gravacao: "Gravação",
  publicacao: "Publicação",
  reuniao: "Reunião",
};
