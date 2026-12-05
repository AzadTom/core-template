export const desktopQuery = "(min-width: 992px)";
export const carouselQuery = "(max-width: 991px)";
export const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

export const cubicInOut = (progress: number) =>
  progress < 0.5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;

export function durationInMs(token: string) {
  const duration = getComputedStyle(document.documentElement)
    .getPropertyValue(token)
    .trim();
  return parseFloat(duration) * (duration.endsWith("ms") ? 1 : 1000);
}
