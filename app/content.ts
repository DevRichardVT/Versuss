// Editable page data. Copy here is fixed by the client brief; change captions and files, not claims.

const WHATSAPP_MESSAGE =
  "Olá! Vim pelo site da Versuss e gostaria de solicitar um diagnóstico da presença digital da minha empresa.";

export const CASE_ID = "case-autotec";

export const WHATSAPP_URL = `https://wa.me/5554991571915?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

export type CaseVideo = {
  slug: string;
  title: string;
  caption: string | null;
};

/** Autotec case videos. Files live in /public/videos/<slug>.mp4 with a <slug>.jpg poster. */
export const caseVideos: CaseVideo[] = [
  {
    slug: "formacao-mecanicos",
    title: "Formação de mecânicos",
    caption: "A Autotec também forma profissionais para o setor automotivo.",
  },
  {
    slug: "conhecimento-tecnico",
    title: "Conhecimento técnico",
    caption: "A equipe explica o que acontece com o motor quando a correia dentada quebra.",
  },
  {
    slug: "tecnologia-oficina",
    title: "Tecnologia na oficina",
    caption:
      "Os equipamentos em uso mostram como a tecnologia ajuda no diagnóstico e na execução dos serviços.",
  },
  {
    slug: "estrutura-conforto",
    title: "Estrutura e conforto",
    caption: "A recepção mostra como a Autotec pensou o espaço para quem deixa o carro na oficina.",
  },
  {
    slug: "historia-autotec",
    title: "História da Autotec",
    caption:
      "A trajetória da empresa mostra como ela chegou até aqui e o que sempre acreditou que uma oficina poderia entregar.",
  },
  {
    // Placeholder title and caption until the client sends them.
    slug: "historia-autotec-2",
    title: "História da Autotec (parte 2)",
    caption: null,
  },
];

export const videoSrc = (slug: string) => `/videos/${slug}.mp4`;
export const posterSrc = (slug: string) => `/videos/${slug}.jpg`;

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

/** The four steps around the ring diagram; `tone` picks the circle's fill. */
export const methodSteps = [
  { n: "01", title: "Planejamos", text: "Definimos o que comunicar com base nos objetivos do negócio.", tone: "dusk" },
  { n: "02", title: "Organizamos", text: "Coordenamos calendário, captações, prazos e aprovações.", tone: "linen" },
  {
    n: "03",
    title: "Produzimos",
    text: "Criamos roteiros, vídeos e peças que mostram a qualidade da entrega.",
    tone: "mahogany",
  },
  {
    n: "04",
    title: "Gerenciamos",
    text: "Publicamos, acompanhamos a resposta do público e orientamos o próximo ciclo.",
    tone: "carbon",
  },
] as const;

export type PublicComment = {
  user: string;
  /** Round avatar cropped from the client's screenshot (docs/reference/comentarios-publico.webp). */
  avatar: string;
  /** One entry per line break in the original comment. */
  lines: string[];
  age: string;
  /** "N curtida(s)" as shown under the comment; absent when the screenshot shows none. */
  likes?: string;
  /** Liked by the post's author: Instagram shows "♥ pelo autor" and the heart count on the right. */
  authorLike?: { hearts: number };
};

/**
 * Real public comments on Autotec's Instagram, transcribed verbatim from the client's screenshot.
 * Do not correct spelling or edit: this is evidence, not copy.
 */
export const publicComments: PublicComment[] = [
  {
    user: "pecasfiatejeep23",
    avatar: "/images/avatars/pecasfiatejeep23.webp",
    lines: ["não podia usar musica melhor pra sincronizar!!!!", "Meus parabéns aos amigos!!!"],
    age: "29 min",
    authorLike: { hearts: 3 },
  },
  {
    user: "brunao_mtt",
    avatar: "/images/avatars/brunao_mtt.webp",
    lines: [
      "Gostaria de parabenizar você e toda a equipe pelo sucesso do projeto. É inspirador ver um trabalho com tanto rigor e qualidade.\"",
    ],
    age: "3 sem",
    likes: "1 curtida",
  },
  {
    user: "filipez22",
    avatar: "/images/avatars/filipez22.webp",
    lines: [
      "Projeto top demais 👏🏻👏🏻",
      "Cada dia ficando melhor!",
      "Esse é mais um dos carros que vendi para a Autotec que foram só melhorando com o tempo",
      "Parabéns pelo capricho 🙏🏻",
    ],
    age: "4 sem",
    likes: "3 curtidas",
  },
  {
    user: "elisianekuiava",
    avatar: "/images/avatars/elisianekuiava.webp",
    lines: [
      "Parabéns, sucesso que Deus abençoe sempre. Excelência em mecânica. Pessoal de responsa. Sou cliente há anos e super indico. Nota 1000000000",
    ],
    age: "14 sem",
    likes: "1 curtida",
  },
  {
    user: "fernandapatricia.s.b",
    avatar: "/images/avatars/fernandapatricia.webp",
    lines: ["Demais! Não esperava nada menos que isso! E tem muito ainda por vir! Vocês são top! 🔥"],
    age: "14 sem",
    likes: "1 curtida",
  },
];
