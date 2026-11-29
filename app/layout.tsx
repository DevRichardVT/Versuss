import type { Metadata, Viewport } from "next";
import { Figtree, Libre_Caslon_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import WhatsAppTracking from "./components/WhatsAppTracking";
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
  },
};

export const viewport: Viewport = {
  themeColor: "#25211e",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${figtree.variable} ${caslon.variable}`}>
      <body>
        {children}
        <WhatsAppTracking />
        <Analytics />
      </body>
    </html>
  );
}
