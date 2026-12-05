type RulerProps = {
  orientation: "horizontal" | "vertical";
  marks: number;
  highlighted: number;
  longEvery?: number;
};

export function Ruler({
  orientation,
  marks,
  highlighted,
  longEvery,
}: RulerProps) {
  return (
    <span className={`tick tick--${orientation}`} aria-hidden="true">
      {Array.from({ length: marks }, (_, index) => (
        <span
          key={index}
          className={[
            "tick__mark",
            index < highlighted && "is-on",
            longEvery && (index + 1) % longEvery === 0 && "is-long",
          ]
            .filter(Boolean)
            .join(" ")}
        />
      ))}
    </span>
  );
}
