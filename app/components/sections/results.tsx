import { featuredResult } from "../../content/landing";
import { Comparison } from "../comparison";
import { Reveal } from "../motion";
import { container, sectionSpace, SectionIntro } from "../ui";

export function Results() {
  const { before, after, title, detail, facts } = featuredResult;
  return (
    <section aria-labelledby="results-title" className={`${container} ${sectionSpace}`}>
      <SectionIntro id="results-title" label="Results" title="Don’t take our word for it."
        description="Drag the handle to compare. Every photo was taken in the same chair and the same light."
        action={{ label: "See more results", href: "/results" }} />
      <Reveal distance={4} className="mt-8 tablet:mt-11 desktop:mt-14">
        <Comparison before={before} after={after} />
        <div className="mt-5 grid gap-5 tablet:mt-8 tablet:gap-8 desktop:grid-cols-2 desktop:gap-12">
          <div className="desktop:pt-[22px]">
            <h3 className="text-[24px]/[1.18] font-medium tracking-[-.02em] tablet:text-[26px] desktop:text-[30px]">{title}</h3>
            <p className="mt-2.5 max-w-[440px] text-base/6 text-copy">{detail}</p>
          </div>
          <dl className="tablet:grid tablet:grid-cols-3 tablet:gap-6">
            {facts.map(({ label, value }) => (
              <div key={label} className="flex min-h-[50px] items-center justify-between border-t border-rule tablet:block tablet:pt-[21px]">
                <dt className="text-sm/[1.2] font-medium text-muted">{label}</dt>
                <dd className="text-base/6 tablet:mt-2.5 tablet:text-[21px]/[1.25] tablet:font-medium desktop:text-[22px]">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </section>
  );
}
