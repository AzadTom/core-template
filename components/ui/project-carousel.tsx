"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Swiper from "swiper";
import {
  carouselQuery,
  durationInMs,
  reducedMotionQuery,
} from "@/components/motion/settings";
import { Icon } from "./icons";

const arrowStyle =
  "flex size-11 cursor-pointer items-center justify-center bg-bg-white text-text-primary transition-opacity duration-150 ease-[ease] aria-disabled:cursor-default aria-disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export function ProjectCarousel({
  children,
  lead,
}: {
  children: ReactNode;
  lead: ReactNode;
}) {
  const listRef = useRef<HTMLDivElement>(null);
  const swiperRef = useRef<Swiper | null>(null);
  const [edges, setEdges] = useState({ beginning: true, end: false });

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const mobile = matchMedia(carouselQuery);
    const reduced = matchMedia(reducedMotionQuery);
    const speed = () =>
      reduced.matches ? 0 : durationInMs("--motion-carousel");
    const updateEdges = (swiper: Swiper) => {
      setEdges({ beginning: swiper.isBeginning, end: swiper.isEnd });
    };
    const sync = () => {
      if (mobile.matches && !swiperRef.current) {
        swiperRef.current = new Swiper(list, {
          wrapperClass: "work__track",
          slideClass: "work__row",
          slidesPerView: 1,
          spaceBetween: 16,
          speed: speed(),
          breakpoints: {
            480: { slidesPerView: 1.5 },
            768: { slidesPerView: 2 },
          },
          on: { progress: updateEdges, init: updateEdges },
        });
      } else if (!mobile.matches && swiperRef.current) {
        swiperRef.current.destroy(true, true);
        swiperRef.current = null;
      }
    };
    const updateSpeed = () => {
      if (swiperRef.current) swiperRef.current.params.speed = speed();
    };
    const onFocus = (event: FocusEvent) => {
      const swiper = swiperRef.current;
      if (!swiper || !(event.target instanceof HTMLElement)) return;
      const slide = event.target.closest<HTMLElement>(".work__row");
      const index = slide ? swiper.slides.indexOf(slide) : -1;
      if (index >= 0) swiper.slideTo(index);
    };
    // Load photos before they are needed for a swipe or a desktop reveal.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        list
          .querySelectorAll<HTMLImageElement>('img[loading="lazy"]')
          .forEach((image) => {
            image.loading = "eager";
          });
        observer.disconnect();
      },
      { rootMargin: "100% 0px" },
    );

    observer.observe(list);
    mobile.addEventListener("change", sync);
    reduced.addEventListener("change", updateSpeed);
    list.addEventListener("focusin", onFocus);
    sync();
    return () => {
      observer.disconnect();
      mobile.removeEventListener("change", sync);
      reduced.removeEventListener("change", updateSpeed);
      list.removeEventListener("focusin", onFocus);
      swiperRef.current?.destroy(true, true);
      swiperRef.current = null;
    };
  }, []);

  return (
    <>
      <div
        className="work__list group/carousel flex min-w-0 flex-none touch-pan-y flex-col gap-10 desktop:flex-[0_41rem] desktop:touch-auto max-desktop:no-script:touch-auto max-desktop:no-script:snap-x max-desktop:no-script:snap-mandatory max-desktop:no-script:overflow-x-auto"
        ref={listRef}
      >
        {lead}
        <div
          className="work__track flex box-content desktop:contents max-desktop:group-[&:not(.swiper-initialized)]/carousel:gap-4"
          id="work-track"
        >
          {children}
        </div>
      </div>
      <div className="work__nav flex gap-2 self-center desktop:hidden no-script:hidden">
        <button
          className={arrowStyle}
          type="button"
          aria-label="Previous project"
          aria-controls="work-track"
          aria-disabled={edges.beginning}
          onClick={() => {
            if (!edges.beginning) swiperRef.current?.slidePrev();
          }}
        >
          <span className="flex rotate-180">
            <Icon name="arrow" />
          </span>
        </button>
        <button
          className={arrowStyle}
          type="button"
          aria-label="Next project"
          aria-controls="work-track"
          aria-disabled={edges.end}
          onClick={() => {
            if (!edges.end) swiperRef.current?.slideNext();
          }}
        >
          <span className="flex">
            <Icon name="arrow" />
          </span>
        </button>
      </div>
    </>
  );
}
