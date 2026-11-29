import type { Metadata, Viewport } from "next";
import { Covered_By_Your_Grace, Figtree } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import WhatsAppTracking from "@/components/analytics/WhatsAppTracking";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  display: "swap",
});

// Grease-pencil handwriting: pencil notes only, never set text.
const marker = Covered_By_Your_Grace({
  variable: "--font-marker",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Versuss | Gestão de Presença Digital",
  description:
    "A Versuss pensa, produz e conduz a presença digital da sua empresa para mostrar a qualidade que ela já entrega. Solicite um diagnóstico.",
  openGraph: {
    title: "Versuss | Gestão de Presença Digital",
    description:
      "A Versuss pensa, produz e conduz a presença digital da sua empresa para mostrar a qualidade que ela já entrega.",
    locale: "pt_BR",
    type: "website",
    siteName: "Versuss",
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: "Versuss | Gestão de Presença Digital" }],
  },
  icons: {
    icon: { url: "/icon.png", sizes: "512x512", type: "image/png" },
    apple: { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
  },
};

export const viewport: Viewport = {
  themeColor: "#141210",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${figtree.variable} ${marker.variable}`}>
      <body>
        <a className="skip-link" href="#conteudo">
          Pular para o conteúdo
        </a>
        {children}
        <WhatsAppTracking />
        <Analytics />
      </body>
    </html>
  );
}
