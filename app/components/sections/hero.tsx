"use client";

import { useRef } from "react";
import { motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import { booking, portraits, type Photo } from "../../content/landing";
import { ButtonLink, Label, lead, PhotoImage } from "../ui";
import { easeOut, Reveal } from "../motion";

const focusPositions = [
  "object-[50%_30%]", "object-[50%_30%]", "object-[50%_20%]", "object-top",
  "object-[50%_20%]", "object-center", "object-[50%_20%]", "object-[50%_40%]",
  "object-[50%_30%]", "object-[50%_20%]",
];
const portraitSettings = {
  mobile: { width: 176, gap: 14, depth: 0.18, speed: 16, distance: 100, tile: "-ml-[88px] h-[220px] w-[176px]" },
  tablet: { width: 200, gap: 18, depth: 0.24, speed: 20, distance: 120, tile: "-ml-[100px] h-[250px] w-[200px]" },
  desktop: { width: 210, gap: 22, depth: 0.30, speed: 22, distance: 140, tile: "-ml-[105px] h-[263px] w-[210px]" },
};
type PortraitSettings = (typeof portraitSettings)[keyof typeof portraitSettings];

function PortraitTile({ photo, index, offset, viewport, settings, drift, reduced }: {
  photo: Photo; index: number; offset: number; viewport: MotionValue<number>;
  settings: PortraitSettings; drift: MotionValue<number>; reduced: boolean | null;
}) {
  const step = settings.width + settings.gap;
  const loop = 2 * portraits.length * step;
  const x = useTransform(() => {
    const middle = loop / 2;
    const center = offset * step - drift.get();
    return ((center + middle) % loop + loop) % loop - middle;
  });
  const y = useTransform(() => {
    const width = viewport.get();
    const distance = Math.abs(x.get()) / Math.max(1, width / 2);
    const excess = Math.max(0, distance - 1);
    return -Math.min(340, settings.depth * width) * (distance ** 2 - excess ** 2);
  });
  const delay = 0.45 + Math.abs(offset) * 0.09;
  return (
    <motion.div className={`pointer-events-auto absolute bottom-0 left-1/2 ${settings.tile}`} style={{ x, y }}>
      <motion.div
        className="size-full motion-reduce:transform-none! motion-reduce:opacity-100!"
        initial={reduced ? false : { opacity: 0, y: settings.distance, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 110, damping: 21, delay, opacity: { duration: 0.45, ease: easeOut, delay } }}
      >
        <motion.div className="size-full overflow-hidden rounded-[28px] bg-sand"
          whileHover={reduced ? undefined : { scale: 1.03 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}>
          <PhotoImage photo={photo} draggable={false} loading={Math.abs(offset) <= 3 ? "eager" : "lazy"}
            className={focusPositions[index]} />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function PortraitTrack({ settings, className, width }: { settings: PortraitSettings; className: string; width: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const elapsed = useRef(0);
  const speedFactor = useRef(0);
  const hovered = useRef(false);
  const drift = useMotionValue(0);
  const viewport = useMotionValue(width);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { amount: 0.05 });

  useAnimationFrame((_, delta) => {
    if (!ref.current || !inView || ref.current.clientWidth === 0) return;
    viewport.set(ref.current.clientWidth);
    if (reduced) {
      drift.set(0);
      return;
    }
    const seconds = Math.min(delta, 64) / 1000;
    elapsed.current += seconds;
    if (elapsed.current < 1.3) return;
    speedFactor.current += ((hovered.current ? 0.2 : 1) - speedFactor.current) * Math.min(1, seconds * 3.2);
    drift.set(drift.get() + settings.speed * speedFactor.current * seconds);
  });

  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 select-none ${className}`}
      onPointerEnter={() => { hovered.current = true; }} onPointerLeave={() => { hovered.current = false; }}>
      {Array.from({ length: portraits.length * 2 }, (_, tile) => {
        const offset = tile - portraits.length;
        const index = tile % portraits.length;
        return <PortraitTile key={tile} {...{ index, offset, viewport, settings, drift, reduced }} photo={portraits[index]} />;
      })}
    </div>
  );
}

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="overflow-clip pt-7 tablet:pt-8">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center px-5 text-center tablet:px-8 desktop:px-10">
        <Reveal onMount delay={0.05} distance={12}>
          <Label className="text-copy">Crescent Dental Studio, Seattle</Label>
        </Reveal>
        <h1 id="hero-title" className="mt-[18px] text-[clamp(32px,11.8vw,46px)]/[1.02] font-medium tracking-[-.03em] tablet:mt-5 tablet:text-[76px] desktop:text-[100px]">
          <Reveal as="span" className="block" onMount delay={0.1} duration={1} distance={26}>Come as you are,{" "}</Reveal>
          <Reveal as="span" className="block" onMount delay={0.19} duration={1} distance={26}>
            leave <span className="relative inline-block">smiling.
              <motion.svg aria-hidden="true" viewBox="0 0 100 16" preserveAspectRatio="none"
                className="pointer-events-none absolute top-[calc(100%+3px)] left-0 h-2 w-full overflow-visible text-peach tablet:top-[calc(100%+9px)] tablet:h-3 desktop:top-[calc(100%+14px)] desktop:h-4">
                <motion.path d="M1 2 Q50 25 99 2" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"
                  vectorEffect="non-scaling-stroke" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                  transition={{ duration: 0.85, delay: 0.65, ease: easeOut }} className="motion-reduce:[stroke-dasharray:none]!" />
              </motion.svg>
            </span>
          </Reveal>
        </h1>
        <Reveal onMount delay={0.45} duration={0.9} distance={16}
          className="mt-[26px] grid justify-items-center gap-7 tablet:mt-8 desktop:mt-[34px]">
          <p className={`max-w-[520px] text-copy ${lead}`}>
            However long it’s been, you’re welcome here. Expect kind, careful dentistry with no lectures and no surprise bills.
          </p>
          <div className="flex flex-wrap justify-center gap-2.5 tablet:gap-3">
            <ButtonLink href={booking.href}>{booking.label}</ButtonLink>
            <ButtonLink href="/treatments" tone="light">See treatments</ButtonLink>
          </div>
        </Reveal>
      </div>
      <div className="relative z-10 h-[344px] tablet:h-[362px] desktop:h-[365px]">
        <PortraitTrack settings={portraitSettings.mobile} width={390} className="tablet:hidden" />
        <PortraitTrack settings={portraitSettings.tablet} width={1024} className="hidden tablet:block desktop:hidden" />
        <PortraitTrack settings={portraitSettings.desktop} width={1440} className="hidden desktop:block" />
      </div>
    </section>
  );
}
