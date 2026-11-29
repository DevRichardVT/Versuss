// The contact sheet's material: film strips with sprocket rails and amber edge print, and the frames on them.
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { frames, frameSrc, rollOf, type FrameId } from "@/content/frames";
import styles from "./Film.module.css";

type StripProps = { children: ReactNode; className?: string; style?: CSSProperties };

/** A strip of 35mm film: frames in a row between two perforated rails, "VERSUSS 400" printed along the edge. */
export function Strip({ children, className, style }: StripProps) {
  return (
    <div className={`${styles.strip} ${className ?? ""}`} style={style}>
      <span className={styles.brand} aria-hidden="true">
        VERSUSS 400
      </span>
      {children}
    </div>
  );
}

type CellProps = {
  /** Frame to print; leave out for an unexposed frame. */
  id?: FrameId;
  /** Use the frame's alt text (only where the picture carries meaning); otherwise the still is decorative. */
  described?: boolean;
  eager?: boolean;
  /** Print the frame in full colour instead of the sheet's sepia. */
  color?: boolean;
  className?: string;
  children?: ReactNode;
};

/**
 * One frame: the still (sepia unless chosen), any pencil marks passed as children, and its edge print.
 * The frame number is a CSS counter, so the count runs through the whole page in reading order.
 */
export function Cell({ id, described, eager, color, className, children }: CellProps) {
  const frame = id ? frames[id] : null;
  return (
    <div className={`${styles.cell} ${className ?? ""}`} data-blank={frame ? undefined : ""} data-color={color || undefined}>
      {frame ? (
        <Image
          src={frameSrc(frame.id)}
          alt={described ? frame.alt : ""}
          width={480}
          height={320}
          unoptimized
          loading={eager ? "eager" : "lazy"}
          className={styles.img}
        />
      ) : null}
      {children}
      <span className={styles.edge} aria-hidden="true">
        <b />
        {frame ? (
          <>
            <i />
            {rollOf(frame.slug)}
            {frame.id.slice(1)}
          </>
        ) : null}
      </span>
    </div>
  );
}

export { styles as filmStyles };
