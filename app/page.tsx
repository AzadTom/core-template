import { FirstVisit } from "./components/sections/first-visit";
import { Footer } from "./components/sections/footer";
import { Header } from "./components/sections/header";
import { Hero } from "./components/sections/hero";
import { Questions } from "./components/sections/questions";
import { Results } from "./components/sections/results";
import { Reviews } from "./components/sections/reviews";
import { Team } from "./components/sections/team";
import { Treatments } from "./components/sections/treatments";
import { Visit } from "./components/sections/visit";
import { Welcome } from "./components/sections/welcome";
import { TemplateLink } from "./components/template-link";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Welcome />
        <Treatments />
        <FirstVisit />
        <Results />
        <Team />
        <Reviews />
        <Questions />
        <Visit />
      </main>
      <Footer />
      <TemplateLink />
    </>
  );
}
