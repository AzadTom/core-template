"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { easeOut } from "./motion";

const digits = "0123456789";

function reel(start: string, target: string) {
  const from = digits.indexOf(start);
  const to = digits.indexOf(target);
  if (from < 0) return [" ", ...digits.slice(0, to + 1)];
  const direction = from <= to ? 1 : -1;
  return Array.from({ length: Math.abs(to - from) + 1 }, (_, i) => digits[from + i * direction]);
}

export function RollingNumber({ value, start, suffix = "", delay }: {
  value: string; start: string; suffix?: string; delay: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.9, margin: "0px 0px -8% 0px" });
  const reduced = useReducedMotion();

  return (
    <span ref={ref} className="inline-block whitespace-pre">
      <span className="sr-only">{value}{suffix}</span>
      <span aria-hidden="true">
        {[...value].map((digit, index) => {
          if (!digits.includes(digit)) return <span key={index}>{digit}</span>;
          const frames = reel(start[index], digit);
          return (
            <span key={index} className="relative inline-block h-[1em] overflow-hidden align-bottom">
              <span className="invisible motion-reduce:visible">{digit}</span>
              <motion.span
                className="absolute inset-x-0 top-0 block text-center motion-reduce:hidden"
                animate={{ y: inView && !reduced ? `${-(frames.length - 1) / frames.length * 100}%` : 0 }}
                transition={{ duration: 1.6, delay: delay + index * 0.07, ease: easeOut }}
              >
                {frames.map((frame) => <span key={frame} className="block">{frame}</span>)}
              </motion.span>
            </span>
          );
        })}
        {suffix}
      </span>
    </span>
  );
}
