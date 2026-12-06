import type { ComponentProps, ReactNode } from "react";
import { photoUrl, publishedSite, type Photo } from "../content/landing";
import { starPath, toothPath } from "../content/icons";
import { Reveal } from "./motion";

export const container = "mx-auto w-[calc(100%-40px)] max-w-[1200px] tablet:w-[calc(100%-64px)] desktop:w-[calc(100%-80px)]";
export const panelContainer = "mx-auto w-[calc(100%-24px)] max-w-[1200px] tablet:w-[calc(100%-64px)] desktop:w-[calc(100%-80px)]";
export const sectionSpace = "pb-[72px] tablet:pb-[104px] desktop:pb-[140px]";
export const heading = "text-[36px]/[1.06] font-medium text-balance tracking-[-.027em] tablet:text-[48px] desktop:text-[64px]";
export const lead = "text-[17px]/[1.5] text-balance tracking-[-.01em] tablet:text-[18px] desktop:text-[19px]";
export const smallHeading = "text-[20px]/[1.25] font-medium tracking-[-.01em] tablet:text-[21px] desktop:text-[22px]";
export const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rust";

export function destination(href: string) {
  return href.startsWith("/") && href !== "/" ? `${publishedSite}${href}` : href;
}

export function ButtonLink({ children, href, tone = "dark", className = "" }: {
  children: ReactNode;
  href: string;
  tone?: "dark" | "light" | "accent";
  className?: string;
}) {
  const tones = {
    dark: "bg-ink text-paper hover:bg-copy",
    light: "bg-white text-ink ring-1 ring-rule ring-inset hover:bg-sand hover:ring-transparent",
    accent: "bg-peach text-ink hover:bg-blush",
  };
  return (
    <a href={destination(href)} className={`inline-flex min-h-12 shrink-0 items-center justify-center rounded-full px-6 text-center text-base/[1.2] font-medium transition-colors motion-reduce:transition-none ${focus} ${tones[tone]} ${className}`}>
      {children}
    </a>
  );
}

export function PhotoImage({ photo, className = "", loading = "lazy", ...rest }: {
  photo: Photo;
} & Omit<ComponentProps<"img">, "src" | "alt">) {
  return <img {...rest} src={photoUrl(photo.file)} alt={photo.alt} loading={loading} decoding="async" className={`h-full w-full object-cover ${className}`} />;
}

export function Smile({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 22 8" fill="none" className={`h-2 w-[22px] shrink-0 text-peach ${className}`}>
      <path d="M1 1.5C7.667 6.833 14.333 6.833 21 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function Label({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`flex items-center gap-2.5 text-sm/[1.2] font-medium ${className}`}>
      <Smile />{children}
    </p>
  );
}

export function Logo() {
  return (
    <a href="/" className={`inline-flex w-fit items-center gap-2 text-[21px]/none font-semibold tracking-[-.025em] ${focus}`}>
      <svg aria-hidden="true" viewBox="0 0 28 28" className="size-7">
        <path fill="currentColor" d={toothPath} />
        <path d="M7.438 11.156C11.812 15.238 16.188 15.238 20.562 11.156" fill="none" stroke="var(--color-peach)" strokeWidth="2.625" strokeLinecap="round" />
      </svg>
      Crescent
    </a>
  );
}

export function Stars({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`inline-flex gap-[3px] text-rust ${className}`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 16 16" className="size-4" fill="currentColor">
          <path d={starPath} />
        </svg>
      ))}
    </span>
  );
}

export function SectionIntro({ id, label, title, description, action }: {
  id: string; label: string; title: string; description: string;
  action: { label: string; href: string };
}) {
  return (
    <div className="flex flex-col gap-[22px] tablet:gap-6 desktop:gap-7">
      <div className="grid gap-4 tablet:gap-5">
        <Label className="text-copy">{label}</Label>
        <Reveal><h2 id={id} className={`desktop:max-w-[760px] ${heading}`}>{title}</h2></Reveal>
      </div>
      <Reveal className="flex flex-col items-start gap-5 tablet:flex-row tablet:items-center tablet:justify-between">
        <p className={`max-w-[440px] text-copy desktop:max-w-[520px] ${lead}`}>{description}</p>
        <ButtonLink href={action.href} tone="light">{action.label}</ButtonLink>
      </Reveal>
    </div>
  );
}
