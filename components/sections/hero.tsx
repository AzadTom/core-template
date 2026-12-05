import { AnimatedButton } from "@/components/ui/animated-button";

export function Hero() {
  return (
    <section className="hero-section relative w-full overflow-hidden">
      <div className="h-full md:pt-39 lg:pt-12.5 xl:pt-11.5 2xl:pt-15 3xl:pt-19.5">
        <div className="absolute w-full md:w-2/3 lg:w-1/2 md:top-1/2 bottom-[20%] h-fit md:-translate-y-1/2 z-10 flex flex-col gap-7.5 md:gap-10 2xl:gap-13.5 3xl:gap-19.75 px-5 lg:pl-7.5 lg:pr-0 xl:pl-10 2xl:pl-13.75 3xl:pl-19.75">
          <div className="flex flex-col gap-4 2xl:gap-5.25 3xl:gap-6.75">
            <h2 className="hero-section_header text-title-h1-mb md:text-title-h2-md lg:text-title-h2-lg xl:text-title-h1-xl 2xl:text-title-h1-2xl">
              <span className="ez-toc-section" id="boosting-your-ecommerce"></span>
              {" Boosting your eCommerce "}
              <span className="ez-toc-section-end"></span>
            </h2>
            <p className="hero-section_description text-body-2 xl:text-body-2-xl 2xl:text-body-2-2xl md:w-8/12">We constantly seek new ways to tackle your business challenges. Start with our free site audit to identify the problem</p>
          </div>
          <AnimatedButton className="btn_contact-widget animated-button btn-default-black no-underline inline-flex w-fit relative hero-section_button" wrapped>{"Let's start the project"}</AnimatedButton>
        </div>
        <div className="hero-section_img-container lg:pr-7.5 xl:pr-10 2xl:pr-13.75 3xl:pr-19.75">
          <video autoPlay playsInline className="hero-section_image bg-transparent max-w-full" muted loop preload="none" poster="/reference/theme/assets/videos/alva-hero-poster.webp">
            <source src="/reference/theme/assets/videos/alva-hero-mobile.mp4" type="video/mp4" media="(max-width: 767px)" />
            <source src="/reference/theme/assets/videos/alva-hero-optimized.mp4" type="video/mp4" />
          </video>
        </div>
      </div>
      <ul className="hero-section_badges justify-items-center absolute w-full bottom-0 z-10 grid grid-cols-2 md:grid-cols-4 lg:flex lg:flex-row justify-between items-center px-5 pb-5 md:px-6 md:pb-6 lg:px-7.5 lg:pt-21 lg:pb-7 xl:px-10 xl:pt-7.75 xl:pb-10 2xl:px-14 2xl:pt-8.5 2xl:pb-14 3xl:px-20 3xl:pt-14.75 3xl:pb-20">
        <li className="badge w-max h-11 md:h-15 2xl:h-19.5">
          <img decoding="async" src="/reference/media/Salefores.png.webp" alt="Salesforce" width="468" height="156" loading="lazy" className="w-auto h-full" />
        </li>
        <li className="badge w-max h-11 md:h-15 2xl:h-19.5">
          <img decoding="async" src="/reference/media/Magento-2.png.webp" alt="Magento" width="468" height="156" loading="lazy" className="w-auto h-full" />
        </li>
        <li className="badge w-max h-11 md:h-15 2xl:h-19.5">
          <img decoding="async" src="/reference/media/hyva.png.webp" alt="Hyvä" width="468" height="156" loading="lazy" className="w-auto h-full" />
        </li>
        <li className="badge w-max h-11 md:h-15 2xl:h-19.5">
          <img decoding="async" src="/reference/media/adobe-1.png.webp" alt="Adobe" width="468" height="156" loading="lazy" className="w-auto h-full" />
        </li>
      </ul>
    </section>
  );
}
