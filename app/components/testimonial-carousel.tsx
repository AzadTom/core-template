"use client";

import { animate } from "motion/react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { testimonials, type Testimonial } from "../content/landing";
import { usePrefersReducedMotion } from "./animation";
import { Picture } from "./picture";
import { focus } from "./styles";

const slideWidth = "w-full shrink-0 laptop:w-[calc((100%-20px)/2)]";

function TestimonialCard({ image, quote, author }: Testimonial) {
  return (
    <figure className="flex min-h-[463px] flex-col gap-8 rounded-[4px] bg-panel p-5 tablet:min-h-[390px] tablet:flex-row tablet:p-6 laptop:min-h-[375px]">
      <Picture
        photo={image}
        className="h-[163px] w-[150px] rounded-[4px] tablet:h-[280px] tablet:w-[38%] laptop:h-[327px] laptop:w-[230px] laptop:max-w-[40%]"
      />
      <div className="flex flex-1 flex-col gap-4 tablet:py-4 laptop:py-6">
        <div aria-label="5 out of 5 stars" role="img" className="flex">
          {Array.from({ length: 5 }, (_, index) => (
            <img key={index} src="/enamel/star.svg" alt="" className="size-4" />
          ))}
        </div>
        <blockquote className="text-[17.5px]/[1.4] font-medium laptop:text-[18.75px]/[1.4]">
          {quote}
        </blockquote>
        <figcaption className="mt-auto pt-3 font-medium">{author}</figcaption>
      </div>
    </figure>
  );
}

export function TestimonialCarousel() {
  const track = useRef<HTMLUListElement>(null);
  const animation = useRef<ReturnType<typeof animate> | null>(null);
  const reduce = usePrefersReducedMotion();
  const [position, setPosition] = useState(0);

  useEffect(() => () => animation.current?.stop(), []);

  function slide(direction: number) {
    const list = track.current;
    if (!list || !list.children[1]) return;
    animation.current?.stop();
    const step =
      list.children[1].getBoundingClientRect().left -
      list.children[0].getBoundingClientRect().left;
    let index = Math.round(list.scrollLeft / step);

    // The repeated cards at the end match the starting view, so resetting here is invisible.
    if (direction > 0 && index === testimonials.length) {
      list.scrollLeft = 0;
      index = 0;
    } else if (direction < 0 && index === 0) {
      index = testimonials.length;
      list.scrollLeft = step * index;
    }

    const next = step * (index + direction);
    if (reduce) {
      list.scrollLeft = next;
      return;
    }
    animation.current = animate(list.scrollLeft, next, {
      type: "spring",
      stiffness: 200,
      damping: 40,
      mass: 1,
      onUpdate: (value) => {
        list.scrollLeft = value;
      },
    });
  }

  function syncPosition() {
    const list = track.current;
    if (!list || !list.children[1]) return;
    const step =
      list.children[1].getBoundingClientRect().left -
      list.children[0].getBoundingClientRect().left;
    setPosition(Math.round(list.scrollLeft / step) % testimonials.length);
  }

  function handleKeys(event: KeyboardEvent<HTMLUListElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    slide(event.key === "ArrowLeft" ? -1 : 1);
  }

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Patient testimonials"
    >
      <ul
        ref={track}
        tabIndex={0}
        aria-label="Testimonials, use left and right arrow keys to browse"
        onKeyDown={handleKeys}
        onScroll={syncPosition}
        onPointerDown={() => animation.current?.stop()}
        className={`flex gap-5 overflow-x-auto overscroll-x-contain [scrollbar-width:none] ${focus}`}
      >
        {testimonials.map((item) => (
          <li key={item.author} className={slideWidth}>
            <TestimonialCard {...item} />
          </li>
        ))}
        {testimonials.slice(0, 2).map((item, index) => (
          <li
            key={`repeat-${item.author}`}
            aria-hidden="true"
            className={`${slideWidth} ${index === 1 ? "hidden laptop:block" : ""}`}
          >
            <TestimonialCard {...item} />
          </li>
        ))}
      </ul>
      <p className="sr-only" aria-live="polite">
        Testimonial {position + 1} of {testimonials.length}
      </p>
      <div className="mt-7 flex justify-end gap-2 laptop:mt-3.5 laptop:gap-2.5">
        {(
          [
            [-1, "Previous testimonial", "left"],
            [1, "Next testimonial", "right"],
          ] as const
        ).map(([direction, label, arrow]) => (
          <button
            type="button"
            key={arrow}
            aria-label={label}
            onClick={() => slide(direction)}
            className={`grid size-10 cursor-pointer place-items-center rounded-lg bg-white/10 hover:bg-white/20 ${focus}`}
          >
            <img
              src={`/enamel/arrow-${arrow}.svg`}
              alt=""
              className="size-10"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
