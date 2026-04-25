import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { HowItWorks } from "../components/HowItWorks";
import { Participate } from "../components/Participate";
import { Projects } from "../components/Projects";
import { Testimonials } from "../components/Testimonials";
import { QuemSomos } from "./QuemSomos";
import { Projetos } from "./Projetos";

export function Home() {
  return (
    <>
      <section id="inicio">
        <Hero />
      </section>
      <section id="quem-somos">
        <About />
      </section>
      <section id="como-funciona">
        <HowItWorks />
      </section>
      <section id="projetos">
        <Projects />
      </section>
      <section id="participe">
        <Participate />
      </section>
      <Testimonials />
    </>
  );
}
