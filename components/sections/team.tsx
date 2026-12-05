import { photos } from "@/content/team";
import { Carousel } from "@/components/ui/carousel";
import { AnimatedButton } from "@/components/ui/animated-button";

export function Team() {
  return (
    <section aria-label="Team Section" className="team-section parallax-section pt-[120px] pb-[88px] md:pt-[160px] md:pb-[180px] lg:pt-[112px] lg:pb-[140px] xl:py-[100px] 2xl:py-[160px] bg-gradient-to-r from-start-team via-middle-team to-end-team rounded-t-2.5xl">
      <div className="team-section__content md:grid gap-6 mb-25 md:mb-50 md:gap-0 md:grid-cols-ratio-188-540 lg:grid-cols-ratio-340-900">
        <div className="ml-5 lg:ml-7.5 xl:ml-clamp-10-13.5 2xl:ml-clamp-13.5-17.5 mb-6 md:mb-0">
          <span className="block py-1.5 w-fit px-3 bg-[#E5E5E54D] text-subtitle xl:text-subtitle-xl 2xl:text-subtitle-2xl rounded-full">{"( Friends  )"}</span>
        </div>
        <div className="space-y-10 ml-5 md:ml-0 mr-3.75 md:mr-5 lg:mr-22 grid xl:grid-cols-3 xl:mr-clamp-30-41 2xl:mr-clamp-41-59">
          <p className="team-section_header col-span-2 text-title-h4 md:text-title-h3 xl:text-title-h2">We are proud to have these amazing people as part of our team!</p>
          <AnimatedButton target="_blank" href="https://alvacommerce.com/our-team" role="button" className="btn-line inline-flex animated-button w-fit col-span-3 team-section_link">{"Meet the whole team"}</AnimatedButton>
        </div>
        <Carousel className="relative with-drag-btn col-span-3" trackClassName="swiper team-section_images px-5 xl:px-10 h-auto"
          slideClassName="swiper-wrapper beside-viewport mt-15 md:mt-20.5 lg:mt-15 xl:mt-25 h-auto" label="Alva Commerce team" spaceBetween={20}
        >
          {photos.map((photo) => (
            <div key={photo.src} className={photo.className}>
              <picture>
                {photo.sources.map(({ srcSet, media }) => <source key={media} srcSet={srcSet} media={media} />)}
                <img decoding="async" loading="lazy" className="w-full h-full object-top object-cover scale-[1.1] select-none" src={photo.src} alt="" />
              </picture>
            </div>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
