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
import { PencilDefs } from "@/components/ui/Pencil";
import SheetRun from "@/components/ui/SheetRun";

export default function Home() {
  return (
    <>
      <PencilDefs />
      <Reveal />
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Problem />
        <SheetRun>
          <Method />
          <CaseStudy />
          <Audiovisual />
          <Month />
        </SheetRun>
        <Closing />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
