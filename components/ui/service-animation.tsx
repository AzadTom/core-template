"use client";

import { useEffect, useRef } from "react";

const artwork: Record<string, string> = {
  consultancy: "tech-consultancy",
  ecommerce: "ecommerce-development",
  recovery: "recovery-rates",
  mobile: "mobile-app",
  performance: "performance-and-quality",
  devops: "infrastructure-and-devops",
};

type Player = HTMLElement & { play(): void; pause(): void };

export function ServiceAnimation({ name, className }: { name: string; className: string }) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = container.current;
    const file = artwork[name];
    const desktop = window.matchMedia("(min-width: 769px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!element || !file) return;

    let player: Player | undefined;
    let active = true;
    let visible = false;

    function syncPlayback() {
      if (!player) return;
      if (visible && desktop.matches && !reduced.matches) player.play();
      else player.pause();
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    observer.observe(element);
    desktop.addEventListener("change", syncPlayback);
    reduced.addEventListener("change", syncPlayback);

    void import("@lottiefiles/lottie-player").then(() => {
      if (!active) return;
      player = document.createElement("lottie-player") as Player;
      player.className = "service-lottie max-h-1/2";
      player.setAttribute("src", `/reference/theme/assets/js/lottie-files/${file}.json`);
      player.setAttribute("background", "transparent");
      player.setAttribute("speed", "1");
      player.setAttribute("loop", "true");
      player.addEventListener("ready", syncPlayback);
      element.append(player);
    }).catch(() => {
      // The service content remains available if its decorative animation cannot load.
    });

    return () => {
      active = false;
      observer.disconnect();
      desktop.removeEventListener("change", syncPlayback);
      reduced.removeEventListener("change", syncPlayback);
      player?.remove();
    };
  }, [name]);

  return <div ref={container} className={className} data-lottie={name} aria-hidden="true" />;
}
