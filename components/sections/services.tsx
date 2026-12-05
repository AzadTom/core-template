import { initialServiceIndex, services } from "@/data/services";
import { RevealText } from "@/components/ui/reveal-text";

import { container, type, wipeReveal } from "@/components/ui/styles";

const tabletPlacement = [
  "tablet:max-desktop:col-[1/8]",
  "tablet:max-desktop:col-[9/13] tablet:max-desktop:mt-40",
  "tablet:max-desktop:col-[2/7]",
  "tablet:max-desktop:col-[8/13] tablet:max-desktop:mt-32",
  "tablet:max-desktop:col-[1/6]",
  "tablet:max-desktop:col-[7/12] tablet:max-desktop:mt-40",
];

export function ServicesSection() {
  return (
    <section
      className="wwm bg-bg-dark py-(--section-py) pinned-services:h-[250svh] pinned-services:py-0"
      id="what-we-make"
      tabIndex={-1}
    >
      <div className="wwm__stage pinned-services:sticky pinned-services:top-0 pinned-services:flex pinned-services:h-svh pinned-services:flex-col pinned-services:justify-center">
        <div
          className={`${container} grid grid-cols-1 items-start gap-x-6 gap-y-4 tablet:gap-y-6 desktop:grid-cols-[minmax(0,26.625rem)_minmax(min-content,1fr)] desktop:gap-y-20 tall-services:flex-auto tall-services:grid-rows-[minmax(0,1fr)_auto_minmax(0,1fr)] tall-services:gap-y-0 tall-services:py-(--section-py-sm)`}
        >
          <p className={`wwm__eyebrow is-split ${type.section}`}>
            <RevealText text="What we make" />
          </p>
          <h2
            className={`wwm__title is-split text-text-white ${type.headingSmall}`}
          >
            <RevealText text="One shop, six kinds of work" />
          </h2>
          <div className="hidden min-w-0 desktop:block tall-services:self-center">
            <div
              className={`wwm__frame relative aspect-[426/264] w-full ${wipeReveal}`}
            >
              {services.map((service, index) => (
                <img
                  key={service.number}
                  className={`wwm__photo absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-250 ease-[ease] [&.is-shown]:opacity-100 ${index === initialServiceIndex ? "is-shown" : ""}`}
                  src={`/assets/images/${service.image}`}
                  alt={service.alt}
                  aria-hidden={index !== initialServiceIndex}
                  width={852}
                  height={528}
                  decoding="async"
                  fetchPriority="low"
                />
              ))}
            </div>
          </div>
          <div className="wwm__window relative mt-6 tablet:mt-4 desktop:mt-0 pinned-services:overflow-clip pinned-services:mask-[linear-gradient(transparent_0%,#000_25%_75%,transparent_100%)]">
            <ul className="wwm__list grid grid-cols-1 gap-x-6 gap-y-8 tablet:grid-cols-12 tablet:gap-y-20 desktop:flex desktop:flex-col desktop:gap-2">
              {services.map((service, index) => (
                <li
                  key={service.number}
                  className={`wwm__item flex flex-col items-start gap-3 text-text-white transition-opacity duration-250 ease-[ease] desktop:flex-row desktop:gap-6 desktop:opacity-20 desktop:[&.is-active]:opacity-100 ${tabletPlacement[index] ?? ""} ${index === initialServiceIndex ? "is-active" : ""}`}
                >
                  <span
                    className={`hidden w-8 flex-none pt-1.5 desktop:inline ${type.mono}`}
                  >
                    {service.number}
                  </span>
                  <span
                    className={`hidden min-w-0 desktop:inline ${type.heading}`}
                  >
                    {service.name}
                  </span>
                  <div
                    className={`wwm__shot-frame relative aspect-[852/528] w-full overflow-clip desktop:hidden ${wipeReveal}`}
                  >
                    <img
                      className="wwm__shot absolute -top-[8%] left-0 h-[116%] w-full translate-y-[var(--par,0px)] object-cover"
                      src={`/assets/images/${service.image}`}
                      alt={service.alt}
                      width={852}
                      height={528}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <p
                    className={`text-text-muted desktop:hidden ${type.monoSmall}`}
                  >
                    {service.number} — {service.caption ?? service.name}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
