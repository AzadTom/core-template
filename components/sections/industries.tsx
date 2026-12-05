import { industryCards } from "@/content/industries";
import { AnimatedButton } from "@/components/ui/animated-button";

export function Industries() {
  return (
    <section className="industry-section parallax-section industry-wrap overflow-hidden border-box">
      <div className="grid w-full items-start overflow-hidden border-box gap-6 pl-5 pt-25 md:pt-40 lg:pt-41.75 xl:pt-clamp-75-99 2xl:pt-clamp-99-136 pr-3.75 md:pr-5 lg:pr-34 xl:pl-10 md:grid-cols-ratio-180-548 xl:pr-clamp-40-50.75 2xl:pr-clamp-50.75-80.75 md:gap-0 lg:grid-cols-ratio-245-618 xl:grid-cols-ratio-340-900 pb-68 md:pb-79.25 lg:pb-120.75 xl:pb-clamp-95-122 2xl:pb-clamp-122-166.375">
        <p className="py-1.5 text-white w-fit px-3 bg-[#E5E5E54D] text-subtitle xl:text-subtitle-xl 2xl:text-subtitle-2xl rounded-full inline-block">{"( Industry  )"}</p>
        <div className="flex flex-col gap-y-10 xl:gap-y-clamp-10-15 2xl:gap-y-15-18.75 max-w-[900px]">
          <p className="industry-section_header text-white text-title-h4 md:text-title-h3 xl:text-title-h2">B2B, B2C, fashion, retail, manufacturing, web3, healthcare and more – just a glimpse of the industries we serve.</p>
          <AnimatedButton target="_self" href="https://alvacommerce.com/industries/" role="button" className="btn-line inline-flex animated-button w-fit text-white industry-section_link">{"See the industries we work in"}</AnimatedButton>
        </div>
      </div>
      <div data-stack-2="" className="industry-wrap__inner absolute bottom-0 left-2">
        <div className="industry-content industry-content--2">
          {industryCards.map((card, index) => (
            <div key={index} className="industry-card">
              <img className="industry-card__img" src={card.image} srcSet={card.srcSet} sizes="auto, (max-width: 767px) 45vw, 248px" width="360" height="518" loading="lazy" decoding="async" alt="" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
