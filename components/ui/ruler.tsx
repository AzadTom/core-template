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
  const horizontal = orientation === "horizontal";
  return (
    <span
      className={`flex justify-between ${horizontal ? "h-2 w-full flex-row items-center" : "h-full w-6 flex-col items-end"}`}
      aria-hidden="true"
    >
      {Array.from({ length: marks }, (_, index) => (
        <span
          key={index}
          className={[
            "tick__mark flex-none rounded-xs bg-current opacity-20 [&.is-on]:opacity-100 [[data-motion]_:is(.hero__rule,.hero__stat-rule):not(.is-in)_&]:opacity-0",
            horizontal
              ? "h-2 w-0.5 [&.is-long]:h-6"
              : "h-0.5 w-2 [&.is-long]:w-6",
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
