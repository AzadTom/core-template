import { faqs } from "@/data/faq";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { LinkButton } from "@/components/ui/link-button";
import { RevealText } from "@/components/ui/reveal-text";

export function FaqSection() {
  return (
    <section className="faq" id="faq" tabIndex={-1}>
      <div className="container container--padded faq__inner">
        <div className="faq__intro">
          <div className="faq__copy">
            <p className="section-label is-split">
              <RevealText text="Before you ask" />
            </p>
            <h2 className="faq__title t-heading is-split">
              <RevealText text="Five questions we get every week" />
            </h2>
          </div>
          <LinkButton href="#contact" label="Contact us" icon="light" />
        </div>
        <FaqAccordion items={faqs} />
      </div>
    </section>
  );
}
