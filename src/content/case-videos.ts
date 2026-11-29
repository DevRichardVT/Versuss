// Editable page data. Copy here is fixed by the client brief; change captions and files, not claims.

export type CaseVideo = {
  slug: string;
  title: string;
  caption: string | null;
};

/** Autotec case videos. Files live in /public/videos/<slug>.mp4 with a <slug>.webp poster (540x960; the .jpg originals are kept as sources). */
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
export const posterSrc = (slug: string) => `/videos/${slug}.webp`;
