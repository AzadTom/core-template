"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Swiper from "swiper";
import { FreeMode, Keyboard } from "swiper/modules";

type CarouselProps = {
  children: ReactNode;
  className: string;
  trackClassName: string;
  slideClassName: string;
  label: string;
  list?: boolean;
  spaceBetween?: number;
};

export function Carousel({ children, className, trackClassName, slideClassName, label, list, spaceBetween = 0 }: CarouselProps) {
  const viewport = useRef<HTMLDivElement>(null);
  const Track = list ? "ul" : "div";

  useEffect(() => {
    if (!viewport.current) return;
    const swiper = new Swiper(viewport.current, {
      modules: [FreeMode, Keyboard],
      grabCursor: true,
      freeMode: { enabled: true, momentum: true },
      keyboard: { enabled: true, onlyInViewport: true },
      slidesPerView: "auto",
      spaceBetween,
      speed: 1000,
    });
    return () => swiper.destroy();
  }, [spaceBetween]);

  return (
    <div className={className}>
      <div ref={viewport} className={trackClassName} role="region" aria-label={label} tabIndex={0}>
        <Track className={slideClassName}>{children}</Track>
      </div>
      <div className="btn-drag btn-with-arrows" aria-hidden="true">Drag</div>
    </div>
  );
}
