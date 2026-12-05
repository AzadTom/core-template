import { projects } from "@/content/projects";
import { Carousel } from "@/components/ui/carousel";
import { ProjectCard } from "@/components/ui/project-card";
import { AnimatedButton } from "@/components/ui/animated-button";

export function FeaturedProjects() {
  return (
    <section className="featured-projects relative pt-20 md:pt-20 lg:pt-28 xl:pt-project-wrapper-xl 3xl:pt-project-wrapper-2xl">
      <div className="mb-8 md:mb-8.75 lg:mb-7.5 px-5 lg:px-7.5 xl:px-10 2xl:px-14 3xl:px-20 xl:mb-10 2xl:mb-13.75 3xl:mb-20 flex flex-col md:flex-row gap-6 justify-between items-baseline">
        <h2 className="featured-projects_title text-title-h3-mb md:text-title-h4 lg:text-title-h3-mb xl:text-title-h3-xl 2xl:text-title-h3-2xl">
          <span className="ez-toc-section" id="featured-projects"></span>
          {" Featured projects "}
          <span className="ez-toc-section-end"></span>
        </h2>
        <AnimatedButton target="_self" href="https://alvacommerce.com/case-studies" role="button" className="btn-line inline-flex animated-button w-fit custom-link">{"See more projects"}</AnimatedButton>
      </div>
      <Carousel className="relative with-drag-btn" trackClassName="swiper featured-projects_slides h-auto px-5 lg:px-7.5 xl:px-10 2xl:px-14 3xl:px-20"
          slideClassName="swiper-wrapper h-auto with-drag-btn projects-list beside-viewport" label="Featured projects" list
        >
          {projects.map((project) => <ProjectCard key={project.href} project={project} />)}
        </Carousel>
    </section>
  );
}
