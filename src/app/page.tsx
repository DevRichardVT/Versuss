import Reveal from "@/components/motion/Reveal";
import WhatsAppFab from "@/components/layout/WhatsAppFab";
import Audiovisual from "@/components/sections/Audiovisual/Audiovisual";
import CaseStudy from "@/components/sections/CaseStudy/CaseStudy";
import Closing from "@/components/sections/Closing/Closing";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero/Hero";
import Method from "@/components/sections/Method/Method";
import Month from "@/components/sections/Month/Month";
import Problem from "@/components/sections/Problem/Problem";

export default function Home() {
  return (
    <>
      <Reveal />
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Problem />
        <Method />
        <Audiovisual />
        <CaseStudy />
        <Month />
        <Closing />
      </main>
      <Footer />
      <aside aria-label="Contato rápido">
        <WhatsAppFab />
      </aside>
    </>
  );
}
