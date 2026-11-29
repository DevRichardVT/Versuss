import type { Metadata, Viewport } from "next";
import { Figtree, Libre_Caslon_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import WhatsAppTracking from "@/components/analytics/WhatsAppTracking";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  display: "swap",
});

// Used only for the single display initial that opens some headlines.
const caslon = Libre_Caslon_Display({
  variable: "--font-caslon",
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
  themeColor: "#25211e",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${figtree.variable} ${caslon.variable}`}>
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
