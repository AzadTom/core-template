"use client";

import { useRef, type MouseEvent } from "react";
import type { Faq } from "@/data/faq";
import { durationInMs, reducedMotionQuery } from "@/components/motion/settings";
import { Icon } from "./icons";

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
    <div className="faq__list" ref={list}>
      {items.map((faq, index) => (
        <details
          className="faq__item"
          key={faq.number}
          name="faq"
          open={index === 0}
          onClick={toggle}
        >
          <summary className="faq__q">
            <span className="faq__num t-mono">{faq.number}</span>
            <h3 className="faq__question t-title-sm">{faq.question}</h3>
            <span className="faq__icon" aria-hidden="true">
              <span className="faq__icon-open">
                <Icon name="minus" />
              </span>
              <span className="faq__icon-closed">
                <Icon name="plus" />
              </span>
            </span>
          </summary>
          <div className="faq__panel">
            <p className="faq__a t-body">{faq.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
