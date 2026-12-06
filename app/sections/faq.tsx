import { faq } from "../content/landing";
import { contact } from "../content/navigation";
import { Accordion } from "../components/accordion";
import { Reveal } from "../components/animation";
import { ButtonLink } from "../components/button";
import {
  container,
  gutters,
  heading,
  sectionSpace,
} from "../components/styles";

export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className={`${gutters} ${sectionSpace}`}
    >
      <div
        className={`${container} grid items-start gap-11 tablet:gap-[60px] laptop:grid-cols-[35%_1fr] laptop:gap-8 wide:grid-cols-[31%_1fr]`}
      >
        <div className="grid justify-items-start gap-5">
          <Reveal>
            <h2 id="faq-title" className={heading}>
              Frequently asked questions
            </h2>
          </Reveal>
          <p className="max-w-[280px]">
            Have questions? Here are the answers of the comonly asked questions.
          </p>
          <ButtonLink href={contact}>Get In Touch</ButtonLink>
        </div>
        <Accordion items={faq} initiallyOpen={0} compact />
      </div>
    </section>
  );
}
