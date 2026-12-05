import { TimberMark } from "@/components/ui/icons";
import { LinkButton } from "@/components/ui/link-button";
import { RevealText } from "@/components/ui/reveal-text";
import { Ruler } from "@/components/ui/ruler";
import { HeroVideo } from "./hero-video";

import { gutters, type, wipeReveal } from "@/components/ui/styles";

function StatementWord({
  side,
  word,
}: {
  side: "start" | "end";
  word: string;
}) {
  return (
    <div
      className={`statement__half--${side} flex min-w-0 flex-1 ${side === "start" ? "justify-end page-motion:[transform:translate(-60vw)]" : "page-motion:[transform:translate(60vw)]"}`}
    >
      <p className={`${type.display} whitespace-nowrap text-text-white`}>
        <span className="sr-only">{word}</span>
        <span aria-hidden="true">
          {Array.from(word, (character, index) => (
            <span className="statement__char inline-block" key={index}>
              <span className="inline-block">{character}</span>
            </span>
          ))}
        </span>
      </p>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="hero relative isolate bg-bg-cream">
      <div className="hero__pin sticky top-0 h-lvh bg-bg-dark">
        <div className="hero__window absolute inset-0 overflow-clip">
          <HeroVideo />
        </div>
      </div>
      <div
        className={`hero__stage relative z-1 -mt-[100lvh] pb-(--section-py) desktop:h-[max(100svh,48rem)] desktop:pb-0 ${gutters}`}
      >
        <div className="flex min-h-svh flex-col justify-between gap-7 pt-[calc(4.75rem+var(--container-padding))] pb-(--container-padding) phone:gap-8 tablet:gap-10 desktop:contents">
          <p
            className={`hero__quote is-split relative w-[min(100%,26rem)] indent-6 text-text-white ${type.monoTight} phone:text-justify phone:indent-10 desktop:absolute desktop:top-30 desktop:left-(--container-padding) desktop:w-[19.75rem]`}
          >
            <RevealText text="“They measured a wall that was out of square by an inch and never mentioned it again. The shelves just fit.”" />
          </p>
          <div className="relative w-full max-w-[28.6875rem] pt-4 pl-3 phone:pl-4 desktop:absolute desktop:bottom-13 desktop:left-(--container-padding) desktop:h-[21.4375rem] desktop:w-[28.6875rem] desktop:p-0">
            <span
              className="hero__block absolute inset-y-0 left-0 w-24 bg-accent phone:w-[8.125rem] unrevealed:[scale:1_0]"
              aria-hidden="true"
            />
            <h1
              className={`hero__title is-split relative top-4 left-4 text-text-white ${type.display} max-phone:text-[3.5rem]! desktop:absolute desktop:w-[27.6875rem]`}
            >
              <RevealText text={"Built once.\nBuilt to fit."} />
            </h1>
            <div
              className={`hero__stat relative bottom-2 left-2 -ml-3 mt-10 h-[7.0625rem] w-full overflow-clip bg-bg-dark text-accent phone:-ml-2 phone:max-w-[19.0625rem] desktop:absolute desktop:m-0 desktop:w-[19.0625rem] ${wipeReveal}`}
            >
              <span
                className="absolute top-2 left-2 size-3 bg-accent"
                aria-hidden="true"
              />
              <span className="hero__stat-rule absolute top-2.5 left-[2.3125rem] w-[16.125rem]">
                <Ruler orientation="horizontal" marks={60} highlighted={9} />
              </span>
              <span
                className={`hero__stat-value absolute top-[3.5625rem] left-4 text-text-white ${type.stat}`}
              >
                1.2K+
              </span>
              <span
                className={`absolute top-[4.5625rem] right-4 whitespace-nowrap text-text-secondary ${type.mono}`}
              >
                Pieces installed
              </span>
            </div>
          </div>
        </div>
        <div
          className="absolute top-[5.3125rem] right-(--container-padding) hidden items-start gap-3 text-text-white desktop:flex"
          aria-hidden="true"
        >
          <span className={`hero__edge-label is-split mt-12 ${type.monoSmall}`}>
            <RevealText text="Home" />
          </span>
          <span className="hero__rule block h-[24.9375rem] w-6">
            <Ruler
              orientation="vertical"
              marks={63}
              highlighted={10}
              longEvery={9}
            />
          </span>
        </div>
        <div
          className={`hero__card relative flex w-full flex-col desktop:absolute desktop:right-(--container-padding) desktop:bottom-15 desktop:w-[26.8125rem] ${wipeReveal}`}
        >
          <div className="flex items-stretch">
            <span className="flex flex-none items-center justify-center bg-accent px-4 py-2 text-logo-ink">
              <TimberMark />
            </span>
            <p
              className={`flex min-w-0 flex-auto items-center justify-center bg-bg-dark px-4 py-2 text-text-secondary ${type.mono}`}
            >
              <strong className="font-[inherit] text-text-white">18+</strong>{" "}
              years in the shop
            </p>
          </div>
          <div className="flex flex-col gap-2.5 bg-bg-white p-3">
            <p
              className={`flex items-center gap-2 text-text-primary after:h-px after:flex-auto after:bg-text-primary ${type.monoBold}`}
            >
              Timber
            </p>
            <p className={`text-text-secondary ${type.monoTight}`}>
              Custom cabinetry, built-ins and closets — measured in your home,
              cut in our shop, installed by the people who made it.
            </p>
          </div>
          <LinkButton
            href="#estimate"
            label="Get a free estimate"
            icon="dark"
            block
          />
        </div>
      </div>
      <div className="statement relative z-1 h-lvh bg-bg-dark page-motion:h-[300lvh] page-motion:bg-transparent">
        <div className="sticky top-0 flex h-lvh items-center gap-2.5 overflow-x-clip tablet:gap-[0.8125rem]">
          <StatementWord side="start" word="Make it" />
          <StatementWord side="end" word="Better." />
        </div>
      </div>
    </section>
  );
}
