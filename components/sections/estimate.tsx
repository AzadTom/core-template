import { studioUrl } from "@/data/navigation";
import { LinkButton } from "@/components/ui/link-button";
import { RevealText } from "@/components/ui/reveal-text";
import { EstimateCalculator } from "./estimate-calculator";

export function EstimateSection() {
  return (
    <section className="est" id="estimate" tabIndex={-1}>
      <div className="container container--padded est__inner">
        <div className="est__intro">
          <div className="est__copy">
            <p className="section-label is-split">
              <RevealText text="What does it cost" />
            </p>
            <h2 className="est__title t-heading is-split">
              <RevealText text="A number before you call anyone" />
            </h2>
            <p className="est__body t-body">
              Pick four things. You get a range in ten seconds — no form, no
              phone call, no waiting for someone to get back to you.
            </p>
          </div>
          <LinkButton
            className="est__cta"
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
