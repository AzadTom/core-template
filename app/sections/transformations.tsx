import { transformations } from "../content/landing";
import { site } from "../content/navigation";
import { Reveal } from "../components/animation";
import { ButtonLink } from "../components/button";
import { ComparisonCard } from "../components/comparison-card";
import {
  container,
  gutters,
  heading,
  sectionGap,
  sectionSpace,
} from "../components/styles";

export function Transformations() {
  return (
    <section
      id="transformations"
      aria-labelledby="transformations-title"
      className={`bg-deep ${gutters} ${sectionSpace}`}
    >
      <div className={`${container} ${sectionGap} flex flex-col`}>
        <div className="flex flex-col items-start justify-between gap-6 tablet:flex-row tablet:items-center">
          <div className="grid gap-4">
            <Reveal>
              <h2 id="transformations-title" className={heading}>
                Dental Transformations
              </h2>
            </Reveal>
            <p className="max-w-[302px] tablet:max-w-[406px]">
              Every smile here started with a conversation. What you see in
              these cases is what happens when clinical precision meets a
              genuine eye for what looks right on a real person.
            </p>
          </div>
          <ButtonLink href={`${site}/transformations`}>
            View All Transformation
          </ButtonLink>
        </div>
        <div className="grid gap-6 tablet:grid-cols-2 laptop:grid-cols-6">
          {transformations.map((images, index) => (
            <ComparisonCard
              key={images.before.src}
              images={images}
              index={index}
              className={`h-[350px] tablet:h-[400px] laptop:h-[480px] wide:h-[500px] ${index < 3 ? "laptop:col-span-2" : "laptop:col-span-3"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
