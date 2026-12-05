import { projects } from "@/data/projects";
import {
  ProjectCard,
  ProjectInfo,
  ProjectLink,
} from "@/components/ui/project-card";
import { ProjectCarousel } from "@/components/ui/project-carousel";

import { container, gutters, type } from "@/components/ui/styles";

export function WorkSection() {
  return (
    <section
      className="work overflow-x-clip bg-bg-dark py-(--section-py) desktop:overflow-x-visible desktop:scroll-mt-[calc(25vh-var(--section-py))]"
      id="work"
      tabIndex={-1}
    >
      <div
        className={`${container} flex flex-col items-stretch gap-8 tablet:gap-10 desktop:flex-row desktop:items-end desktop:gap-6`}
      >
        <h2 className="work__rail flex min-w-6 flex-none items-start justify-start self-start desktop:sticky desktop:top-(--section-py) desktop:flex-[0_10_12.5rem]">
          <span
            className={`whitespace-nowrap desktop:mt-[calc(0.625625rem-0.5cap)] desktop:[writing-mode:vertical-rl] desktop:[transform:rotate(180deg)] ${type.section}`}
          >
            Work
          </span>
        </h2>
        <ProjectCarousel
          lead={
            <div
              className="hidden desktop:page-motion:invisible desktop:page-motion:grid [&>*]:[grid-area:1/1]"
              aria-hidden="true"
            >
              {projects.map((project) => (
                <ProjectInfo
                  key={project.number}
                  project={project}
                  layout="placeholder"
                />
              ))}
            </div>
          }
        >
          {projects.map((project) => (
            <ProjectCard key={project.number} project={project} />
          ))}
        </ProjectCarousel>
        <div className="work__aside hidden flex-[1_0_auto] flex-col items-start gap-10 self-start desktop:sticky desktop:top-(--section-py) desktop:flex desktop:no-script:hidden">
          <div className="work__details grid w-full">
            {projects.map((project, index) => (
              <ProjectInfo
                key={project.number}
                project={project}
                layout="desktop"
                hidden={index !== 0}
                className={`work__detail [grid-area:1/1] opacity-0 transition-opacity duration-250 ease-[ease] [&.is-active]:opacity-100 ${index === 0 ? "is-active" : ""}`}
              />
            ))}
          </div>
          <div className="work__project-links grid">
            {projects.map((project, index) => (
              <div
                key={project.number}
                className={`work__project-link invisible [grid-area:1/1] [&.is-active]:visible ${index === 0 ? "is-active" : ""}`}
              >
                <ProjectLink project={project} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <noscript>
        <p
          className={`work__no-script hidden max-desktop:no-script:mt-4 max-desktop:no-script:block ${gutters}`}
        >
          Swipe or scroll sideways to see more projects.
        </p>
      </noscript>
    </section>
  );
}
