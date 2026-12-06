import { consultation } from "../content/landing";
import { contact, site } from "../content/navigation";
import { RevealWords } from "../components/animation";
import { ButtonLink } from "../components/button";
import { container, heading } from "../components/styles";

export function Consultation() {
  return (
    <section
      id="consultation"
      aria-labelledby="consultation-title"
      className="px-5 py-10 tablet:px-10 tablet:py-[60px] laptop:p-[50px] wide:p-[60px]"
    >
      <div
        className={`${container} relative isolate flex flex-col gap-4 overflow-hidden rounded-lg tablet:min-h-[760px] tablet:justify-end tablet:p-3 wide:min-h-[790px]`}
      >
        <picture className="block h-[450px] overflow-hidden rounded-[4px] tablet:absolute tablet:inset-0 tablet:-z-10 tablet:h-full">
          <source media="(min-width: 810px)" srcSet={consultation.image.src} />
          <img
            src={consultation.mobileImage.src}
            alt={consultation.image.alt}
            decoding="async"
            loading="lazy"
            className="size-full object-cover object-center brightness-[.8] tablet:object-[77.7%_17.9%] laptop:object-[64.4%_34.1%] wide:object-[65.7%_36.7%]"
          />
        </picture>
        <div className="grid gap-6 rounded-[4px] bg-panel px-6 py-8 tablet:grid-cols-2 tablet:items-center tablet:gap-8 tablet:bg-deep tablet:p-8 laptop:grid-cols-[minmax(0,1fr)_minmax(0,461px)] laptop:p-11">
          <div className="grid max-w-[425px] gap-4 max-tablet:max-w-[270px]">
            <h2
              id="consultation-title"
              className={`${heading} max-tablet:text-balance`}
            >
              <RevealWords text={consultation.title} stagger={0.04} />
            </h2>
            <p>{consultation.description}</p>
          </div>
          <div className="grid justify-items-start gap-4">
            <p className="max-w-[245px] max-tablet:text-balance tablet:max-w-none">
              {consultation.note}
            </p>
            <ul className="grid gap-2">
              {consultation.benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-2">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="size-4 shrink-0"
                  >
                    <path d="m4 12 5 5L21 5" />
                  </svg>
                  {benefit}
                </li>
              ))}
            </ul>
            <div className="flex w-full flex-col gap-2 laptop:w-auto laptop:flex-row">
              <ButtonLink href={contact}>Book A Consultation</ButtonLink>
              <ButtonLink href={`${site}/team`} tone="secondary">
                Talk to our Team
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
