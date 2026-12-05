import { TimberMark } from "@/components/ui/icons";
import { LinkButton } from "@/components/ui/link-button";
import { RevealText } from "@/components/ui/reveal-text";
import { Ruler } from "@/components/ui/ruler";
import { HeroVideo } from "./hero-video";

function StatementWord({
  side,
  word,
}: {
  side: "start" | "end";
  word: string;
}) {
  return (
    <div className={`statement__half statement__half--${side}`}>
      <p className="statement__word t-display">
        <span className="sr-only">{word}</span>
        <span aria-hidden="true">
          {Array.from(word, (character, index) => (
            <span className="statement__char" key={index}>
              <span>{character}</span>
            </span>
          ))}
        </span>
      </p>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="hero">
      <div className="hero__pin">
        <div className="hero__window">
          <HeroVideo />
        </div>
      </div>
      <div className="container--padded hero__stage">
        <div className="hero__lead">
          <p className="hero__quote t-mono t-mono--tight is-split">
            <RevealText text="“They measured a wall that was out of square by an inch and never mentioned it again. The shelves just fit.”" />
          </p>
          <div className="hero__headline">
            <span className="hero__block" aria-hidden="true" />
            <h1 className="hero__title t-display is-split">
              <RevealText text={"Built once.\nBuilt to fit."} />
            </h1>
            <div className="hero__stat">
              <span className="hero__stat-dot" aria-hidden="true" />
              <span className="hero__stat-rule">
                <Ruler orientation="horizontal" marks={60} highlighted={9} />
              </span>
              <span className="hero__stat-value t-stat">1.2K+</span>
              <span className="hero__stat-label t-mono">Pieces installed</span>
            </div>
          </div>
        </div>
        <div className="hero__edge" aria-hidden="true">
          <span className="t-mono-sm hero__edge-label is-split">
            <RevealText text="Home" />
          </span>
          <span className="hero__rule">
            <Ruler
              orientation="vertical"
              marks={63}
              highlighted={10}
              longEvery={9}
            />
          </span>
        </div>
        <div className="hero__card">
          <div className="hero__card-top">
            <span className="hero__card-mark">
              <TimberMark />
            </span>
            <p className="hero__card-years t-mono">
              <strong>18+</strong> years in the shop
            </p>
          </div>
          <div className="hero__card-body">
            <p className="hero__card-name t-mono t-mono--tight t-mono--bold">
              Timber
            </p>
            <p className="hero__card-blurb t-mono t-mono--tight">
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
      <div className="statement">
        <div className="statement__line">
          <StatementWord side="start" word="Make it" />
          <StatementWord side="end" word="Better." />
        </div>
      </div>
    </section>
  );
}
