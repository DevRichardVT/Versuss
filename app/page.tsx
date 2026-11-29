import Reveal from "./components/Reveal";
import WhatsAppFab from "./components/WhatsAppFab";
import Audiovisual from "./sections/Audiovisual/Audiovisual";
import CaseStudy from "./sections/Case/CaseStudy";
import Closing from "./sections/Closing/Closing";
import Footer from "./sections/Footer/Footer";
import Header from "./sections/Header/Header";
import Hero from "./sections/Hero/Hero";
import Method from "./sections/Method/Method";
import Month from "./sections/Month/Month";
import Problem from "./sections/Problem/Problem";

export default function Home() {
  return (
    <>
      <Reveal />
      <Header />
      <main>
        <Hero />
        <Problem />
        <Method />
        <Audiovisual />
        <CaseStudy />
        <Month />
        <Closing />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
