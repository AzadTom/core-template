import { initialServiceIndex, services } from "@/data/services";
import { RevealText } from "@/components/ui/reveal-text";

export function ServicesSection() {
  return (
    <section className="wwm" id="what-we-make" tabIndex={-1}>
      <div className="wwm__stage">
        <div className="container container--padded wwm__inner">
          <p className="section-label wwm__eyebrow is-split">
            <RevealText text="What we make" />
          </p>
          <h2 className="wwm__title t-heading-sm is-split">
            <RevealText text="One shop, six kinds of work" />
          </h2>
          <div className="wwm__media">
            <div className="wwm__frame">
              {services.map((service, index) => (
                <img
                  key={service.number}
                  className={`wwm__photo${index === initialServiceIndex ? " is-shown" : ""}`}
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
          <div className="wwm__window">
            <ul className="wwm__list">
              {services.map((service, index) => (
                <li
                  key={service.number}
                  className={`wwm__item${index === initialServiceIndex ? " is-active" : ""}`}
                >
                  <span className="wwm__num t-mono">{service.number}</span>
                  <span className="wwm__label t-heading">{service.name}</span>
                  <div className="wwm__shot-frame">
                    <img
                      className="wwm__shot"
                      src={`/assets/images/${service.image}`}
                      alt={service.alt}
                      width={852}
                      height={528}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <p className="wwm__caption t-mono-sm">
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
