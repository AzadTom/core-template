"use client";

import { motion, useReducedMotion } from "motion/react";
import { useSyncExternalStore, type ReactNode } from "react";

const phoneQuery = "(width < 810px)";
function subscribeToPhoneLayout(callback: () => void) {
  const query = window.matchMedia(phoneQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

export function usePhoneLayout() {
  return useSyncExternalStore(
    subscribeToPhoneLayout,
    () => window.matchMedia(phoneQuery).matches,
    () => false,
  );
}

export const easeOut = [0.22, 1, 0.36, 1] as const;
export const disclosureTransition = { duration: 0.32, ease: easeOut };

export function Reveal({ children, className = "", delay = 0, duration = 0.8, distance = 24, onMount = false, as = "div" }: {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  distance?: number;
  onMount?: boolean;
  as?: "div" | "span";
}) {
  const reduced = useReducedMotion();
  const Element = as === "span" ? motion.span : motion.div;
  const visible = { opacity: 1, y: 0 };
  return (
    <Element
      className={`motion-reduce:transform-none! motion-reduce:opacity-100! ${className}`}
      initial={reduced ? false : { opacity: 0, y: distance }}
      animate={onMount || reduced ? visible : undefined}
      whileInView={onMount || reduced ? undefined : visible}
      viewport={{ once: true, amount: 0.15 }}
      transition={reduced ? { duration: 0 } : { delay, duration, ease: easeOut }}
    >
      {children}
    </Element>
  );
}

export function Disclosure({ children, open, id, className = "" }: {
  children: ReactNode; open: boolean; id: string; className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      id={id}
      aria-hidden={!open}
      inert={!open}
      className="overflow-hidden"
      initial={false}
      animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
      transition={reduced ? { duration: 0 } : disclosureTransition}
    >
      <div className={className}>{children}</div>
    </motion.div>
  );
}
