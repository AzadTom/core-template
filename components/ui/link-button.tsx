import type { CSSProperties } from "react";
import { Icon } from "./icons";

type LinkButtonProps = {
  href: string;
  label: string;
  external?: boolean;
  icon?: "light" | "dark";
  block?: boolean;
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
  collapseSuffix,
  className,
  title,
}: LinkButtonProps) {
  const classes = [
    "btn",
    "btn--primary",
    icon && `btn--icon-${icon}`,
    block && "btn--block",
    collapseSuffix && "btn--stagger",
    className,
  ]
    .filter(Boolean)
    .join(" ");
  const letters = (text: string, offset = 0) =>
    Array.from(text, (character, index) => (
      <span
        key={index}
        className="btn__char"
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
      <span className="btn__label">
        {collapseSuffix ? (
          <span className="btn__roll" aria-hidden="true">
            {letters(label)}
            <span className="btn__more">
              {letters(collapseSuffix, label.length)}
            </span>
          </span>
        ) : (
          label
        )}
      </span>
      {icon && (
        <span className="btn__icon">
          <Icon name="arrow" />
        </span>
      )}
    </a>
  );
}
