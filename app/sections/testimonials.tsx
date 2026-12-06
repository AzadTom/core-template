import { site } from "../content/navigation";
import { Reveal } from "../components/animation";
import { ButtonLink } from "../components/button";
import { TestimonialCarousel } from "../components/testimonial-carousel";
import {
  container,
  gutters,
  heading,
  sectionGap,
  sectionSpace,
} from "../components/styles";

export function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className={`${gutters} ${sectionSpace}`}
    >
      <div className={`${container} ${sectionGap} flex flex-col`}>
        <div className="flex flex-col items-start justify-between gap-6 tablet:flex-row tablet:items-center">
          <Reveal>
            <h2 id="testimonials-title" className={heading}>
              Don&apos;t take our word for it.
              <br />
              Read what our clients say
            </h2>
          </Reveal>
          <ButtonLink href={`${site}/testimonials`} className="shrink-0">
            View More Testimonials
          </ButtonLink>
        </div>
        <TestimonialCarousel />
      </div>
    </section>
  );
}
