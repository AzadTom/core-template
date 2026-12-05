import { AnimatedButton } from "@/components/ui/animated-button";

export function Approach() {
  return (
    <section className="approach md:grid gap-6 mt-[111px] relative md:mt-[180px] lg:mt-[172px] md:grid-cols-ratio-188-540 xl:mt-clamp-65-86.75 2xl:mt-clamp-86.75-114.5 pb-25 md:pb-51 lg:pb-50.5 xl:pb-clamp-65.5-86.75 2xl:pb-clamp-86.75-115 pl-5 pr-3.75 md:pr-5 lg:pl-7.5 lg:pr-22 xl:pl-clamp-10-13.5 2xl:pl-clamp-13.5-17.5 xl:pr-clamp-30-41 2xl:pr-clamp-41-59 md:gap-0 lg:grid-cols-ratio-340-940">
      <div className="mb-6 md:mb-0">
        <div className="approach_badge w-fit block py-1.5 px-3 bg-[#E5E5E54D] text-subtitle xl:text-subtitle-xl 2xl:text-subtitle-2xl rounded-full">{"( Our approach  )"}</div>
      </div>
      <div className="space-y-10 xl:space-y-clamp-10-13.75">
        <p className="approach_title text-title-h4 md:text-title-h3 xl:text-title-h2">Alva Commerce is a B2B and B2C digital tools partner that does much more than “completes the tasks”.</p>
        <div className="approach_description flex flex-col gap-y-10 xl:gap-y-10-15 lg:px-37 xl:px-clamp-50-66 2xl:pl-clamp-66-88 2xl:pr-clamp-66-84.75">
          <div className="space-y-2.5 text-body-1 xl:text-body-1-xl 2xl:text-body-1-2xl">
            <p>We are one of those who always starve for new ways to tackle your business challenges.</p>
            <p>As your partner we aim to guide you on your way to achieving any of your ecommerce goals. Our team becomes your team, and the promotion of your business becomes our concern.</p>
            <p>Every business owner would like to get a combination of top-notch expertise in Magento with an outside the box approach. That’s why we consider our mission is to make ecommerce accessible, efficient, and stable for everyone.</p>
          </div>
          <AnimatedButton target="_blank" href="https://alvacommerce.com/contact" role="button" className="btn-line inline-flex animated-button w-fit custom-link">{"Start a project"}</AnimatedButton>
        </div>
      </div>
      <div id="approach_labels-container" className="w-full absolute -bottom-35 overflow-hidden"></div>
    </section>
  );
}
