import { WHATSAPP_URL } from "@/config/site";
import { WhatsAppGlyph } from "@/components/ui/Icons";
import { DoubleRing } from "@/components/ui/Pencil";
import styles from "./WhatsAppFab.module.css";

/** Floating WhatsApp button: a linen disc circled by the brand's two pencil rings. */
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
      <DoubleRing shape="round" className={`${styles.rings} draw-on-load`} />
    </a>
  );
}
