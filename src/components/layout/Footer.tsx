import Image from "next/image";
import styles from "./Footer.module.css";

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await currentYear();
  return (
    <footer className={styles.footer} data-field="dark">
      <div className={styles.inner}>
        <Image
          src="/images/versuss-logo-linho.png"
          alt="Versuss, Coerência constrói valor"
          width={4424}
          height={920}
          sizes="220px"
          className={styles.logo}
        />
        <div className={styles.meta}>
          <p className={styles.copy}>© {year} Versuss. Gestão de Presença Digital.</p>
          <p className={styles.credit}>
            <TeixeiraMark />
            <span lang="en">
              Powered by <strong>Teixeira</strong>
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}

/** Original outlined T monogram: a bar with a folded left wing and a flag on the right, over a pointed stem. */
function TeixeiraMark() {
  return (
    <svg className={styles.mark} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M4 6h20.5L28 9.5 24.5 13H19v12l-3 3.5-3-3.5V13H9.5v4L4 11.5Z" />
      <path d="M19 13V9.5h5.5" />
    </svg>
  );
}
