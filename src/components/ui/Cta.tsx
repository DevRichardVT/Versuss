import { WHATSAPP_URL } from "@/config/site";
import { Arrow, Ring } from "./Pencil";
import styles from "./Cta.module.css";

/** `origin` names where the button sits; it tags the WhatsApp click in Vercel Analytics. */
type Props = { origin: string; tone?: "ink" | "paper"; size?: "small" | "default" | "large" };

/**
 * The page's one action: a solid pill that opens the WhatsApp diagnosis chat.
 * On hover or keyboard focus a grease-pencil loop is drawn around it.
 * `ink` is the carbon pill for linen slips; `paper` the linen pill for the film.
 */
export default function Cta({ origin, tone = "ink", size = "default" }: Props) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.cta}
      data-cta={origin}
      data-tone={tone}
      data-size={size}
    >
      <span className={styles.label}>Solicitar diagnóstico</span>
      <Arrow className={styles.arrow} tone={tone === "ink" ? "red" : "blue"} />
      <Ring shape="pill" stretch tone={tone === "ink" ? "red" : "blue"} className={`${styles.ring} pencil-hover`} />
      <span className="sr-only"> (abre o WhatsApp em uma nova aba)</span>
    </a>
  );
}
