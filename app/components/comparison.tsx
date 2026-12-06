"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform, type AnimationPlaybackControls } from "motion/react";
import type { Photo } from "../content/landing";
import { PhotoImage } from "./ui";

const clamp = (value: number) => Math.max(0, Math.min(value, 100));

export function Comparison({ before, after }: { before: Photo; after: Photo }) {
  const slider = useRef<HTMLDivElement>(null);
  const pointer = useRef<{ id: number; x: number; y: number; dragging: boolean } | null>(null);
  const interacted = useRef(false);
  const animation = useRef<AnimationPlaybackControls | null>(null);
  const [value, setValue] = useState(50);
  const progress = useMotionValue(50);
  const clipPath = useTransform(progress, (position) => `inset(0 ${100 - position}% 0 0)`);
  const left = useTransform(progress, (position) => `${position}%`);
  const inView = useInView(slider, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();

  useEffect(() => {
    if (inView && !reduced && !interacted.current) {
      const hint = animate(progress, [50, 57, 43, 50], { duration: 1.8, delay: 0.35, ease: "easeInOut" });
      animation.current = hint;
      return () => {
        hint.stop();
        if (!interacted.current) progress.set(50);
      };
    }
  }, [inView, reduced, progress]);

  function stopAnimation() {
    interacted.current = true;
    animation.current?.stop();
  }

  function updateFromPointer(element: HTMLDivElement, clientX: number) {
    const { left, width } = element.getBoundingClientRect();
    const position = clamp((clientX - left) / width * 100);
    progress.set(position);
    setValue(Math.round(position));
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    stopAnimation();
    const dragging = event.pointerType === "mouse";
    pointer.current = { id: event.pointerId, x: event.clientX, y: event.clientY, dragging };
    if (dragging) {
      event.currentTarget.setPointerCapture(event.pointerId);
      updateFromPointer(event.currentTarget, event.clientX);
    }
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const gesture = pointer.current;
    if (!gesture || gesture.id !== event.pointerId) return;
    if (!gesture.dragging) {
      const x = Math.abs(event.clientX - gesture.x);
      const y = Math.abs(event.clientY - gesture.y);
      if (x > 6 && x > y) {
        gesture.dragging = true;
        event.currentTarget.setPointerCapture(event.pointerId);
      } else if (y > 10) {
        pointer.current = null;
      }
    }
    if (gesture.dragging) updateFromPointer(event.currentTarget, event.clientX);
  }

  function onPointerEnd(event: PointerEvent<HTMLDivElement>) {
    if (pointer.current?.id !== event.pointerId) return;
    if (event.type === "pointerup") updateFromPointer(event.currentTarget, event.clientX);
    pointer.current = null;
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const step = event.shiftKey ? 10 : 4;
    const positions: Partial<Record<string, number>> = {
      ArrowLeft: value - step, ArrowDown: value - step,
      ArrowRight: value + step, ArrowUp: value + step,
      PageUp: value + 10, PageDown: value - 10, Home: 0, End: 100,
    };
    const next = positions[event.key];
    if (next === undefined) return;
    event.preventDefault();
    stopAnimation();
    const target = clamp(next);
    setValue(target);
    animation.current = animate(progress, target, { duration: reduced ? 0 : 0.18, ease: "easeOut" });
  }

  return (
    <div ref={slider} role="slider" tabIndex={0} aria-label="Before and after comparison" aria-orientation="horizontal"
      aria-valuemin={0} aria-valuemax={100} aria-valuenow={value} aria-valuetext={`${value}% before, ${100 - value}% after`}
      onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerEnd} onPointerCancel={onPointerEnd}
      onLostPointerCapture={(event) => {
        if (event.target === event.currentTarget) onPointerEnd(event);
      }}
      onKeyDown={onKeyDown}
      className="group relative isolate aspect-[4/3] cursor-ew-resize touch-pan-y overflow-hidden rounded-[28px] bg-sand select-none outline-none tablet:aspect-[15/8]">
      <PhotoImage photo={after} draggable={false} className="absolute inset-0" />
      <motion.div className="absolute inset-0" style={{ clipPath }}>
        <PhotoImage photo={before} draggable={false} />
      </motion.div>
      <motion.div className="pointer-events-none absolute inset-y-0 w-0" style={{ left }}>
        <div className="absolute inset-y-0 -left-px w-0.5 bg-paper" />
        <div className="absolute top-1/2 left-1/2 grid size-11 -translate-1/2 place-items-center rounded-full bg-paper shadow-[0_1px_2px_#1715122e,0_6px_18px_#17151229] group-focus-visible:ring-3 group-focus-visible:ring-ink tablet:size-12">
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-[22px]">
            <path d="m7 4.5-4 5.5 4 5.5m6-11 4 5.5-4 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </motion.div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-4 bottom-4 flex justify-between text-sm/[1.2] font-medium">
        <span className="rounded-full bg-paper/90 px-3 py-[7px]">Before</span>
        <span className="rounded-full bg-paper/90 px-3 py-[7px]">After</span>
      </div>
    </div>
  );
}
