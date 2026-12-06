"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { services } from "../content/landing";
import { site } from "../content/navigation";
import { Accordion } from "../components/accordion";
import { Reveal } from "../components/animation";
import { ButtonLink } from "../components/button";
import { Picture } from "../components/picture";
import {
  container,
  focus,
  gutters,
  heading,
  sectionGap,
  sectionSpace,
  subheading,
} from "../components/styles";

export function Services() {
  const [active, setActive] = useState(services[0].id);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", () => {
    const readingLine = window.innerHeight * 0.4;
    const current = services.findLast(
      ({ id }) =>
        (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <
        readingLine,
    );
    setActive(current?.id ?? services[0].id);
  });

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className={`${gutters} ${sectionSpace}`}
    >
      <div className={`${container} ${sectionGap} flex flex-col items-center`}>
        <div className="grid justify-items-center gap-5 text-center">
          <Reveal>
            <h2 id="services-title" className={heading}>
              Our Services
            </h2>
          </Reveal>
          <p className="max-w-[260px] text-balance tablet:max-w-[410px]">
            Everything your smile needs, under one roof. From your first
            cleaning to a complete transformation, it&apos;s all here.
          </p>
        </div>
        <div className="flex w-full justify-between">
          <nav
            aria-label="Service categories"
            className="sticky top-20 hidden w-[195px] shrink-0 self-start tablet:block laptop:w-[206px]"
          >
            <ul className="grid gap-5">
              {services.map(({ id, title }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? "location" : undefined}
                    className={`flex items-center gap-1.5 font-medium ${focus} ${active === id ? "text-cream" : "text-cream/65 hover:text-cream"}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`block h-px bg-current motion-safe:transition-[width] ${active === id ? "w-[22px]" : "w-0"}`}
                    />
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="grid w-full gap-[60px] tablet:w-[65%] laptop:w-[80%] laptop:gap-[120px] wide:gap-40">
            {services.map(({ id, title, description, image, treatments }) => (
              <article
                id={id}
                key={id}
                className="grid min-w-0 scroll-mt-20 gap-8 tablet:gap-10 laptop:grid-cols-2 laptop:gap-0 wide:grid-cols-[45%_1fr]"
              >
                <Reveal
                  distance={0}
                  scale={1.05}
                  className="h-[400px] overflow-hidden rounded-[4px] tablet:h-[480px] laptop:h-[600px] wide:h-[680px]"
                >
                  <Picture photo={image} className="size-full" />
                </Reveal>
                <div className="flex min-w-0 flex-col gap-8 tablet:gap-10 laptop:gap-11 laptop:pt-5 laptop:pl-[60px] wide:gap-20 wide:pt-10 wide:pl-20">
                  <div className="grid justify-items-start gap-6">
                    <div className="grid max-w-[406px] gap-4">
                      <h3 className={subheading}>{title}</h3>
                      <p>{description}</p>
                    </div>
                    <ButtonLink
                      href={`${site}/services/${id}`}
                      tone="secondary"
                      className="min-w-[135px]"
                    >
                      Learn More
                    </ButtonLink>
                  </div>
                  <Accordion items={treatments} />
                </div>
              </article>
            ))}
          </div>
        </div>
        <ButtonLink href={`${site}/services`}>View All Services</ButtonLink>
      </div>
    </section>
  );
}
