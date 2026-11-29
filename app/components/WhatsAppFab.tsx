import { WHATSAPP_URL } from "../content";
import { WhatsAppGlyph } from "./Icons";
import styles from "./WhatsAppFab.module.css";

export default function WhatsAppFab() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.fab}
      data-cta="botao-flutuante"
      aria-label="Conversar com a Versuss no WhatsApp (abre em uma nova aba)"
    >
      <WhatsAppGlyph />
    </a>
  );
}
