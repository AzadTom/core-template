"use client";

import {
  animate,
  AnimatePresence,
  motion,
  useInView,
  useScroll,
  useMotionValueEvent,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { aboutCopy, aboutImages, stats, type Metric } from "../content/landing";
import {
  Reveal,
  easeOut,
  usePrefersReducedMotion,
} from "../components/animation";
import { Picture } from "../components/picture";
import { container } from "../components/styles";

const petalAngles = [
  "rotate-0",
  "-rotate-[25deg]",
  "-rotate-[51deg]",
  "-rotate-[76deg]",
  "-rotate-[101deg]",
  "-rotate-[127deg]",
  "-rotate-[152deg]",
];

function Stat({ value, suffix, label, decimals = 0 }: Metric) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.5 });
  const reduce = usePrefersReducedMotion();
  const [current, setCurrent] = useState(value);

  useEffect(() => {
    if (!visible || reduce) return;
    const count = animate(0, value, {
      duration: 1.55,
      ease: easeOut,
      onUpdate: setCurrent,
    });
    return () => count.stop();
  }, [reduce, value, visible]);

  return (
    <div ref={ref} className="grid gap-2 laptop:gap-3">
      <dt className="order-last text-[15px]/[1.4] font-medium laptop:text-[16.95px]/[1.4]">
        {label}
      </dt>
      <dd className="text-[35px]/[1.1] font-medium text-lime laptop:text-[42px]/[1.1]">
        <span className="sr-only">
          {value.toFixed(decimals)}
          {suffix}
        </span>
        <span aria-hidden="true">
          {(reduce ? value : current).toFixed(decimals)}
          <span className="text-[.66em]">{suffix}</span>
        </span>
      </dd>
    </div>
  );
}

export function About() {
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start end", "end start"],
  });
  const reduce = usePrefersReducedMotion();
  const [imageIndex, setImageIndex] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (!reduce)
      setImageIndex(
        Math.min(
          aboutImages.length - 1,
          Math.max(0, Math.floor((progress - 0.28) * 12)),
        ),
      );
  });
  const photo = aboutImages[reduce ? 0 : imageIndex];

  return (
    <section
      id="about"
      ref={section}
      aria-labelledby="about-title"
      className="px-5 pt-5 pb-16 tablet:px-10 tablet:pb-[72px] laptop:px-[60px] laptop:pb-20 wide:pb-[100px]"
    >
      <div
        className={`${container} flex flex-col gap-11 tablet:gap-[100px] laptop:gap-36`}
      >
        <Reveal
          distance={-20}
          className="flex justify-between text-[12.3px]/[1.55] font-medium text-lime laptop:text-[13.2px]/[1.55]"
        >
          <h2 id="about-title">About</h2>
          <span>Est. 2005</span>
        </Reveal>
        <div className="flex flex-col items-center gap-11 tablet:gap-[60px] laptop:gap-40">
          <Reveal className="flex max-w-[643px] flex-col items-center gap-8 text-center text-[17.5px]/[1.4] font-medium text-lime laptop:text-[18.75px]/[1.4] wide:text-[20px]/[1.4]">
            <span className="relative block size-[30px]" aria-hidden="true">
              {petalAngles.map((angle) => (
                <span
                  key={angle}
                  className={`absolute inset-y-px left-[9px] w-3 rounded-full border border-current ${angle}`}
                />
              ))}
            </span>
            <p>{aboutCopy}</p>
          </Reveal>
          <div className="grid w-full grid-cols-1 items-center gap-y-8 tablet:justify-items-center laptop:grid-cols-[1fr_300px_1fr] laptop:gap-x-8">
            <dl className="order-2 grid w-full gap-8 pt-3 tablet:max-w-[60%] tablet:grid-cols-2 laptop:order-1 laptop:max-w-none laptop:grid-cols-[max-content_max-content] laptop:gap-[min(5vw,72px)] laptop:pt-0">
              {stats.slice(0, 2).map((stat) => (
                <Stat key={stat.label} {...stat} />
              ))}
            </dl>
            <div
              aria-hidden="true"
              className="relative order-1 h-[350px] w-full overflow-hidden rounded-[4px] tablet:w-[300px] laptop:order-2"
            >
              <AnimatePresence initial={false}>
                <motion.div
                  key={photo.src}
                  className="absolute inset-0"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.42, ease: easeOut }}
                >
                  <Picture
                    photo={{ ...photo, alt: "" }}
                    className="size-full"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            <dl className="order-3 grid w-full gap-8 tablet:max-w-[60%] tablet:grid-cols-2 laptop:max-w-none laptop:grid-cols-[max-content_max-content] laptop:justify-end laptop:gap-[min(5vw,72px)]">
              {stats.slice(2).map((stat) => (
                <Stat key={stat.label} {...stat} />
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
