import { scrollInfo } from "motion";
import { carouselQuery, cubicInOut, desktopQuery } from "./settings";

const clamp = (value: number) => Math.max(0, Math.min(1, value));

export function mountHeroScroll() {
  const pin = document.querySelector<HTMLElement>(".hero__pin")!;
  const windowFrame = pin.querySelector<HTMLElement>(".hero__window")!;
  const photo = pin.querySelector<HTMLElement>(".hero__photo")!;
  const statement = document.querySelector<HTMLElement>(".statement")!;
  const start = statement.querySelector<HTMLElement>(
    ".statement__half--start",
  )!;
  const end = statement.querySelector<HTMLElement>(".statement__half--end")!;
  const letters = Array.from(
    statement.querySelectorAll<HTMLElement>(".statement__char"),
    (letter) => ({
      letter,
      glyph: letter.firstElementChild as HTMLElement,
    }),
  );
  const dissolveDuration = 0.34 + (letters.length - 1) * 0.008;
  let lastProgress = -1;
  let lastWidth = 0;

  function render() {
    const progress = clamp(
      -statement.getBoundingClientRect().top / (pin.clientHeight * 3),
    );
    if (
      innerWidth === lastWidth &&
      progress === lastProgress &&
      (progress === 0 || progress === 1)
    )
      return;
    lastProgress = progress;
    lastWidth = innerWidth;
    const horizontal = Math.min(1, progress * 2);
    windowFrame.style.clipPath = progress
      ? `inset(${progress * 25}% ${horizontal * 50}%)`
      : "none";
    photo.style.setProperty("--hero-scroll-zoom", String(1 + progress * 0.5));
    const offset = innerWidth * 0.6 * (1 - horizontal);
    start.style.transform = `translateX(${-offset}px)`;
    end.style.transform = `translateX(${offset}px)`;

    const elapsed = clamp((progress * 3 - 1.67) / 0.33) * dissolveDuration;
    letters.forEach(({ letter, glyph }, index) => {
      const time = elapsed - 0.1 - index * 0.008;
      const fill = clamp(time / 0.09);
      const fade = clamp((time - 0.12) / 0.12);
      letter.style.backgroundColor = fill
        ? `color-mix(in srgb, var(--motion-reveal-color) ${fill ** 3 * 100}%, transparent)`
        : "";
      letter.style.opacity = String(1 - cubicInOut(fade));
      glyph.style.opacity = String(1 - fill);
    });
  }

  return onViewportChange(render);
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
      const from = center(items[before]);
      const midpoint =
        from + (center(items[after]) - from) * (position - before);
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

  if (!motion) return onViewportChange(updateDetail);

  const photos = list.querySelectorAll<HTMLElement>(".work__photo");
  const stopDrift = scrollInfo(
    ({ y }) => {
      photos.forEach((photo) =>
        photo.style.setProperty("--drift", y.progress.toFixed(4)),
      );
    },
    {
      target: list,
      offset: ["start end", "end start"],
      trackContentSize: true,
    },
  );

  const stopLayout = onViewportChange(() => {
    if (!desktop.matches) {
      aside.style.top = rail.style.top = "";
      aside.style.transform =
        rail.style.transform =
        details.style.transform =
          "";
      return;
    }
    const listBounds = list.getBoundingClientRect();
    const stickyTop = innerHeight * 0.12;
    aside.style.top = rail.style.top = `${stickyTop}px`;
    const start = innerHeight * 0.25;
    const runway = innerHeight * 0.13;
    const travel = clamp((start - listBounds.top) / (2 * runway)) * 2 * runway;
    const easedTop = start - travel + travel ** 2 / (4 * runway);
    const horizontalOffset =
      listBounds.left - aside.getBoundingClientRect().left;
    const offset =
      horizontalOffset * (1 - cubicInOut(clamp(travel / (innerHeight * 0.15))));
    details.style.transform = `translateX(${offset}px)`;
    aside.style.transform =
      rail.style.transform = `translateY(${easedTop - Math.max(start - travel, stickyTop)}px)`;
    updateDetail();
  });

  return () => {
    stopLayout();
    stopDrift();
  };
}

export function onViewportChange(render: () => void) {
  let frame = 0;
  let active = true;
  const schedule = () => {
    if (!active || frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      render();
    });
  };
  const stopScroll = scrollInfo(schedule, { trackContentSize: true });
  addEventListener("resize", schedule);
  document.fonts.ready.then(schedule);
  render();

  return () => {
    active = false;
    stopScroll();
    removeEventListener("resize", schedule);
    cancelAnimationFrame(frame);
  };
}
