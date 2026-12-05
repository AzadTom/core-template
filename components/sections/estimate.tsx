import { studioUrl } from "@/data/navigation";
import { LinkButton } from "@/components/ui/link-button";
import { RevealText } from "@/components/ui/reveal-text";
import { EstimateCalculator } from "./estimate-calculator";

import { container, type } from "@/components/ui/styles";

export function EstimateSection() {
  return (
    <section
      className="est bg-bg-dark py-(--section-py)"
      id="estimate"
      tabIndex={-1}
    >
      <div
        className={`${container} flex flex-col items-stretch justify-between gap-10 phone:gap-12 tablet:gap-14 desktop:flex-row desktop:items-center desktop:gap-10`}
      >
        <div className="flex min-w-0 flex-none flex-col items-start gap-7 phone:gap-8 tablet:gap-10 desktop:flex-[0_33.75rem]">
          <div className="est__copy flex flex-col gap-5 tablet:gap-6">
            <p className={`section-label is-split ${type.section}`}>
              <RevealText text="What does it cost" />
            </p>
            <h2
              className={`est__title is-split text-text-white ${type.heading}`}
            >
              <RevealText text="A number before you call anyone" />
            </h2>
            <p className={`est__body unrevealed:opacity-0 ${type.body}`}>
              Pick four things. You get a range in ten seconds — no form, no
              phone call, no waiting for someone to get back to you.
            </p>
          </div>
          <LinkButton
            className="est__cta unrevealed:opacity-0"
            href={studioUrl}
            external
            label="Get a free estimate"
            icon="light"
          />
        </div>
        <EstimateCalculator />
      </div>
    </section>
  );
}
