import { gsap } from "gsap";

export function initializeControls(signal: AbortSignal) {
  const trigger = document.querySelector<HTMLButtonElement>(".btn-toggle");
  const menu = document.querySelector<HTMLElement>(".mobile-menu .megamenu");
  const desktopPanels = Array.from(document.querySelectorAll<HTMLElement>(".menu-card[data-megamenu-popup]"));
  const closedDesktop = () => desktopPanels.forEach((panel) => {
    panel.classList.remove("active");
    document.querySelector(`.menu-link[data-megamenu-popup="${panel.dataset.megamenuPopup}"]`)?.classList.remove("active");
  });

  function syncBody() {
    const mobileOpen = menu?.classList.contains("active") ?? false;
    document.body.classList.toggle("overflow-hidden", mobileOpen);
    document.body.classList.toggle("active", mobileOpen || desktopPanels.some((panel) => panel.classList.contains("active")));
    window.dispatchEvent(new CustomEvent("landing-menu", { detail: mobileOpen }));
  }

  function setMobileMenu(open: boolean) {
    menu?.classList.toggle("active", open);
    trigger?.classList.toggle("active", open);
    trigger?.setAttribute("aria-expanded", String(open));
    syncBody();
  }

  trigger?.addEventListener("click", () => {
    closedDesktop();
    setMobileMenu(!menu?.classList.contains("active"));
  }, { signal });

  menu?.querySelectorAll<HTMLElement>(".mobile-menu-card").forEach((panel) => {
    const link = panel.previousElementSibling;
    if (!link) return;
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const open = !panel.classList.contains("active");
      link.classList.toggle("active", open);
      panel.classList.toggle("active", open);
      panel.style.maxHeight = open ? `${panel.scrollHeight}px` : "0";
    }, { signal });
  });

  menu?.addEventListener("click", (event) => {
    if (event.defaultPrevented || !(event.target instanceof Element)) return;
    if (event.target.closest("a")) setMobileMenu(false);
  }, { signal });

  desktopPanels.forEach((panel) => {
    const link = document.querySelector<HTMLElement>(`.menu-link[data-megamenu-popup="${panel.dataset.megamenuPopup}"]`);
    if (!link) return;

    function position() {
      const bounds = link!.getBoundingClientRect();
      panel.style.top = `${bounds.bottom + window.scrollY}px`;
      panel.style.left = `${bounds.left + bounds.width / 2}px`;
    }

    function show() {
      closedDesktop();
      position();
      panel.classList.add("active");
      link!.classList.add("active");
      syncBody();
    }

    function maybeClose(event: MouseEvent | FocusEvent) {
      const next = event.relatedTarget;
      if (next instanceof Node && (panel.contains(next) || link!.contains(next))) return;
      panel.classList.remove("active");
      link!.classList.remove("active");
      syncBody();
    }

    link.addEventListener("mouseenter", show, { signal });
    link.addEventListener("focusin", show, { signal });
    link.addEventListener("mouseleave", maybeClose, { signal });
    link.addEventListener("focusout", maybeClose, { signal });
    panel.addEventListener("mouseenter", show, { signal });
    panel.addEventListener("mouseleave", maybeClose, { signal });
    panel.addEventListener("focusout", maybeClose, { signal });
    window.addEventListener("resize", position, { signal, passive: true });
  });

  window.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const wasOpen = menu?.classList.contains("active");
    closedDesktop();
    setMobileMenu(false);
    if (wasOpen) trigger?.focus();
  }, { signal });

  const desktop = window.matchMedia("(min-width: 1024px)");
  desktop.addEventListener("change", () => {
    closedDesktop();
    setMobileMenu(false);
  }, { signal });

  const wideFooter = window.matchMedia("(min-width: 768px)");
  document.querySelectorAll(".footer-column").forEach((column) => {
    const title = column.querySelector<HTMLElement>(".column-title");
    const list = column.querySelector<HTMLElement>(".column-list");
    if (!title || !list) return;

    function setExpanded(expanded: boolean) {
      list!.style.height = expanded ? "" : "0px";
      list!.classList.toggle("overflow-hidden", !wideFooter.matches);
      list!.toggleAttribute("inert", !expanded);
      title!.setAttribute("aria-expanded", String(expanded));
    }

    function update() {
      title!.tabIndex = wideFooter.matches ? -1 : 0;
      setExpanded(wideFooter.matches);
    }

    title.addEventListener("click", () => {
      if (!wideFooter.matches) setExpanded(list.hasAttribute("inert"));
    }, { signal });
    title.addEventListener("keydown", (event) => {
      if (!wideFooter.matches && ["Enter", " "].includes(event.key)) {
        event.preventDefault();
        setExpanded(list.hasAttribute("inert"));
      }
    }, { signal });
    wideFooter.addEventListener("change", update, { signal });
    update();
  });

  signal.addEventListener("abort", () => {
    document.body.classList.remove("active", "overflow-hidden");
  }, { once: true });
}

export function initializeHoverMotion(signal: AbortSignal) {
  document.querySelectorAll(".animated-button").forEach((button) => {
    const leading = button.querySelector(".btn-arrow-left");
    const label = button.querySelector(".btn-text");
    const trailing = button.querySelector(".btn-arrow-right");
    if (!leading || !label || !trailing) return;
    const animation = gsap.timeline({ paused: true })
      .to(leading, { x: -10, opacity: 0, scale: 0, transformOrigin: "bottom", duration: .5 })
      .to(label, { x: -24, duration: .5 }, "<")
      .to(trailing, { x: -12, ease: "power3.out", opacity: 1, duration: .5 }, "<");
    button.addEventListener("mouseenter", () => animation.play(), { signal });
    button.addEventListener("mouseleave", () => animation.reverse(), { signal });
  });

  document.querySelectorAll(".with-drag-btn").forEach((wrapper) => {
    const surface = wrapper.querySelector(".swiper, .start-work-with-us_slider");
    const badge = wrapper.querySelector(".btn-drag");
    if (!surface || !badge) return;
    const x = gsap.quickTo(badge, "x");
    const y = gsap.quickTo(badge, "y");
    const fade = gsap.to(badge, { autoAlpha: 1, ease: "none", paused: true });
    surface.addEventListener("pointermove", (event) => {
      if (!(event instanceof PointerEvent) || event.pointerType !== "mouse") return;
      const rect = surface.getBoundingClientRect();
      x(event.clientX - rect.left);
      y(event.clientY - rect.top);
      fade.play();
    }, { signal });
    surface.addEventListener("pointerleave", () => fade.reverse(), { signal });
  });
}
