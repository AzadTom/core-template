import { welcomeFacts } from "../../content/landing";
import { RollingNumber } from "../rolling-number";
import { Reveal } from "../motion";
import { container, Label, sectionSpace } from "../ui";

export function Welcome() {
  return (
    <section aria-labelledby="welcome-title" className={`pt-[84px] tablet:pt-28 desktop:pt-[150px] ${sectionSpace}`}>
      <div className={`grid gap-6 desktop:grid-cols-[1fr_3.17fr] ${container}`}>
        <Label className="self-start text-copy desktop:mt-3.5">Welcome</Label>
        <div className="grid gap-10 tablet:gap-14 desktop:gap-[72px]">
          <Reveal duration={0.9}>
            <h2 id="welcome-title" className="text-[28px]/[1.14] font-medium text-pretty tracking-[-.02em] tablet:text-[36px] desktop:text-[44px]">
              If it’s been a while, you’re exactly who we built this place for.{" "}
              <span className="text-muted">Expect longer appointments, prices you see up front and a team that will never make you feel bad about your teeth.</span>
            </h2>
          </Reveal>
          <div className="grid gap-7 border-t border-rule pt-7 tablet:grid-cols-3 tablet:gap-6">
            {welcomeFacts.map(({ value, start, suffix, detail }, index) => (
              <Reveal key={value} delay={index * 0.09} distance={20}>
                <div className="flex items-center gap-2 text-[32px]/none font-medium tracking-[-.04em] tablet:text-[38px] desktop:text-[44px] desktop:tracking-[-.03em]">
                  <RollingNumber {...{ value, start, suffix }} delay={0.1 + index * 0.08} />
                </div>
                <p className="mt-2 max-w-[230px] text-base/6 text-balance text-copy desktop:mt-3">{detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
