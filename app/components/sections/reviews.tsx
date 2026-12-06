"use client";

import { useRef, type PointerEvent } from "react";
import { useAnimationFrame, useInView, useReducedMotion } from "motion/react";
import { reviews, type Review } from "../../content/landing";
import { Reveal } from "../motion";
import { container, focus, heading, Label, PhotoImage, sectionSpace, smallHeading, Stars } from "../ui";

function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="flex min-h-[359px] w-[296px] shrink-0 flex-col rounded-[28px] bg-white p-8 tablet:min-h-[342px] tablet:w-[340px] desktop:min-h-[322px] desktop:w-96">
      <Stars />
      <blockquote className={`mt-6 ${smallHeading}`}>{review.quote}</blockquote>
      <figcaption className="mt-auto flex items-center gap-3.5 pt-7">
        <span className="block size-12 shrink-0 overflow-hidden rounded-full bg-sand"><PhotoImage photo={review.photo} draggable={false} /></span>
        <span className="grid gap-0.5">
          <span className="text-sm/[1.2] font-medium">{review.name}</span>
          <span className="text-sm/[1.45] text-muted">{review.visit}</span>
        </span>
      </figcaption>
    </figure>
  );
}

function ReviewTicker() {
  const rail = useRef<HTMLDivElement>(null);
  const original = useRef<HTMLUListElement>(null);
  const hovering = useRef(false);
  const position = useRef(0);
  const drag = useRef<{ x: number; start: number } | null>(null);
  const pending = useRef(false);
  const touchActive = useRef(false);
  const reduced = useReducedMotion();
  const inView = useInView(rail, { amount: 0.2 });

  useAnimationFrame((_, delta) => {
    const element = rail.current;
    const loop = original.current?.offsetWidth;
    if (!element || !loop || !inView || reduced || drag.current || touchActive.current || element.matches(":focus-visible")) return;
    const speed = hovering.current ? 34 * 0.3 : 34;
    position.current = (position.current + Math.min(delta, 64) * speed / 1000) % loop;
    pending.current = true;
    element.scrollLeft = position.current;
  });

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    drag.current = { x: event.clientX, start: event.currentTarget.scrollLeft };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const gesture = drag.current;
    if (!gesture) return;
    const next = gesture.start + gesture.x - event.clientX;
    const loop = original.current?.offsetWidth ?? 0;
    event.currentTarget.scrollLeft = reduced || !loop ? next : ((next % loop) + loop) % loop;
    position.current = event.currentTarget.scrollLeft;
  }

  return (
    <div ref={rail} tabIndex={0} role="region" aria-label="Patient reviews"
      className={`flex cursor-grab overflow-x-auto overscroll-x-contain select-none [scrollbar-width:none] active:cursor-grabbing motion-safe:[mask-image:linear-gradient(90deg,transparent,black_7%,black_93%,transparent)] ${focus}`}
      onPointerEnter={() => { hovering.current = true; }} onPointerLeave={() => { hovering.current = false; }}
      onPointerDown={startDrag} onPointerMove={moveDrag}
      onPointerUp={() => { drag.current = null; }} onLostPointerCapture={() => { drag.current = null; }}
      onTouchStart={() => { touchActive.current = true; }}
      onTouchEnd={() => { touchActive.current = false; }}
      onTouchCancel={() => { touchActive.current = false; }}
      onScroll={(event) => {
        const current = event.currentTarget.scrollLeft;
        if (!pending.current || Math.abs(current - position.current) > 1) position.current = current;
        pending.current = false;
      }}>
      <ul ref={original} className="flex w-max shrink-0 gap-3 pr-3 tablet:gap-6 tablet:pr-6">
        {reviews.map((review) => <li key={review.name}><ReviewCard review={review} /></li>)}
      </ul>
      <ul aria-hidden="true" className="flex w-max shrink-0 gap-3 pr-3 motion-reduce:hidden tablet:gap-6 tablet:pr-6">
        {reviews.map((review) => <li key={review.name}><ReviewCard review={review} /></li>)}
      </ul>
    </div>
  );
}

export function Reviews() {
  return (
    <section aria-labelledby="reviews-title" className={sectionSpace}>
      <div className="overflow-hidden rounded-[36px] bg-sand py-[72px] tablet:rounded-[48px] tablet:py-24 desktop:rounded-[64px] desktop:py-[120px]">
        <Reveal className={`flex flex-col items-center gap-4 text-center tablet:gap-5 ${container}`}>
          <Label className="text-copy">Kind words</Label>
          <h2 id="reviews-title" className={`max-w-[720px] ${heading}`}>Nervous on the way in, smiling on the way out.</h2>
          <div className="mt-2 flex flex-col items-center gap-2.5 text-sm/[1.2] font-medium tablet:flex-row tablet:gap-3">
            <Stars />
            <p>4.9 out of 5 <span className="text-copy">across 1,240 Google reviews</span></p>
          </div>
        </Reveal>
        <Reveal distance={4} className="mt-9 tablet:mt-12 desktop:mt-16"><ReviewTicker /></Reveal>
      </div>
    </section>
  );
}
