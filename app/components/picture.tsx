import type { Photo } from "../content/landing";

export function Picture({
  photo,
  className = "",
  priority = false,
  srcSet,
  sizes,
}: {
  photo: Photo;
  className?: string;
  priority?: boolean;
  srcSet?: string;
  sizes?: string;
}) {
  return (
    <img
      {...photo}
      srcSet={srcSet}
      sizes={sizes}
      className={`block object-cover ${className}`}
      decoding="async"
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
    />
  );
}
