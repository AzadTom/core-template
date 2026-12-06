import type { ReactNode } from "react";
import { focus } from "./styles";

export function buttonClasses(tone: "primary" | "secondary" = "primary") {
  const color =
    tone === "primary"
      ? "bg-lime hover:bg-[#c5ce8b]"
      : "bg-paper hover:bg-cream";
  return `inline-flex min-h-[42px] items-center justify-center rounded-lg px-6 py-2.5 text-center text-[14.5px]/5 font-medium text-black transition-colors laptop:text-base/5 ${color} ${focus}`;
}

export function ButtonLink({
  href,
  children,
  tone,
  className = "",
}: {
  href: string;
  children: ReactNode;
  tone?: "primary" | "secondary";
  className?: string;
}) {
  return (
    <a className={`${buttonClasses(tone)} ${className}`} href={href}>
      {children}
    </a>
  );
}
