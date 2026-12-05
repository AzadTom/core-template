export type Project = {
  title: string;
  summary: string;
  href: string;
  image: string;
  srcSet: string;
  alt: string;
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <li className="featured-projects_slide project-card md:aspect-[1 / 1.89] lg:aspect-384/455 w-[320px] md:w-[500px] lg:w-[384px] xl:w-[540px] 2xl:w-[721px] h-fit grow-1 mr-5 md:mr-7.5 lg:mr-5 xl:mr-7.5 2xl:mr-9.25 3xl:mr-11.75 swiper-slide select-none shrink-0">
      <a href={project.href} className="flex flex-col gap-3.5 md:gap-5 lg:gap-4 xl:gap-6 2xl:gap-8 3xl:gap-10">
        <img width="1280" height="1280" src={project.image} className="w-full h-[380px] md:h-[583px] lg:h-[455px] xl:h-[640px] 2xl:h-[845px] object-cover rounded-2xl hover:rounded-5xl 2xl:hover:rounded-6.5xl 2xl:rounded-2.5xl 3xl:rounded-3.5xl overflow-hidden transition-all delay-150 duration-500" alt={project.alt} loading="lazy" decoding="async" sizes="auto, (max-width: 767px) 320px, (max-width: 1023px) 500px, (max-width: 1279px) 384px, (max-width: 1535px) 540px, 721px" srcSet={project.srcSet || undefined} />
        <ul className="absolute left-6 bottom-6 flex flex-wrap gap-2"></ul>
        <div className="w-full text-title-h6-mb md:text-title-h8 lg:text-body-text1-pc xl:text-title-h8-xl 2xl:text-title-h8-2xl">
          <p className="mb-0.75 2xl:mb-1">{project.title}</p>
          <p className="text-grey">{project.summary}</p>
        </div>
      </a>
    </li>
  );
}
