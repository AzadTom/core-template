import type { Project } from "@/data/projects";
import { type, wipeReveal } from "./styles";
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
    <div
      className={`flex w-full flex-col gap-4 phone:gap-5 tablet:gap-6 ${className}`}
      aria-hidden={hidden}
    >
      {!mobile && <p className={type.section}>Project {project.number}</p>}
      {mobile && <p className={type.body}>{project.wood}</p>}
      <div className="flex flex-col gap-2">
        <Place
          className={`text-text-white ${mobile ? type.headingSmall : type.headingMedium}`}
        >
          {project.place}
        </Place>
        <p className={`text-text-dim ${mobile ? type.titleSmall : type.title}`}>
          {project.piece}
        </p>
      </div>
      {!mobile && <p className={type.body}>{project.wood}</p>}
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const image = `/assets/images/${project.image}`;

  return (
    <article className="work__row flex flex-none flex-col gap-6 tablet:gap-7 desktop:gap-0 max-desktop:no-script:snap-start max-desktop:group-[&:not(.swiper-initialized)]/carousel:w-full phone:max-desktop:group-[&:not(.swiper-initialized)]/carousel:w-[calc(66.6667%-0.333333rem)] tablet:max-desktop:group-[&:not(.swiper-initialized)]/carousel:w-[calc(50%-0.5rem)]">
      <p className={`desktop:hidden desktop:no-script:block ${type.section}`}>
        Project {project.number}
      </p>
      <div
        className={`work__frame relative aspect-[5/4] w-full overflow-clip phone:aspect-[4/3] tablet:aspect-[3/2] desktop:aspect-[656/610] ${wipeReveal}`}
      >
        <img
          className="work__photo absolute top-0 left-0 h-[120%] w-full translate-y-[calc(var(--drift,0.5)*-16.6667%)] object-cover"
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
      <div className="flex flex-col items-start gap-7 phone:gap-8 desktop:hidden desktop:no-script:flex">
        <ProjectInfo project={project} layout="mobile" />
        <ProjectLink project={project} />
      </div>
    </article>
  );
}
