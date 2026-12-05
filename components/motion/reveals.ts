import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const revealEase = (progress: number) => {
  // Invert the x coordinate of cubic-bezier(.9, 0, .1, 1).
  const bezier = (first: number, second: number, t: number) =>
    3 * first * t * (1 - t) ** 2 + 3 * second * t ** 2 * (1 - t) + t ** 3;
  if (progress <= 0 || progress >= 1) return progress;
  let low = 0;
  let high = 1;
  for (let index = 0; index < 24; index++) {
    const t = (low + high) / 2;
    if (bezier(0.9, 0.1, t) < progress) low = t;
    else high = t;
  }
  return bezier(0, 1, (low + high) / 2);
};

type RevealOptions = {
  from?: "top" | "bottom" | "left";
  duration?: number;
  zoom?: number;
  zoomDuration?: number;
  ease?: string | typeof revealEase;
  zoomEase?: string;
};

const find = (selector: string, parent: ParentNode = document) =>
  parent.querySelector<HTMLElement>(selector)!;
const all = (selector: string, parent: ParentNode = document) =>
  Array.from(parent.querySelectorAll<HTMLElement>(selector));

function shown(element: HTMLElement, properties: string[]) {
  element.classList.add("is-in");
  properties.forEach((name) => element.style.removeProperty(name));
}

function wipe(
  timeline: gsap.core.Timeline,
  element: HTMLElement,
  at: number,
  {
    from = "bottom",
    duration = 1,
    zoom = 1,
    zoomDuration = duration,
    ease = revealEase,
    zoomEase,
  }: RevealOptions = {},
) {
  const state = { hidden: 1, scale: zoom };
  const apply = () => {
    const inset = 50 * (1 - 1 / state.scale);
    const edge = 50 - ((1 - state.hidden) * 100 - 50) / state.scale;
    const top = from === "bottom" ? edge : inset;
    const right = from === "left" ? edge : inset;
    const bottom = from === "top" ? edge : inset;
    element.style.clipPath = `inset(${top}% ${right}% ${bottom}% ${inset}%)`;
    if (zoom !== 1) element.style.scale = String(state.scale);
  };
  timeline.to(
    state,
    { hidden: 0, duration, ease, onStart: apply, onUpdate: apply },
    at,
  );
  if (zoom !== 1) {
    timeline.to(
      state,
      {
        scale: 1,
        duration: zoomDuration,
        ease: zoomEase ?? ease,
        onUpdate: apply,
      },
      at,
    );
  }
  timeline.call(
    () => shown(element, ["clip-path", "scale"]),
    [],
    at + Math.max(duration, zoomDuration),
  );
}

function revealLetters(
  timeline: gsap.core.Timeline,
  element: HTMLElement,
  at: number,
  stagger = 0.01,
  duration = 0.2,
) {
  const letters = all(".rv-char", element);
  const reveal = getComputedStyle(document.documentElement)
    .getPropertyValue("--motion-reveal-color")
    .trim();
  letters.forEach((letter, index) => {
    const start = at + index * stagger;
    timeline.to(
      letter,
      { backgroundColor: reveal, duration, ease: "power2.inOut" },
      start,
    );
    timeline.set(letter, { color: "inherit" }, start + duration * 0.8);
    timeline.to(
      letter,
      { backgroundColor: "transparent", duration, ease: "power2.inOut" },
      start + duration * 0.8,
    );
  });
  const finish = at + letters.length * stagger + duration * 1.8;
  timeline.call(
    () => {
      shown(element, []);
      letters.forEach((letter) => {
        letter.style.removeProperty("color");
        letter.style.removeProperty("background-color");
      });
    },
    [],
    finish,
  );
  return finish;
}

function drawRuler(
  timeline: gsap.core.Timeline,
  ruler: HTMLElement,
  at: number,
  dim = false,
) {
  const marks = all(".tick__mark", ruler);
  marks.forEach((mark, index) => {
    const opacity = !dim && mark.classList.contains("is-on") ? 1 : 0.2;
    timeline.to(mark, { opacity, duration: 0.01 }, at + index * 0.008);
  });
  if (!dim)
    timeline.call(() => finishRuler(ruler), [], at + marks.length * 0.008);
}

function finishRuler(ruler: HTMLElement) {
  shown(ruler, []);
  all(".tick__mark", ruler).forEach((mark) =>
    mark.style.removeProperty("opacity"),
  );
}

function revealStat(
  timeline: gsap.core.Timeline,
  stat: HTMLElement,
  at: number,
) {
  wipe(timeline, stat, at, { duration: 0.8, ease: "power3.inOut" });
  const ruler = find(".hero__stat-rule", stat);
  drawRuler(timeline, ruler, at + 0.15, true);
  const label = find(".hero__stat-value", stat);
  const initial = label.textContent ?? "";
  const match = initial.match(/^(\d+(?:\.\d+)?)(\D*)$/);
  if (match) {
    const [, number, suffix] = match;
    const target = Number(number);
    const decimals = number.split(".")[1]?.length ?? 0;
    const counter = { value: 0 };
    const marks = all(".tick__mark.is-on", ruler);
    label.textContent = `${counter.value.toFixed(decimals)}${suffix}`;
    timeline.to(
      counter,
      {
        value: target,
        duration: 1.4,
        ease: "power3.inOut",
        onUpdate: () => {
          label.textContent = `${counter.value.toFixed(decimals)}${suffix}`;
          const lit = Math.round((counter.value / target) * marks.length);
          marks.forEach((mark, index) => {
            mark.style.opacity = index < lit ? "1" : "0.2";
          });
        },
      },
      at + 0.3,
    );
  }
  timeline.call(
    () => {
      label.textContent = initial;
      finishRuler(ruler);
    },
    [],
    at + 1.7,
  );
  return () => {
    label.textContent = initial;
  };
}

function waitUpTo(task: Promise<unknown>, time: number) {
  return Promise.race([
    task,
    new Promise<void>((resolve) => setTimeout(resolve, time)),
  ]);
}

export function mountReveals() {
  let active = true;
  const intro = gsap.timeline({ paused: true });
  const video = document.querySelector<HTMLVideoElement>(".hero__photo")!;

  wipe(intro, video, 0, {
    duration: 1.2,
    zoom: 1.25,
    zoomDuration: 2.4,
    zoomEase: "power3.out",
  });
  wipe(intro, find(".header__brand"), 0.5, {
    duration: 0.7,
    ease: "power3.inOut",
  });
  all(".header__link").forEach((link, index) => {
    const at = 0.6 + index * 0.06;
    wipe(intro, find(".header__bullet", link), at, {
      duration: 0.3,
      ease: "power2.out",
    });
    revealLetters(intro, find(".section-label", link), at + 0.05);
  });
  wipe(intro, find(".header .btn"), 0.85, {
    from: "left",
    duration: 0.7,
    ease: "power3.inOut",
  });
  revealLetters(intro, find(".hero__quote"), 0.7, 0.005);
  drawRuler(intro, find(".hero__rule"), 0.8);
  revealLetters(intro, find(".hero__edge-label"), 1, 0.03);

  const block = find(".hero__block");
  const growth = { value: 0 };
  intro.to(
    growth,
    {
      value: 1,
      duration: 1,
      ease: revealEase,
      onUpdate: () => {
        block.style.transformOrigin = "50% 100%";
        block.style.scale = `1 ${growth.value}`;
      },
    },
    0.8,
  );
  intro.call(() => shown(block, ["transform-origin", "scale"]), [], 1.8);
  revealLetters(intro, find(".hero__title"), 1.05, 0.025, 0.28);
  const resetStat = revealStat(intro, find(".hero__stat"), 1.2);
  wipe(intro, find(".hero__card"), 1.25, { from: "top" });

  let videoReady: (() => void) | undefined;
  const media =
    video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA
      ? Promise.resolve()
      : new Promise<void>((resolve) => {
          videoReady = resolve;
          video.addEventListener("loadeddata", videoReady, { once: true });
        });
  Promise.all([
    waitUpTo(media, 1200),
    waitUpTo(document.fonts.ready, 1200),
  ]).then(() => {
    if (videoReady) video.removeEventListener("loadeddata", videoReady);
    if (active) intro.play();
  });

  function inView(
    element: HTMLElement,
    build: (timeline: gsap.core.Timeline) => void,
    {
      start = "top 85%",
      trigger = element,
      decode = 0,
    }: {
      start?: string;
      trigger?: HTMLElement;
      decode?: number;
    } = {},
  ) {
    const timeline = gsap.timeline({ paused: true });
    build(timeline);
    ScrollTrigger.create({
      trigger,
      start,
      once: true,
      onEnter: () => {
        const image = element.querySelector<HTMLImageElement>(
          "img.is-shown, img:only-child",
        );
        const ready =
          image && decode && !image.complete
            ? waitUpTo(
                image.decode().catch(() => {}),
                decode,
              )
            : Promise.resolve();
        ready.then(() => {
          if (active) timeline.play();
        });
      },
    });
  }

  function sectionHeading(
    eyebrow: string,
    title: string,
    extras: string[] = [],
  ) {
    const heading = find(title);
    inView(heading, (timeline) => {
      const first = revealLetters(timeline, find(eyebrow), 0, 0.012);
      const second = revealLetters(timeline, heading, 0.15, 0.018, 0.28);
      extras.forEach((selector, index) => {
        const element = find(selector);
        const at = Math.max(first, second) - 0.5 + index * 0.1;
        timeline.to(
          element,
          { opacity: 1, duration: 0.5, ease: "power2.out" },
          at,
        );
        timeline.call(() => shown(element, ["opacity"]), [], at + 0.5);
      });
    });
  }

  sectionHeading(".wwm__eyebrow", ".wwm__title");
  sectionHeading(".est__copy .section-label", ".est__title", [
    ".est__body",
    ".est__cta",
  ]);
  sectionHeading(".faq__copy .section-label", ".faq__title");
  all(".wwm__frame, .wwm__shot-frame").forEach((frame) => {
    inView(
      frame,
      (timeline) =>
        wipe(timeline, frame, 0, {
          from: "top",
          duration: 0.9,
          zoom: 1.15,
          zoomDuration: 1.3,
          ease: "power3.out",
        }),
      { start: "top 90%", decode: 250 },
    );
  });
  all(".work__frame").forEach((frame) => {
    inView(
      frame,
      (timeline) =>
        wipe(timeline, frame, 0, {
          from: "top",
          duration: 1.2,
          zoom: 1.2,
          zoomDuration: 1.6,
          ease: "power3.out",
        }),
      { decode: 600 },
    );
  });

  const estimate = find(".est__panel");
  inView(estimate, (timeline) => {
    wipe(timeline, estimate, 0, { from: "top" });
    all(".est__dash", estimate).forEach((dash, index) => {
      const at = 0.5 + index * 0.1;
      timeline.fromTo(
        dash,
        { "--draw": 0 },
        { "--draw": 1, duration: 0.7, ease: "power3.out" },
        at,
      );
      timeline.call(() => shown(dash, ["--draw"]), [], at + 0.7);
    });
  });

  const footer = find(".footer__brand");
  inView(
    footer,
    (timeline) => {
      timeline.fromTo(
        footer,
        { "--rise": "110%" },
        { "--rise": "0%", duration: 1.1, ease: revealEase },
      );
      timeline.call(() => shown(footer, ["--rise"]), [], 1.1);
    },
    { trigger: find(".footer__top"), start: "bottom bottom" },
  );

  return () => {
    active = false;
    if (videoReady) video.removeEventListener("loadeddata", videoReady);
    resetStat();
  };
}
