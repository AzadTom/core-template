"use client";

import { useEffect, useRef } from "react";

const sources = [
  { src: "/assets/videos/hero.hevc.mp4", type: 'video/mp4; codecs="hvc1"' },
  { src: "/assets/videos/hero.mp4", type: "video/mp4" },
];

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const videoSources = sources.map(({ src, type }) => {
      const source = document.createElement("source");
      source.src = src;
      source.type = type;
      return source;
    });
    const update = () => {
      video.autoplay = motion.matches;
      video.preload = motion.matches ? "auto" : "none";
      if (motion.matches) video.append(...videoSources);
      else videoSources.forEach((source) => source.remove());
      video.load();
    };

    update();
    motion.addEventListener("change", update);
    return () => {
      motion.removeEventListener("change", update);
      videoSources.forEach((source) => source.remove());
    };
  }, []);

  return (
    <video
      ref={videoRef}
      className="hero__photo block h-full w-full object-cover [scale:calc(var(--hero-scroll-zoom,1)*var(--hero-intro-zoom,1))] unrevealed:[clip-path:inset(0_0_100%)]"
      poster="/assets/images/hero-poster.webp"
      width={1920}
      height={1080}
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      disableRemotePlayback
      role="img"
      aria-label="A carpenter marking, sawing and planing a length of oak in the workshop"
    />
  );
}
