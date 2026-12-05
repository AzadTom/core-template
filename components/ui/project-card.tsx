import type { Project } from "@/data/projects";
import { LinkButton } from "./link-button";

export function ProjectLink({ project }: { project: Project }) {
  return (
    <LinkButton
      href={project.href}
      label="View Project"
      icon="light"
      title={
        project.href === "#work" ? "Returns to the projects section" : undefined
      }
    />
  );
}

export function ProjectInfo({
  project,
  className = "",
  layout,
  hidden,
}: {
  project: Project;
  className?: string;
  layout: "mobile" | "desktop" | "placeholder";
  hidden?: boolean;
}) {
  const mobile = layout === "mobile";
  const Place = layout === "placeholder" ? "p" : "h3";

  return (
    <div className={`work__text ${className}`.trim()} aria-hidden={hidden}>
      {!mobile && <p className="section-label">Project {project.number}</p>}
      {mobile && <p className="t-body">{project.wood}</p>}
      <div className="work__names">
        <Place
          className={`work__place ${mobile ? "t-heading-sm" : "t-heading-md"}`}
        >
          {project.place}
        </Place>
        <p className={`work__piece ${mobile ? "t-title-sm" : "t-title"}`}>
          {project.piece}
        </p>
      </div>
      {!mobile && <p className="t-body">{project.wood}</p>}
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const image = `/assets/images/${project.image}`;

  return (
    <article className="work__row">
      <p className="section-label work__number">Project {project.number}</p>
      <div className="work__frame">
        <img
          className="work__photo"
          src={`${image}.webp`}
          srcSet={`${image}-768.webp 768w, ${image}.webp 1312w`}
          sizes="(min-width: 992px) 41rem, (min-width: 768px) 46vw, (min-width: 480px) 61vw, calc(100vw - 2rem)"
          alt={project.alt}
          width={1312}
          height={1510}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="work__meta">
        <ProjectInfo project={project} layout="mobile" />
        <ProjectLink project={project} />
      </div>
    </article>
  );
}
