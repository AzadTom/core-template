"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Swiper from "swiper";
import {
  carouselQuery,
  durationInMs,
  reducedMotionQuery,
} from "@/components/motion/settings";
import { Icon } from "./icons";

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
      <div className="work__list" ref={listRef}>
        {lead}
        <div className="work__track" id="work-track">
          {children}
        </div>
      </div>
      <div className="work__nav">
        <button
          className="work__arrow"
          type="button"
          aria-label="Previous project"
          aria-controls="work-track"
          aria-disabled={edges.beginning}
          onClick={() => {
            if (!edges.beginning) swiperRef.current?.slidePrev();
          }}
        >
          <span className="work__arrow-icon work__arrow-icon--prev">
            <Icon name="arrow" />
          </span>
        </button>
        <button
          className="work__arrow"
          type="button"
          aria-label="Next project"
          aria-controls="work-track"
          aria-disabled={edges.end}
          onClick={() => {
            if (!edges.end) swiperRef.current?.slideNext();
          }}
        >
          <span className="work__arrow-icon">
            <Icon name="arrow" />
          </span>
        </button>
      </div>
    </>
  );
}
