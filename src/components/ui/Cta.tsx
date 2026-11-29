import { WHATSAPP_URL } from "@/config/site";
import { ArrowRight } from "./Icons";
import styles from "./Cta.module.css";

/** `origin` names where the button sits; it tags the WhatsApp click in Vercel Analytics. */
type Props = { origin: string; tone?: "linen" | "dark"; size?: "default" | "large" };

/** The page's one action: a pill with an arrow disc that opens the WhatsApp diagnosis chat. */
export default function Cta({ origin, tone = "linen", size = "default" }: Props) {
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
      Solicitar diagnóstico
      <span className={styles.disc} aria-hidden="true">
        <ArrowRight />
      </span>
      <span className="sr-only"> (abre o WhatsApp em uma nova aba)</span>
    </a>
  );
}
