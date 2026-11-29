import Image from "next/image";
import { ArrowRight, Heart } from "@/components/ui/Icons";
import type { PublicComment } from "@/content/comments";
import styles from "./Comments.module.css";

type Props = {
  comments: PublicComment[];
  /** Where the comments can be checked on Instagram. */
  sourceUrl: string;
};

/** Real Instagram comments rebuilt as cards. Hover only adds feel; the list reads the same without it. */
export default function Comments({ comments, sourceUrl }: Props) {
  return (
    <div className={styles.comments}>
      <h3 id="comentarios-titulo" className={styles.label} data-reveal>
        Comentários reais do público
      </h3>
      <ul className={styles.list} aria-labelledby="comentarios-titulo">
        {comments.map((c) => (
          <li key={c.user} className={styles.item} data-reveal data-highlight={c.authorLike ? "" : undefined}>
            <CommentCard comment={c} />
          </li>
        ))}
      </ul>
      <a className={styles.source} href={sourceUrl} target="_blank" rel="noopener noreferrer" data-reveal>
        Ver no Instagram da Autotec
        <ArrowRight className={styles.sourceIcon} />
        <span className="sr-only"> (abre em nova aba)</span>
      </a>
    </div>
  );
}

function CommentCard({ comment: c }: { comment: PublicComment }) {
  const user = <span className={styles.user}>{c.user}</span>;
  const lines = c.lines.map((line, i) => (
    <span key={i}>
      {i > 0 ? <br /> : null}
      {line}
    </span>
  ));

  return (
    <article className={styles.card}>
      <Image src={c.avatar} alt="" width={36} height={36} sizes="36px" className={styles.avatar} />
      <div className={styles.body}>
        {c.authorLike ? (
          <>
            <p className={styles.head}>
              {user}{" "}
              <span className={styles.meta}>
                {c.age} ·{" "}
                <span className={styles.nowrap}>
                  <Heart filled className={styles.byAuthor} />
                  <span className="sr-only">curtido</span> pelo autor
                </span>
              </span>
            </p>
            <p className={styles.text}>{lines}</p>
          </>
        ) : (
          <p className={styles.text}>
            {user} {lines}
          </p>
        )}
        <p className={styles.meta}>
          {c.authorLike ? null : (
            <>
              <span>{c.age}</span>
              {c.likes ? <span className={styles.strong}>{c.likes}</span> : null}
            </>
          )}
          <span className={styles.strong} aria-hidden="true">
            Responder
          </span>
        </p>
      </div>
      <span className={styles.heart}>
        <Heart filled={Boolean(c.authorLike)} />
        {c.authorLike ? (
          <span className={styles.count}>
            <span className="sr-only">Curtidas: </span>
            {c.authorLike.hearts}
          </span>
        ) : null}
      </span>
    </article>
  );
}
