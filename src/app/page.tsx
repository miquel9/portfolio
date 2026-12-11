import { About } from "@/components/About";
import { Capabilities } from "@/components/Capabilities";
import { Contact } from "@/components/Contact";
import { Featured } from "@/components/Featured";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { StackMarquee } from "@/components/StackMarquee";
import { WorkPan } from "@/components/WorkPan";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="contenido">
        <Hero />
        <Featured />
        <WorkPan />
        <StackMarquee />
        <Capabilities />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
