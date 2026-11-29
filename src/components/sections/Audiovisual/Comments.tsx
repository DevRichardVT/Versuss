import Image from "next/image";
import { ArrowRight, Heart } from "@/components/ui/Icons";
import { Ring } from "@/components/ui/Pencil";
import type { PublicComment } from "@/content/comments";
import s from "@/components/sections/section.module.css";
import styles from "./Comments.module.css";

type Props = {
  comments: PublicComment[];
  /** Where the comments can be checked on Instagram. */
  sourceUrl: string;
};

/** Real Instagram comments, transcribed verbatim and pinned to the sheet like slips. */
export default function Comments({ comments, sourceUrl }: Props) {
  return (
    <div className={`${s.wrap} ${styles.comments}`}>
      <h3 id="comentarios-titulo" className={styles.label} data-reveal>
        Comentários reais do público
      </h3>
      <ul className={styles.board} aria-labelledby="comentarios-titulo">
        {comments.map((c) => (
          <li key={c.user} className={styles.item} data-reveal>
            <CommentSlip comment={c} />
          </li>
        ))}
      </ul>
      <a className={styles.source} href={sourceUrl} target="_blank" rel="noopener noreferrer">
        Ver no Instagram da Autotec
        <ArrowRight className={styles.sourceIcon} />
        <span className="sr-only"> (abre em nova aba)</span>
      </a>
    </div>
  );
}

function CommentSlip({ comment: c }: { comment: PublicComment }) {
  return (
    <article className={styles.slip}>
      <header className={styles.head}>
        <Image src={c.avatar} alt="" width={36} height={36} sizes="36px" className={styles.avatar} />
        <p className={styles.who}>
          <span className={styles.user}>{c.user}</span>
          <span className={styles.meta}>{c.age}</span>
        </p>
      </header>
      <p className={styles.text}>
        {c.lines.map((line, i) => (
          <span key={i}>
            {i > 0 ? <br /> : null}
            {line}
          </span>
        ))}
      </p>
      <footer className={styles.foot}>
        {c.authorLike ? (
          <span className={styles.byAuthor}>
            <Heart filled className={styles.heart} />
            <span>
              <span className="sr-only">Curtido </span>pelo autor
            </span>
            <span className={styles.count}>
              <span className="sr-only">, curtidas: </span>
              {c.authorLike.hearts}
              <Ring shape="round" tone="red" className={styles.countRing} />
            </span>
          </span>
        ) : c.likes ? (
          <span>{c.likes}</span>
        ) : null}
      </footer>
    </article>
  );
}
