"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  mountHeroScroll,
  mountServicesScroll,
  mountWorkScroll,
} from "./scroll-scenes";
import { mountReveals } from "./reveals";

function followAnchors(lenis: Lenis) {
  function handleClick(event: MouseEvent) {
    if (
      event.defaultPrevented ||
      event.button ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link || link.target === "_blank") return;
    const hash = link.getAttribute("href")!;
    const target = document.getElementById(hash.slice(1));
    if (!target) return;

    event.preventDefault();
    if (!target.hasAttribute("tabindex")) {
      target.tabIndex = -1;
      target.addEventListener(
        "blur",
        () => target.removeAttribute("tabindex"),
        { once: true },
      );
    }
    target.focus({ preventScroll: true });
    if (location.hash !== hash) history.pushState(null, "", hash);
    lenis.scrollTo(target);
  }
  document.addEventListener("click", handleClick);
  return () => document.removeEventListener("click", handleClick);
}

function clearMotionStyles() {
  document
    .querySelectorAll<HTMLElement>(
      ".hero__window, .hero__photo, .statement__half, .statement__char, .statement__char > span, " +
        ".wwm__list, .wwm__shot, .work__photo, .work__rail, .work__aside, .work__details, " +
        ".rv-char, .header__brand, .header__bullet, .header .btn, " +
        ".hero__block, .hero__stat, .hero__card, .tick__mark, .wwm__frame, .wwm__shot-frame, " +
        ".work__frame, .est__panel, .est__dash, .est__body, .est__cta, .footer__brand",
    )
    .forEach((element) => element.removeAttribute("style"));
  document
    .querySelectorAll(".is-in")
    .forEach((element) => element.classList.remove("is-in"));
}

export function PageMotion() {
  useLayoutEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: no-preference)");
    const root = document.documentElement;
    let cleanup = () => {};
    let first = true;
    gsap.registerPlugin(ScrollTrigger);

    function mountStaticScenes() {
      const stopServices = mountServicesScroll(false);
      const stopWork = mountWorkScroll(false);
      return () => {
        stopServices();
        stopWork();
      };
    }

    function update() {
      cleanup();
      if (!preference.matches) {
        root.removeAttribute("data-motion");
        cleanup = mountStaticScenes();
        first = false;
        return;
      }

      root.setAttribute("data-motion", "");
      const context = gsap.context(() => {});
      const lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
        syncTouch: false,
      });
      const tick = (seconds: number) => lenis.raf(seconds * 1000);
      const removeAnchorHandler = followAnchors(lenis);
      const cleanups: (() => void)[] = [];
      let refresh = 0;
      let mounted = true;

      cleanup = () => {
        mounted = false;
        cancelAnimationFrame(refresh);
        cleanups.forEach((dispose) => dispose());
        removeAnchorHandler();
        gsap.ticker.remove(tick);
        lenis.destroy();
        context.revert();
        clearMotionStyles();
        root.removeAttribute("data-motion");
      };

      try {
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(tick);
        context.add(() => {
          mountHeroScroll();
          cleanups.push(mountServicesScroll(true));
          cleanups.push(mountWorkScroll(true));
          cleanups.push(mountReveals());
        });
        const hash = first ? location.hash.slice(1) : "";
        refresh = requestAnimationFrame(() => {
          ScrollTrigger.refresh();
          const target = document.getElementById(hash);
          if (target) lenis.scrollTo(target, { immediate: true });
        });
        document.fonts.ready.then(() => {
          if (mounted) ScrollTrigger.refresh();
        });
      } catch (error) {
        cleanup();
        cleanup = mountStaticScenes();
        console.error("Could not start page animations", error);
      }
      first = false;
    }

    update();
    preference.addEventListener("change", update);
    return () => {
      preference.removeEventListener("change", update);
      cleanup();
    };
  }, []);

  return null;
}
