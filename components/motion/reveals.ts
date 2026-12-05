import { animate, cubicBezier } from "motion";
import { onViewportChange } from "./scroll-scenes";
import { cubicInOut } from "./settings";

type Easing = (progress: number) => number;
const revealEase = cubicBezier(0.9, 0, 0.1, 1);
const cubicOut: Easing = (progress) => 1 - (1 - progress) ** 3;
const quartOut: Easing = (progress) => 1 - (1 - progress) ** 4;
const quartInOut: Easing = (progress) =>
  progress < 0.5 ? 8 * progress ** 4 : 1 - (-2 * progress + 2) ** 4 / 2;

type RevealOptions = {
  from?: "top" | "bottom" | "left";
  duration?: number;
  zoom?: number;
  zoomDuration?: number;
  ease?: Easing;
  zoomEase?: Easing;
};

const find = (selector: string, parent: ParentNode = document) =>
  parent.querySelector<HTMLElement>(selector)!;
const all = (selector: string, parent: ParentNode = document) =>
  Array.from(parent.querySelectorAll<HTMLElement>(selector));

function shown(element: HTMLElement, properties: string[] = []) {
  element.classList.add("is-in");
  properties.forEach((property) => element.style.removeProperty(property));
}

function waitUpTo(task: Promise<unknown>, time: number) {
  return Promise.race([
    task,
    new Promise<void>((resolve) => setTimeout(resolve, time)),
  ]);
}

export function mountReveals() {
  const animations = new Set<ReturnType<typeof animate>>();
  const pending = new Set<{
    trigger: HTMLElement;
    threshold: number;
    run: () => void;
  }>();
  let active = true;

  function tween(
    delay: number,
    duration: number,
    update: (progress: number) => void,
    complete?: () => void,
    ease: Easing | "linear" = "linear",
  ) {
    const playback = animate(0, 1, {
      delay,
      duration,
      ease,
      onUpdate: update,
      onComplete: () => {
        animations.delete(playback);
        complete?.();
      },
    });
    animations.add(playback);
  }

  function wipe(
    element: HTMLElement,
    delay: number,
    {
      from = "bottom",
      duration = 1,
      zoom = 1,
      zoomDuration = duration,
      ease = revealEase,
      zoomEase = ease,
    }: RevealOptions = {},
  ) {
    const total = Math.max(duration, zoomDuration);
    const isHero = element.classList.contains("hero__photo");
    tween(
      delay,
      total,
      (progress) => {
        const opened = ease(Math.min(1, (progress * total) / duration));
        const scale =
          1 +
          (zoom - 1) *
            (1 - zoomEase(Math.min(1, (progress * total) / zoomDuration)));
        const inset = 50 * (1 - 1 / scale);
        const edge = 50 - (opened * 100 - 50) / scale;
        const top = from === "bottom" ? edge : inset;
        const right = from === "left" ? edge : inset;
        const bottom = from === "top" ? edge : inset;
        element.style.clipPath = `inset(${top}% ${right}% ${bottom}% ${inset}%)`;
        if (isHero)
          element.style.setProperty("--hero-intro-zoom", String(scale));
        else if (zoom !== 1) element.style.scale = String(scale);
      },
      () => shown(element, ["clip-path", "scale", "--hero-intro-zoom"]),
    );
  }

  function revealLetters(
    element: HTMLElement,
    delay: number,
    stagger = 0.01,
    duration = 0.2,
  ) {
    const letters = all(".rv-char", element);
    const reveal = getComputedStyle(document.documentElement)
      .getPropertyValue("--motion-reveal-color")
      .trim();
    letters.forEach((letter, index) => {
      tween(
        delay + index * stagger,
        duration * 1.8,
        (progress) => {
          const time = progress * 1.8;
          const intensity =
            time < 0.8 ? cubicInOut(time) : 1 - cubicInOut(time - 0.8);
          letter.style.backgroundColor = `color-mix(in srgb, ${reveal} ${intensity * 100}%, transparent)`;
          if (time >= 0.8) letter.style.color = "inherit";
        },
        () => {
          letter.style.removeProperty("background-color");
          if (index === letters.length - 1) {
            shown(element);
            letters.forEach((character) =>
              character.style.removeProperty("color"),
            );
          }
        },
      );
    });
    return delay + letters.length * stagger + duration * 1.8;
  }

  function finishRuler(ruler: HTMLElement) {
    shown(ruler);
    all(".tick__mark", ruler).forEach((mark) =>
      mark.style.removeProperty("opacity"),
    );
  }

  function drawRuler(ruler: HTMLElement, delay: number, dim = false) {
    const marks = all(".tick__mark", ruler);
    const total = marks.length * 0.008 + 0.01;
    tween(
      delay,
      total,
      (progress) => {
        for (const [index, mark] of marks.entries()) {
          const opacity = !dim && mark.classList.contains("is-on") ? 1 : 0.2;
          const draw = Math.max(
            0,
            Math.min(1, (progress * total - index * 0.008) / 0.01),
          );
          mark.style.opacity = String(opacity * draw);
        }
      },
      dim ? undefined : () => finishRuler(ruler),
    );
  }

  const stat = find(".hero__stat");
  const statLabel = find(".hero__stat-value", stat);
  const initialStat = statLabel.textContent ?? "";
  function revealStat(delay: number) {
    wipe(stat, delay, { duration: 0.8, ease: quartInOut });
    const ruler = find(".hero__stat-rule", stat);
    drawRuler(ruler, delay + 0.15, true);
    const match = initialStat.match(/^(\d+(?:\.\d+)?)(\D*)$/);
    if (!match) return finishRuler(ruler);
    const [, number, suffix] = match;
    const target = Number(number);
    const decimals = number.split(".")[1]?.length ?? 0;
    const marks = all(".tick__mark.is-on", ruler);
    statLabel.textContent = `${(0).toFixed(decimals)}${suffix}`;
    tween(
      delay + 0.3,
      1.4,
      (progress) => {
        statLabel.textContent = `${(target * progress).toFixed(decimals)}${suffix}`;
        const lit = Math.round(progress * marks.length);
        marks.forEach((mark, index) => {
          mark.style.opacity = index < lit ? "1" : "0.2";
        });
      },
      () => {
        statLabel.textContent = initialStat;
        finishRuler(ruler);
      },
      quartInOut,
    );
  }

  const video = document.querySelector<HTMLVideoElement>(".hero__photo")!;
  function intro() {
    wipe(video, 0, {
      duration: 1.2,
      zoom: 1.25,
      zoomDuration: 2.4,
      zoomEase: quartOut,
    });
    wipe(find(".header__brand"), 0.5, { duration: 0.7, ease: quartInOut });
    all(".header__link").forEach((link, index) => {
      const at = 0.6 + index * 0.06;
      wipe(find(".header__bullet", link), at, {
        duration: 0.3,
        ease: cubicOut,
      });
      revealLetters(find(".section-label", link), at + 0.05);
    });
    wipe(find(".header .btn"), 0.85, {
      from: "left",
      duration: 0.7,
      ease: quartInOut,
    });
    revealLetters(find(".hero__quote"), 0.7, 0.005);
    drawRuler(find(".hero__rule"), 0.8);
    revealLetters(find(".hero__edge-label"), 1, 0.03);

    const block = find(".hero__block");
    block.style.transformOrigin = "50% 100%";
    tween(
      0.8,
      1,
      (progress) => {
        block.style.scale = `1 ${progress}`;
      },
      () => shown(block, ["transform-origin", "scale"]),
      revealEase,
    );
    revealLetters(find(".hero__title"), 1.05, 0.025, 0.28);
    revealStat(1.2);
    wipe(find(".hero__card"), 1.25, { from: "top" });
  }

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
    if (active) intro();
  });

  function revealAt(
    element: HTMLElement,
    reveal: () => void,
    { threshold = 0.85, trigger = element, decode = 0 } = {},
  ) {
    pending.add({
      trigger,
      threshold,
      run: async () => {
        const image = element.querySelector<HTMLImageElement>(
          "img.is-shown, img:only-child",
        );
        if (image && decode && !image.complete) {
          await waitUpTo(
            image.decode().catch(() => {}),
            decode,
          );
        }
        if (active) reveal();
      },
    });
  }

  function sectionHeading(
    eyebrow: string,
    title: string,
    extras: string[] = [],
  ) {
    const heading = find(title);
    revealAt(heading, () => {
      const first = revealLetters(find(eyebrow), 0, 0.012);
      const second = revealLetters(heading, 0.15, 0.018, 0.28);
      extras.forEach((selector, index) => {
        const element = find(selector);
        const at = Math.max(first, second) - 0.5 + index * 0.1;
        tween(
          at,
          0.5,
          (progress) => {
            element.style.opacity = String(progress);
          },
          () => shown(element, ["opacity"]),
          cubicOut,
        );
      });
    });
  }

  sectionHeading(".wwm__eyebrow", ".wwm__title");
  sectionHeading(".est__copy .section-label", ".est__title", [
    ".est__body",
    ".est__cta",
  ]);
  sectionHeading(".faq__copy .section-label", ".faq__title");
  all(".wwm__frame, .wwm__shot-frame").forEach((element) => {
    revealAt(
      element,
      () =>
        wipe(element, 0, {
          from: "top",
          duration: 0.9,
          zoom: 1.15,
          zoomDuration: 1.3,
          ease: quartOut,
        }),
      { threshold: 0.9, decode: 250 },
    );
  });
  all(".work__frame").forEach((element) => {
    revealAt(
      element,
      () =>
        wipe(element, 0, {
          from: "top",
          duration: 1.2,
          zoom: 1.2,
          zoomDuration: 1.6,
          ease: quartOut,
        }),
      { decode: 600 },
    );
  });

  const estimate = find(".est__panel");
  revealAt(estimate, () => {
    wipe(estimate, 0, { from: "top" });
    all(".est__dash", estimate).forEach((dash, index) => {
      tween(
        0.5 + index * 0.1,
        0.7,
        (progress) => {
          dash.style.setProperty("--draw", String(progress));
        },
        () => shown(dash, ["--draw"]),
        quartOut,
      );
    });
  });

  const footer = find(".footer__brand");
  revealAt(
    footer,
    () => {
      tween(
        0,
        1.1,
        (progress) => {
          footer.style.setProperty("--rise", `${110 * (1 - progress)}%`);
        },
        () => shown(footer, ["--rise"]),
        revealEase,
      );
    },
    { trigger: find(".footer__top"), threshold: 1 },
  );

  // A jump to an anchor can pass several triggers in one frame.
  const stopViewport = onViewportChange(() => {
    for (const entry of pending) {
      const bounds = entry.trigger.getBoundingClientRect();
      const point = entry.threshold === 1 ? bounds.bottom : bounds.top;
      if (!bounds.width || point > innerHeight * entry.threshold) continue;
      pending.delete(entry);
      entry.run();
    }
  });

  return () => {
    active = false;
    stopViewport();
    if (videoReady) video.removeEventListener("loadeddata", videoReady);
    animations.forEach((animation) => animation.stop());
    statLabel.textContent = initialStat;
  };
}
