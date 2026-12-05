export const gutters = "px-(--container-padding)";
export const container = `mx-auto w-full max-w-[1440px] ${gutters}`;
export const focusOutline =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
export const wipeReveal = "unrevealed:[clip-path:inset(0_0_100%)]";

const heading = "font-heading font-normal leading-none tracking-[-0.05em]";
const mono = "font-mono uppercase font-medium tracking-[-0.03em]";

export const type = {
  display: `${heading} text-[2.5rem] phone:text-[3.5rem] tablet:text-[4.5rem] desktop:text-[6.25rem]`,
  heading: `${heading} text-[2.125rem] phone:text-[2.75rem] tablet:text-[3.5rem] desktop:text-[4.5rem]`,
  headingMedium: `${heading} text-[2rem] phone:text-[2.5rem] tablet:text-[3.25rem] desktop:text-[4rem]`,
  headingSmall: `${heading} text-[1.75rem] phone:text-[2.125rem] tablet:text-[2.5rem] desktop:text-[3rem]`,
  stat: `${heading} text-[1.75rem] phone:text-[2rem] tablet:text-[2.25rem] desktop:text-[2.5rem]`,
  title: `${heading} text-[1.375rem] phone:text-[1.625rem] tablet:text-[1.75rem] desktop:text-[2rem]`,
  titleSmall: `${heading} text-[1.25rem] phone:text-[1.5rem] tablet:text-[1.625rem] desktop:text-[1.75rem]`,
  statement:
    "font-heading font-normal leading-[1.2] tracking-[-0.05em] text-[1.25rem] phone:text-[1.5rem] tablet:text-[1.625rem] desktop:text-[1.75rem]",
  brand:
    "font-mono font-normal leading-none tracking-[-0.03em] text-[1.25rem] tablet:text-[1.375rem] desktop:text-[1.5rem]",
  section:
    "font-body font-medium text-text-white uppercase text-sm/[1.43] tracking-[0.05em]",
  body: "font-body font-medium text-text-muted text-base/normal tracking-[-0.03em]",
  mono: `${mono} text-base/normal`,
  monoTight: `${mono} text-base/tight`,
  monoBold: "font-mono uppercase font-bold tracking-[-0.03em] text-base/tight",
  monoSmall: "font-mono uppercase font-medium text-sm/[1.43] tracking-[0.05em]",
  monoWide:
    "font-mono uppercase font-medium text-base/normal tracking-[0.12em]",
  monoWideSmall:
    "font-mono uppercase font-normal text-sm/[1.43] tracking-[0.12em]",
};
