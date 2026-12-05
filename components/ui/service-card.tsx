import { AnimatedButton } from "./animated-button";
import { ServiceAnimation } from "./service-animation";

export type Service = {
  theme: string;
  number: string;
  title: string;
  paragraphs: string[];
  tags: { label: string; className: string }[];
  href: string;
  animation: string;
};

export function ServiceCard({ service }: { service: Service }) {
  return (
    <div className="service-card_container">
      <div className={service.theme}>
        <div className="relative px-6 py-10 md:px-10 md:py-15 lg:p-0">
          <div className="flex-col md:w-full lg:m-0 lg:absolute lg:top-1/2 lg:-translate-y-1/2 lg:left-13.75 xl:left-clamp-20-26.5 2xl:left-clamp-26.5-36.25 lg:w-97.5 xl:w-clamp-135-156.25 2xl:w-clamp-156.25-208.75 justify-start items-start gap-6 lg:gap-8 xl:gap-clamp-8-10.75 2xl:gap-clamp-10.75-14 inline-flex">
            <div className="service-card_badge self-stretch text-black text-subtitle xl:text-subtitle-xl 2xl:text-subtitle-2xl">{service.number}</div>
            <div className="flex-col justify-start items-start gap-4 xl:gap-clamp-4-5 2xl:clamp-5-7.5 flex">
              <div className="service-card_title text-black text-title-h7 md:text-title-h5 xl:text-title-h4-xl 2xl:text-title-h4-2xl">{service.title}</div>
              <div className="service-card_description space-y-2.5 text-grey-dark text-body-1 xl:text-body-1-xl 2xl:text-body-1-2xl">{service.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
            </div>
            <div className="justify-start items-start gap-3 inline-flex">
              <ul className="service-card_labels flex gap-2 w-full flex-wrap">{service.tags.map(({ label, className }, index) => <li key={`${label}-${index}`} className={className}><p>{label}</p></li>)}</ul>
            </div>
            <div className="flex service-card_buttons items-baseline gap-4 xl:gap-8.5 2xl:">
              <AnimatedButton role="button" href="https://alvacommerce.com/contact" className="animated-button btn-default-black no-underline inline-flex w-fit relative service-card_button animated-button btn-default-black w-fit" target="_self" wrapped>{"Start Project"}</AnimatedButton>
              <AnimatedButton target="_self" href={service.href} role="button" className="btn-line inline-flex animated-button w-fit service-card_button">{"Learn More"}</AnimatedButton>
            </div>
          </div>
        </div>
        <ServiceAnimation name={service.animation} className="service-card_lottie-container w-full flex justify-center items-center" />
      </div>
    </div>
  );
}
