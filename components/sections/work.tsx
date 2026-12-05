import { projects } from "@/data/projects";
import {
  ProjectCard,
  ProjectInfo,
  ProjectLink,
} from "@/components/ui/project-card";
import { ProjectCarousel } from "@/components/ui/project-carousel";

export function WorkSection() {
  return (
    <section className="work" id="work" tabIndex={-1}>
      <div className="container container--padded work__inner">
        <h2 className="work__rail">
          <span className="section-label work__rail-label">Work</span>
        </h2>
        <ProjectCarousel
          lead={
            <div className="work__lead" aria-hidden="true">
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
        <div className="work__aside">
          <div className="work__details">
            {projects.map((project, index) => (
              <ProjectInfo
                key={project.number}
                project={project}
                layout="desktop"
                hidden={index !== 0}
                className={`work__detail${index === 0 ? " is-active" : ""}`}
              />
            ))}
          </div>
          <div className="work__project-links">
            {projects.map((project, index) => (
              <div
                key={project.number}
                className={`work__project-link${index === 0 ? " is-active" : ""}`}
              >
                <ProjectLink project={project} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <noscript>
        <p className="work__no-script container--padded">
          Swipe or scroll sideways to see more projects.
        </p>
      </noscript>
    </section>
  );
}
