import { WHATSAPP_URL } from "@/config/site";
import { WhatsAppGlyph } from "@/components/ui/Icons";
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
