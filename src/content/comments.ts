// Editable page data. Copy here is fixed by the client brief; change captions and files, not claims.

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
