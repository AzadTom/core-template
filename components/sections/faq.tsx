import { faqs } from "@/data/faq";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { LinkButton } from "@/components/ui/link-button";
import { RevealText } from "@/components/ui/reveal-text";

import { container, type } from "@/components/ui/styles";

export function FaqSection() {
  return (
    <section
      className="faq bg-bg-dark py-(--section-py)"
      id="faq"
      tabIndex={-1}
    >
      <div
        className={`${container} flex flex-col items-stretch justify-between gap-10 phone:gap-12 tablet:gap-14 desktop:flex-row desktop:items-start desktop:gap-10`}
      >
        <div className="flex min-w-0 flex-none flex-col items-start gap-7 phone:gap-8 tablet:gap-10 desktop:flex-[0_33.75rem]">
          <div className="faq__copy flex flex-col gap-5 tablet:gap-6">
            <p className={`section-label is-split ${type.section}`}>
              <RevealText text="Before you ask" />
            </p>
            <h2
              className={`faq__title is-split text-text-white ${type.heading}`}
            >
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
