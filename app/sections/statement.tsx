import { statement } from "../content/landing";
import { Reveal, RevealWords } from "../components/animation";
import { Picture } from "../components/picture";
import {
  container,
  gutters,
  heading,
  sectionGap,
  sectionSpace,
} from "../components/styles";

export function Statement() {
  return (
    <section
      aria-labelledby="statement-title"
      className={`bg-deep ${gutters} ${sectionSpace}`}
    >
      <div
        className={`${container} ${sectionGap} flex flex-col items-center text-center`}
      >
        <h2
          id="statement-title"
          className={`${heading} max-w-[280px] text-balance tablet:max-w-[470px] laptop:max-w-[540px] wide:max-w-[650px]`}
        >
          <RevealWords text={statement.title} />
        </h2>
        <div className="flex w-full items-center gap-2.5 tablet:gap-16 laptop:gap-[106px]">
          <div className="h-px flex-1 bg-cream/50" />
          <Reveal
            distance={0}
            scale={1.1}
            className="h-[320px] w-[64.3%] max-w-[262px] overflow-hidden rounded-[4px] laptop:h-[331px]"
          >
            <Picture photo={statement.image} className="size-full" />
          </Reveal>
          <div className="h-px flex-1 bg-cream/50" />
        </div>
        <Reveal className="max-w-[672px] text-balance">
          <p>{statement.description}</p>
        </Reveal>
      </div>
    </section>
  );
}
