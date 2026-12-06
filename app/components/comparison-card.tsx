"use client";

import { motion } from "motion/react";
import { useState } from "react";
import type { Comparison } from "../content/landing";
import { usePrefersReducedMotion } from "./animation";
import { Picture } from "./picture";

export function ComparisonCard({
  images,
  index,
  className = "",
}: {
  images: Comparison;
  index: number;
  className?: string;
}) {
  const [after, setAfter] = useState(false);
  const reduce = usePrefersReducedMotion();

  return (
    <figure
      className={`relative isolate overflow-hidden rounded-[4px] bg-panel ${className}`}
    >
      <div className="absolute inset-0" aria-hidden={after}>
        <Picture photo={images.before} className="size-full" />
      </div>
      <motion.div
        initial={false}
        animate={{ opacity: after ? 1 : 0 }}
        transition={{ duration: reduce ? 0 : 0.28 }}
        className="absolute inset-0"
        aria-hidden={!after}
      >
        <Picture photo={images.after} className="size-full" />
      </motion.div>
      <div
        role="group"
        aria-label={`Transformation ${index + 1} photos`}
        className="absolute bottom-4 left-4 flex items-center gap-0.5 rounded-xl bg-navy p-1"
      >
        {([false, true] as const).map((isAfter) => (
          <button
            key={String(isAfter)}
            type="button"
            aria-pressed={after === isAfter}
            onClick={() => setAfter(isAfter)}
            className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-[13px]/5 font-medium focus-visible:outline-2 focus-visible:outline-lime ${after === isAfter ? "bg-paper text-black" : "text-cream hover:bg-white/10"}`}
          >
            {isAfter ? "After" : "Before"}
          </button>
        ))}
      </div>
    </figure>
  );
}
