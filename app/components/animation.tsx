"use client";

import { motion } from "motion/react";
import { Fragment, useSyncExternalStore, type ReactNode } from "react";

const entranceSpring = {
  type: "spring",
  stiffness: 280,
  damping: 60,
  mass: 1,
} as const;
export const easeOut = [0.22, 1, 0.36, 1] as const;

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
  const preference = window.matchMedia(reducedMotionQuery);
  preference.addEventListener("change", onChange);
  return () => preference.removeEventListener("change", onChange);
}

export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => false,
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  immediate = false,
  distance = 20,
  scale = 1,
  fade = true,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
  distance?: number;
  scale?: number;
  fade?: boolean;
}) {
  const reduce = usePrefersReducedMotion();
  const target = { opacity: 1, y: 0, scale: 1 };
  return (
    <motion.div
      className={`${className} motion-reduce:transform-none! motion-reduce:opacity-100!`}
      initial={reduce ? false : { opacity: fade ? 0 : 1, y: distance, scale }}
      animate={immediate || reduce ? target : undefined}
      whileInView={immediate || reduce ? undefined : target}
      viewport={{ once: true, amount: 0.12 }}
      transition={reduce ? { duration: 0 } : { ...entranceSpring, delay }}
    >
      {children}
    </motion.div>
  );
}

export function RevealWords({
  text,
  stagger = 0.05,
}: {
  text: string;
  stagger?: number;
}) {
  const reduce = usePrefersReducedMotion();
  const words = text.split(" ");

  return (
    <>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden="true"
        initial={reduce ? false : "hidden"}
        whileInView="shown"
        viewport={{ once: true, amount: 0.5 }}
      >
        {words.map((word, index) => (
          <Fragment key={`${word}-${index}`}>
            <motion.span
              className="inline-block motion-reduce:transform-none! motion-reduce:opacity-100!"
              variants={{
                hidden: { opacity: 0, y: 10 },
                shown: { opacity: 1, y: 0 },
              }}
              transition={
                reduce
                  ? { duration: 0 }
                  : {
                      type: "spring",
                      duration: 0.3,
                      bounce: 0,
                      delay: index * stagger,
                    }
              }
            >
              {word}
            </motion.span>
            {index < words.length - 1 && " "}
          </Fragment>
        ))}
      </motion.span>
    </>
  );
}
