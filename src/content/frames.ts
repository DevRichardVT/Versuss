// Contact-sheet frames: stills cut from the six Autotec case videos (provenance sidecars in public/frames).
import { caseVideos } from "./case-videos";

export type Frame = {
  /** File name in /public/frames; the letter is the roll (= the source video), the digit its order on the roll. */
  id: string;
  /** Source video slug (see case-videos.ts). */
  slug: string;
  /** Second of the source video the still was taken from. */
  t: number;
  /** Vertical offset of the 720×480 crop inside the 720×1280 source, so the video can be framed the same way. */
  y: number;
  alt: string;
};

const f = (id: string, slug: string, t: number, y: number, alt: string): Frame => ({ id, slug, t, y, alt });

export const frames = {
  a1: f("a1", "formacao-mecanicos", 14, 380, "Turma de mecânicos assistindo a uma aula na oficina da Autotec"),
  a2: f("a2", "formacao-mecanicos", 20, 380, "Instrutor da Autotec explicando junto ao carrinho de ferramentas"),
  a3: f("a3", "formacao-mecanicos", 2, 60, "Picape preta na oficina durante a formação de mecânicos"),
  a4: f("a4", "formacao-mecanicos", 12, 100, "Sócio da Autotec falando sobre a formação de mecânicos"),
  a5: f("a5", "formacao-mecanicos", 24, 100, "Luzes do teto da oficina, sem ninguém no quadro"),
  a6: f("a6", "formacao-mecanicos", 40, 100, "Rosto cortado na borda de baixo do quadro"),
  b1: f("b1", "conhecimento-tecnico", 6, 40, "Mecânico da Autotec mostrando uma correia dentada"),
  b2: f("b2", "conhecimento-tecnico", 12, 400, "Mecânico segurando um cabeçote de motor"),
  b3: f("b3", "conhecimento-tecnico", 20, 230, "Cabeçote de motor com as válvulas à mostra"),
  b4: f("b4", "conhecimento-tecnico", 42, 330, "Cabeçote de motor sobre a bancada"),
  b5: f("b5", "conhecimento-tecnico", 26, 300, "Mão sobre o motor, fora de foco"),
  b6: f("b6", "conhecimento-tecnico", 36, 300, "Mão em movimento, borrada"),
  b7: f("b7", "conhecimento-tecnico", 28, 300, "Rosto muito perto da câmera"),
  c1: f("c1", "tecnologia-oficina", 2, 250, "Equipamento de alinhamento preso à roda de um carro"),
  c2: f("c2", "tecnologia-oficina", 14, 200, "Tela do equipamento de alinhamento"),
  c3: f("c3", "tecnologia-oficina", 26, 200, "Técnico da Autotec trabalhando no alinhamento"),
  c4: f("c4", "tecnologia-oficina", 32, 320, "Tela do alinhamento mostrando o ajuste das rodas"),
  c5: f("c5", "tecnologia-oficina", 64, 330, "Lanternas acesas de um carro na oficina"),
  c6: f("c6", "tecnologia-oficina", 66, 480, "Mecânico junto ao gaveteiro de ferramentas"),
  c7: f("c7", "tecnologia-oficina", 70, 400, "Quadro escuro, quase sem luz"),
  c8: f("c8", "tecnologia-oficina", 5, 200, "Equipamento de alinhamento desfocado"),
  d1: f("d1", "estrutura-conforto", 6, 100, "Estrutura metálica da nova oficina em construção"),
  d2: f("d2", "estrutura-conforto", 12, 150, "Caminhão de concreto na obra da nova sede"),
  d3: f("d3", "estrutura-conforto", 16, 100, "Homem caminhando sob a estrutura da obra"),
  d4: f("d4", "estrutura-conforto", 28, 350, "Boxes da oficina com carros em serviço"),
  d5: f("d5", "estrutura-conforto", 30, 300, "Picapes nos boxes da oficina"),
  d6: f("d6", "estrutura-conforto", 32, 380, "Recepção da Autotec com o letreiro na parede"),
  d7: f("d7", "estrutura-conforto", 34, 440, "Fachada da nova sede da Autotec"),
  d8: f("d8", "estrutura-conforto", 36, 560, "Carro branco entrando na oficina"),
  d9: f("d9", "estrutura-conforto", 24, 300, "Pé em movimento na obra, borrado"),
  e1: f("e1", "historia-autotec", 0, 150, "Sócio da Autotec sorrindo durante a entrevista"),
  e2: f("e2", "historia-autotec", 9, 340, "Carro antigo verde no elevador da oficina"),
  e3: f("e3", "historia-autotec", 38, 300, "Fachada antiga da Autotec Mecânica"),
  e4: f("e4", "historia-autotec", 50, 400, "Primeira sede da Autotec, um prédio amarelo"),
  e5: f("e5", "historia-autotec", 54, 400, "Equipe antiga da Autotec posando na oficina"),
  e6: f("e6", "historia-autotec", 64, 300, "Obra da nova sede com a sombra de quem filma"),
  e8: f("e8", "historia-autotec", 88, 300, "Cartela de encerramento de episódio"),
  e7: f("e7", "historia-autotec", 76, 150, "Mecânico com o capô aberto e um carro antigo ao fundo"),
  f1: f("f1", "historia-autotec-2", 0, 220, "Sócio da Autotec em entrevista na oficina"),
  f2: f("f2", "historia-autotec-2", 46, 380, "Oficina antiga em obra, com um carrinho de mão"),
  f3: f("f3", "historia-autotec-2", 56, 380, "Carro vermelho no elevador da oficina antiga"),
  f4: f("f4", "historia-autotec-2", 58, 358, "Equipe da Autotec reunida em foto antiga"),
} satisfies Record<string, Frame>;

export type FrameId = keyof typeof frames;

export const frameSrc = (id: string) => `/frames/${id}.webp`;

/** Roll letter of a video: A for the first case video, B for the second… */
export const rollOf = (slug: string) => String.fromCharCode(65 + caseVideos.findIndex((v) => v.slug === slug));

/** Title of the video a frame was cut from. */
export const titleOf = (slug: string) => caseVideos.find((v) => v.slug === slug)?.title ?? "";

/** object-position Y that frames the 9:16 video like the 3:2 still (crop offset over its 800px of travel). */
export const objectY = (frame: Frame) => `${Math.round((frame.y / 800) * 100)}%`;
