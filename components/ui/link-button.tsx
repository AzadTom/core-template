import type { CSSProperties } from "react";
import { Icon } from "./icons";
import { focusOutline, type } from "./styles";

type LinkButtonProps = {
  href: string;
  label: string;
  external?: boolean;
  icon?: "light" | "dark";
  block?: boolean;
  compact?: boolean;
  collapseSuffix?: string;
  className?: string;
  title?: string;
};

export function LinkButton({
  href,
  label,
  external,
  icon,
  block,
  compact,
  collapseSuffix,
  className,
  title,
}: LinkButtonProps) {
  const classes = [
    `btn group/button relative inline-flex h-11 cursor-pointer items-center justify-center overflow-clip whitespace-nowrap bg-primary text-text-white tablet:h-10 desktop:pointer-fine:hover:bg-primary-hover ${type.mono} ${focusOutline}`,
    block ? "w-full" : compact ? "w-fit" : "w-full phone:w-fit",
    (icon || collapseSuffix) &&
      "before:absolute before:inset-0 before:origin-right before:[scale:0_1] before:transition-[scale] before:ease-timber desktop:pointer-fine:hover:before:[scale:1]",
    icon === "dark" ? "before:bg-bg-dark" : "before:bg-bg-white",
    collapseSuffix ? "before:duration-450" : "before:duration-350",
    className,
  ]
    .filter(Boolean)
    .join(" ");
  const letters = (text: string, offset = 0) =>
    Array.from(text, (character, index) => (
      <span
        key={index}
        className="inline-block whitespace-pre [text-shadow:0_1.5em] transition-[translate] duration-450 ease-timber delay-[calc(var(--i)*20ms)] desktop:pointer-fine:group-hover/button:-translate-y-[1.5em]"
        style={{ "--i": offset + index } as CSSProperties}
      >
        {character}
      </span>
    ));

  return (
    <a
      className={classes}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-label={collapseSuffix ? label + collapseSuffix : undefined}
      title={title}
    >
      <span
        className={[
          "btn__label relative flex items-center justify-center self-stretch px-4 py-2 transition-colors duration-350 ease-timber",
          block
            ? "flex-auto"
            : compact
              ? "flex-none"
              : "flex-auto phone:flex-none",
          icon === "dark"
            ? "desktop:pointer-fine:group-hover/button:text-accent"
            : (icon || collapseSuffix) &&
              "desktop:pointer-fine:group-hover/button:text-text-primary",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {collapseSuffix ? (
          <span className="block overflow-clip" aria-hidden="true">
            {letters(label)}
            <span className="hidden tablet:inline">
              {letters(collapseSuffix, label.length)}
            </span>
          </span>
        ) : (
          label
        )}
      </span>
      {icon && (
        <span
          className={`relative flex items-center justify-center self-stretch px-4 py-2 [&>svg]:size-6 ${icon === "dark" ? "bg-bg-dark text-text-white" : "bg-bg-white text-text-primary"}`}
        >
          <Icon name="arrow" />
        </span>
      )}
    </a>
  );
}
