import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { carouselQuery, desktopQuery } from "./settings";

const clamp = gsap.utils.clamp(0, 1);

export function mountHeroScroll() {
  const pin = document.querySelector<HTMLElement>(".hero__pin")!;
  const windowFrame = pin.querySelector<HTMLElement>(".hero__window")!;
  const photo = pin.querySelector(".hero__photo")!;
  const statement = document.querySelector<HTMLElement>(".statement")!;
  const start = statement.querySelector(".statement__half--start");
  const end = statement.querySelector(".statement__half--end");
  const letters = statement.querySelectorAll<HTMLElement>(".statement__char");
  const dissolve = gsap.timeline({ paused: true });

  letters.forEach((letter, index) => {
    const at = 0.1 + index * 0.008;
    dissolve.to(
      letter,
      {
        backgroundColor: "var(--motion-reveal-color)",
        duration: 0.09,
        ease: "power2.in",
      },
      at,
    );
    dissolve.to(
      letter.firstElementChild,
      { opacity: 0, duration: 0.09, ease: "power2.in" },
      at,
    );
    dissolve.to(
      letter,
      { opacity: 0, duration: 0.12, ease: "power2.inOut" },
      at + 0.12,
    );
  });

  function render({ progress }: ScrollTrigger) {
    const horizontal = Math.min(1, progress * 2);
    gsap.set(windowFrame, {
      clipPath: progress
        ? `inset(${progress * 25}% ${horizontal * 50}%)`
        : "none",
    });
    gsap.set(photo, { scale: 1 + progress * 0.5 });
    const offset = innerWidth * 0.6 * (1 - horizontal);
    gsap.set(start, { x: -offset });
    gsap.set(end, { x: offset });
    dissolve.progress(clamp((progress * 3 - 1.67) / 0.33));
  }

  ScrollTrigger.create({
    trigger: statement,
    start: "top top",
    end: () => `+=${pin.clientHeight * 3}`,
    onUpdate: render,
    onRefresh: render,
  });
}

export function mountServicesScroll(motion: boolean) {
  const section = document.querySelector<HTMLElement>(".wwm")!;
  const stage = section.querySelector<HTMLElement>(".wwm__stage")!;
  const viewport = section.querySelector<HTMLElement>(".wwm__window")!;
  const list = section.querySelector<HTMLElement>(".wwm__list")!;
  const items = Array.from(list.querySelectorAll<HTMLElement>(".wwm__item"));
  const photos = section.querySelectorAll(".wwm__photo");
  const mobilePhotos = section.querySelectorAll<HTMLElement>(".wwm__shot");
  const mobile = matchMedia(carouselQuery);
  let active = -1;

  function render() {
    const bounds = section.getBoundingClientRect();
    if (bounds.bottom < 0 || bounds.top > innerHeight) return;
    let index = 0;

    if (getComputedStyle(stage).position === "sticky") {
      const travel = Math.max(1, bounds.height - stage.offsetHeight);
      const position = clamp(-bounds.top / travel) * (items.length - 1);
      const before = Math.floor(position);
      const after = Math.min(items.length - 1, before + 1);
      const center = (item: HTMLElement) =>
        item.offsetTop + item.offsetHeight / 2;
      const midpoint = gsap.utils.interpolate(
        center(items[before]),
        center(items[after]),
        position - before,
      );
      list.style.transform = `translate3d(0, ${viewport.clientHeight / 2 - midpoint}px, 0)`;
      index = Math.round(position);
    } else {
      list.style.transform = "";
      let distance = Infinity;
      items.forEach((item, itemIndex) => {
        const { top, height } = item.getBoundingClientRect();
        const delta = Math.abs(top + height / 2 - innerHeight / 2);
        if (delta < distance) {
          distance = delta;
          index = itemIndex;
        }
      });
    }

    if (motion && mobile.matches) {
      mobilePhotos.forEach((photo) => {
        const { top, bottom, height } =
          photo.parentElement!.getBoundingClientRect();
        if (bottom < 0 || top > innerHeight) return;
        const progress = clamp((innerHeight - top) / (innerHeight + height));
        photo.style.setProperty(
          "--par",
          `${((progress - 0.5) * 0.14 * height).toFixed(1)}px`,
        );
      });
    }

    if (active === index) return;
    active = index;
    items.forEach((item, itemIndex) =>
      item.classList.toggle("is-active", itemIndex === index),
    );
    photos.forEach((photo, photoIndex) => {
      photo.classList.toggle("is-shown", photoIndex === index);
      photo.setAttribute("aria-hidden", String(photoIndex !== index));
    });
  }

  return onViewportChange(render);
}

export function mountWorkScroll(motion: boolean) {
  const section = document.querySelector<HTMLElement>(".work")!;
  const list = section.querySelector<HTMLElement>(".work__list")!;
  const aside = section.querySelector<HTMLElement>(".work__aside")!;
  const rail = section.querySelector<HTMLElement>(".work__rail")!;
  const details = section.querySelector<HTMLElement>(".work__details")!;
  const links = section.querySelector<HTMLElement>(".work__project-links");
  const panels = details.querySelectorAll(".work__detail");
  const projectLinks = links?.querySelectorAll(".work__project-link");
  const frames = list.querySelectorAll(".work__frame");
  const desktop = matchMedia(desktopQuery);
  let active = -1;

  function updateDetail() {
    if (!desktop.matches) return;
    const bounds = section.getBoundingClientRect();
    if (bounds.bottom < 0 || bounds.top > innerHeight) return;
    const sidebar = aside.getBoundingClientRect();
    const center = sidebar.top + sidebar.height / 2;
    let index = 0;
    frames.forEach((frame, frameIndex) => {
      if (frame.getBoundingClientRect().top <= center) index = frameIndex;
    });
    if (active === index) return;
    active = index;
    panels.forEach((panel, panelIndex) => {
      panel.classList.toggle("is-active", panelIndex === index);
      panel.setAttribute("aria-hidden", String(panelIndex !== index));
    });
    projectLinks?.forEach((projectLink, linkIndex) => {
      projectLink.classList.toggle("is-active", linkIndex === index);
    });
  }

  if (motion) {
    const photos = list.querySelectorAll<HTMLElement>(".work__photo");
    function updateDrift({ progress }: ScrollTrigger) {
      photos.forEach((photo) =>
        photo.style.setProperty("--drift", progress.toFixed(4)),
      );
    }
    ScrollTrigger.create({
      trigger: list,
      start: "top bottom",
      end: "bottom top",
      onUpdate: updateDrift,
      onRefresh: updateDrift,
    });

    const ease = gsap.parseEase("power2.inOut");
    let horizontalOffset = 0;
    let listOffset = 0;
    let stickyTop = 0;

    function measure() {
      gsap.set(details, { x: 0 });
      gsap.set([aside, rail], { y: 0 });
      horizontalOffset = desktop.matches
        ? list.getBoundingClientRect().left - aside.getBoundingClientRect().left
        : 0;
      listOffset =
        list.getBoundingClientRect().top - section.getBoundingClientRect().top;
      stickyTop = innerHeight * 0.12;
      aside.style.top = rail.style.top = desktop.matches
        ? `${stickyTop}px`
        : "";
    }

    function render({ progress }: ScrollTrigger) {
      if (!desktop.matches) {
        gsap.set(details, { x: 0 });
        gsap.set([aside, rail], { y: 0 });
        return;
      }
      const start = innerHeight * 0.25;
      const runway = innerHeight * 0.13;
      const travel = progress * 2 * runway;
      const easedTop = start - travel + travel ** 2 / (4 * runway);
      gsap.set(details, {
        x: horizontalOffset * (1 - ease(clamp(travel / (innerHeight * 0.15)))),
      });
      gsap.set([aside, rail], {
        y: easedTop - Math.max(start - travel, stickyTop),
      });
      updateDetail();
    }

    measure();
    ScrollTrigger.create({
      trigger: section,
      start: () => `top top+=${0.25 * innerHeight - listOffset}`,
      end: () => `top top+=${-0.01 * innerHeight - listOffset}`,
      onRefreshInit: measure,
      onUpdate: render,
      onRefresh: render,
    });
  }

  return onViewportChange(updateDetail);
}

function onViewportChange(render: () => void) {
  let frame = 0;
  let active = true;
  const schedule = () => {
    if (!active || frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      render();
    });
  };
  addEventListener("scroll", schedule, { passive: true });
  addEventListener("resize", schedule);
  document.fonts.ready.then(schedule);
  render();

  return () => {
    active = false;
    removeEventListener("scroll", schedule);
    removeEventListener("resize", schedule);
    cancelAnimationFrame(frame);
  };
}
