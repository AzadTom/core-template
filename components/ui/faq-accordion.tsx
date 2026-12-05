"use client";

import { useRef, type MouseEvent } from "react";
import type { Faq } from "@/data/faq";
import { durationInMs, reducedMotionQuery } from "@/components/motion/settings";
import { Icon } from "./icons";

import { type } from "./styles";

function isExpanded(item: HTMLDetailsElement) {
  return item.open && !item.classList.contains("is-closing");
}

export function FaqAccordion({ items }: { items: readonly Faq[] }) {
  const list = useRef<HTMLDivElement>(null);

  function toggle(event: MouseEvent<HTMLDetailsElement>) {
    const item = event.currentTarget;
    if (!(event.target instanceof Element) || event.target.closest("a")) return;
    const selection = getSelection();
    if (
      selection &&
      !selection.isCollapsed &&
      item.contains(selection.anchorNode)
    )
      return;

    const entries =
      list.current?.querySelectorAll<HTMLDetailsElement>(".faq__item");
    if (!entries) return;
    event.preventDefault();
    const opening = !isExpanded(item);
    const reduced = matchMedia(reducedMotionQuery).matches;
    const tokens = getComputedStyle(document.documentElement);
    const duration = durationInMs("--motion-accordion");
    const easing = tokens.getPropertyValue("--motion-ease").trim();

    function animate(entry: HTMLDetailsElement, expand: boolean) {
      const panel = entry.querySelector<HTMLElement>(".faq__panel");
      if (!panel) return;
      const from = entry.open ? panel.getBoundingClientRect().height : 0;
      panel.getAnimations().forEach((animation) => animation.cancel());
      entry.classList.toggle("is-closing", !expand && !reduced);
      entry.open = expand || !reduced;
      if (reduced) return;

      const to = expand ? panel.getBoundingClientRect().height : 0;
      const animation = panel.animate(
        { height: [`${from}px`, `${to}px`] },
        {
          duration,
          easing,
          fill: "forwards",
        },
      );
      animation.onfinish = () => {
        entry.open = expand;
        entry.classList.remove("is-closing");
        animation.cancel();
      };
    }

    for (const entry of entries) {
      // Native grouping is the fallback until the animated accordion is used.
      entry.removeAttribute("name");
      if (opening && entry !== item && isExpanded(entry)) animate(entry, false);
    }
    animate(item, opening);
  }

  return (
    <div
      className="flex min-w-0 flex-none flex-col desktop:flex-[40.8125rem]"
      ref={list}
    >
      {items.map((faq, index) => (
        <details
          className="faq__item group/faq cursor-pointer border-b border-border py-6 tablet:py-7 desktop:py-8 [&:first-of-type]:pt-0"
          key={faq.number}
          name="faq"
          open={index === 0}
          onClick={toggle}
        >
          <summary className="faq__q flex min-h-11 list-none items-center gap-4 phone:gap-6 tablet:min-h-0 tablet:items-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
            <span
              className={`w-7 flex-none text-text-white phone:w-8 ${type.mono}`}
            >
              {faq.number}
            </span>
            <h3
              className={`min-w-0 flex-auto pt-0.5 text-text-white ${type.titleSmall}`}
            >
              {faq.question}
            </h3>
            <span
              className="flex size-6 flex-none items-center justify-center text-text-white desktop:pointer-fine:group-hover/faq:text-accent"
              aria-hidden="true"
            >
              <span className="hidden group-[&[open]:not(.is-closing)]/faq:block">
                <Icon name="minus" />
              </span>
              <span className="group-[&[open]:not(.is-closing)]/faq:hidden">
                <Icon name="plus" />
              </span>
            </span>
          </summary>
          <div className="faq__panel hidden overflow-clip group-open/faq:block">
            <p className={`pt-3 pl-11 phone:pl-14 ${type.body}`}>
              {faq.answer}
            </p>
          </div>
        </details>
      ))}
    </div>
  );
}
