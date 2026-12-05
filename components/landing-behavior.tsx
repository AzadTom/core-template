"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import SplitType from "split-type";
import { ContactDialog } from "./sections/audit-form";
import { initializeControls, initializeHoverMotion } from "./motion/controls";
import { horizontalLoop } from "./motion/horizontal-loop";
import { heroMotion } from "./motion/heroMotion";
import { projectMotion } from "./motion/projectMotion";
import { approachMotion } from "./motion/approachMotion";
import { serviceMotion } from "./motion/serviceMotion";
import { industryMotion } from "./motion/industryMotion";
import { teamMotion } from "./motion/teamMotion";
import { parallaxMotion } from "./motion/parallaxMotion";
import { contactMotion } from "./motion/contactMotion";

export function LandingBehavior() {
  useEffect(() => {
    const events = new AbortController();
    const { signal } = events;
    const preferences = window.matchMedia("(prefers-reduced-motion: reduce)");
    const preloader = document.querySelector<HTMLElement>(".preloader");

    initializeControls(signal);
    if (preferences.matches) {
      if (preloader) preloader.style.display = "none";
      document.querySelector(".approach")?.classList.add("approach--matter-disabled");
      return () => events.abort();
    }

    const finishIntro = () => {
      if (preloader) preloader.style.display = "none";
      document.body.classList.remove("no-scroll");
      document.documentElement.classList.remove("no-scroll");
    };

    document.documentElement.classList.add("landing-motion");
    const introTimer = window.setTimeout(finishIntro, 2500);
    gsap.registerPlugin(ScrollTrigger);

    const splitHeadings: SplitType[] = [];
    const splitText = (target: HTMLElement, settings: ConstructorParameters<typeof SplitType>[1]) => {
      const split = new SplitType(target, settings);
      splitHeadings.push(split);
      return split;
    };
    const dependencies = { gsap, ScrollTrigger, splitText, horizontalLoop, signal };

    const lenis = new Lenis({ prevent: (node) => node.id === "modal" || node.closest("dialog") !== null });
    const tick = (seconds: number) => lenis.raf(seconds * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);

    window.addEventListener("landing-menu", (event) => {
      if (event instanceof CustomEvent && event.detail) lenis.stop();
      else lenis.start();
    }, { signal });

    const context = gsap.context(() => {
      heroMotion(dependencies);
      projectMotion(dependencies);
      approachMotion(dependencies);
      serviceMotion(dependencies);
      industryMotion(dependencies);
      teamMotion(dependencies);
      parallaxMotion(dependencies);
      contactMotion(dependencies);
      const blog = document.querySelector(".blog-posts");
      if (blog) {
        gsap.from(blog.querySelectorAll(".blog-posts_title, .blog-posts_blog-post-preview"), {
          autoAlpha: 0,
          y: 24,
          stagger: 0.08,
          duration: 0.55,
          scrollTrigger: { trigger: blog, start: "top 85%", once: true },
        });
      }
      initializeHoverMotion(signal);

      let previousDirection = 0;
      ScrollTrigger.create({
        start: "top top",
        end: "max",
        onUpdate: ({ direction }) => {
          if (direction === previousDirection) return;
          previousDirection = direction;
          gsap.to("header", { autoAlpha: direction > 0 ? 0 : 1, overwrite: true });
        },
      });
    });

    void Promise.all([import("matter-js"), import("./motion/approachLabels")]).then(([matter, labels]) => {
      if (!signal.aborted) labels.approachLabels({ Matter: matter.default, ScrollTrigger, signal });
    }).catch(() => {
      if (!signal.aborted) document.querySelector(".approach")?.classList.add("approach--matter-disabled");
    });

    void document.fonts.ready.then(() => {
      if (!signal.aborted) ScrollTrigger.refresh();
    });

    return () => {
      events.abort();
      window.clearTimeout(introTimer);
      finishIntro();
      document.documentElement.classList.remove("landing-motion");
      gsap.ticker.remove(tick);
      lenis.destroy();
      context.revert();
      splitHeadings.forEach((heading) => heading.revert());
    };
  }, []);

  return <ContactDialog />;
}
