import type { CSSProperties } from "react";
import Cta from "@/components/ui/Cta";
import { Cell, Strip } from "@/components/ui/Film";
import FrameVideo from "@/components/ui/FrameVideo";
import Loupe from "@/components/ui/Loupe";
import { Check, DoubleRing, Line, Ring } from "@/components/ui/Pencil";
import { frames, type FrameId } from "@/content/frames";
import styles from "./Hero.module.css";

// Three strips of the Autotec rolls. Strip two's fifth frame is the one circled twice.
const STRIPS: FrameId[][] = [
  ["a1", "c1", "d1", "e3", "b4", "d4", "c5", "e5"],
  ["d2", "b1", "c2", "a2", "e2", "d6", "f3", "c4"],
  ["f2", "c3", "a3", "d3", "e6", "b3", "d7", "f4"],
];
const PICK = { strip: 1, index: 4 };
const SECOND = { strip: 2, index: 5 };

/** The sheet itself. `live` is the interactive one; the loupe magnifies a static copy laid out the same. */
function Sheet({ live }: { live: boolean }) {
  return (
    <div className={styles.sheet}>
      {STRIPS.map((ids, s) => (
        <Strip key={s} className={styles.strip} style={{ "--s": s } as CSSProperties}>
          {ids.map((id, i) => {
            if (s === PICK.strip && i === PICK.index) {
              return (
                <Cell key={id} id={id} eager color described={live} className={styles.pick}>
                  {live ? <FrameVideo frame={frames[id]} loop={4} /> : null}
                  <DoubleRing className={`${styles.rings} draw-on-load`} />
                  <span className={styles.tag} aria-hidden="true">
                    <span className="hand">isso vale mostrar</span>
                    <Check className={`${styles.tick} draw-on-load`} />
                  </span>
                </Cell>
              );
            }
            if (s === SECOND.strip && i === SECOND.index) {
              return (
                <Cell key={id} id={id} eager className={styles.second}>
                  <Ring tone="blue" variant={1} className={`${styles.single} draw-on-load`} />
                </Cell>
              );
            }
            return <Cell key={id} id={id} eager />;
          })}
        </Strip>
      ))}
    </div>
  );
}

export default function Hero() {
  return (
    <section id="topo" className={styles.hero} aria-labelledby="hero-titulo">
      <Loupe className={styles.table} lens={<Sheet live={false} />}>
        <Sheet live />
      </Loupe>

      <div className={styles.slip}>
        <h1 id="hero-titulo" className={styles.title}>
          Sua presença digital mostra a{" "}
          <strong className={styles.word}>
            qualidade
            <Line className={`${styles.under} draw-on-load`} />
          </strong>{" "}
          que sua empresa entrega?
        </h1>
        <p className={styles.lede}>
          A Versuss pensa, produz e conduz a presença digital da sua empresa para mostrar a qualidade que ela já
          entrega.
        </p>
        <Cta origin="abertura" />
      </div>
    </section>
  );
}
