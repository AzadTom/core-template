import { About } from "./sections/about";
import { Consultation } from "./sections/consultation";
import { Faq } from "./sections/faq";
import { Footer } from "./sections/footer";
import { Header } from "./sections/header";
import { Hero } from "./sections/hero";
import { Services } from "./sections/services";
import { Statement } from "./sections/statement";
import { Team } from "./sections/team";
import { Testimonials } from "./sections/testimonials";
import { Transformations } from "./sections/transformations";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Statement />
        <Services />
        <Transformations />
        <Testimonials />
        <Team />
        <Faq />
        <Consultation />
      </main>
      <Footer />
    </>
  );
}
