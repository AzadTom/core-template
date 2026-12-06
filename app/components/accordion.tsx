"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import type { Disclosure } from "../content/landing";
import { easeOut, usePrefersReducedMotion } from "./animation";

export function Accordion({
  items,
  initiallyOpen = null,
  compact = false,
}: {
  items: readonly Disclosure[];
  initiallyOpen?: number | null;
  compact?: boolean;
}) {
  const [open, setOpen] = useState(initiallyOpen);
  const id = useId();
  const reduce = usePrefersReducedMotion();

  return (
    <div className={`grid ${compact ? "gap-[5px]" : "gap-1.5"}`}>
      {items.map(({ title, description }, index) => {
        const expanded = open === index;
        const panel = `${id}-panel-${index}`;
        return (
          <div
            key={title}
            className={`overflow-hidden rounded-[4px] ${expanded ? "bg-panel-open" : "bg-panel"}`}
          >
            <button
              type="button"
              className="flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left font-medium text-lime hover:bg-white/5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-lime"
              aria-expanded={expanded}
              aria-controls={panel}
              onClick={() => setOpen(expanded ? null : index)}
            >
              <span>{title}</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                className={`size-6 shrink-0 motion-safe:transition-transform ${expanded ? "rotate-45" : ""}`}
              >
                <path d="M5 12h14M12 5v14" />
              </svg>
            </button>
            <div id={panel} inert={!expanded} aria-hidden={!expanded}>
              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: reduce ? 0 : 0.28, ease: easeOut }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5">{description}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        );
      })}
    </div>
  );
}
