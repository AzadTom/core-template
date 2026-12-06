"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { visitSteps } from "../../content/landing";
import { Disclosure, easeOut, Reveal, usePhoneLayout } from "../motion";
import { focus, heading, Label, panelContainer, PhotoImage, sectionSpace, smallHeading } from "../ui";

export function FirstVisit() {
  const [activeStep, setActiveStep] = useState(0);
  const reduced = useReducedMotion();
  const phoneLayout = usePhoneLayout();

  return (
    <section aria-labelledby="first-visit-title" className={`${panelContainer} ${sectionSpace}`}>
      <Reveal className="grid overflow-hidden rounded-[24px] bg-ink p-2 text-paper tablet:grid-cols-[4fr_5fr] tablet:grid-rows-[auto_1fr] tablet:rounded-[28px] tablet:p-3 desktop:grid-cols-2 desktop:rounded-[36px] desktop:p-4">
        <div className="grid gap-4 px-4 py-6 tablet:col-start-2 tablet:row-start-1 tablet:gap-4 tablet:px-7 tablet:pt-7 tablet:pb-0 desktop:gap-5 desktop:pt-10 desktop:pr-4 desktop:pl-14">
          <Label className="text-soft">First visit</Label>
          <h2 id="first-visit-title" className={heading}>Your first hour begins with coffee and ends with a plan.</h2>
        </div>
        <div id="first-visit-photos" className="relative aspect-[1.1] overflow-hidden rounded-2xl bg-sand tablet:col-start-1 tablet:row-span-2 tablet:row-start-1 tablet:aspect-auto desktop:rounded-[20px]">
          {visitSteps.map(({ photo }, index) => (
            <motion.div key={photo.file} aria-hidden={index !== activeStep}
              className="absolute inset-0" initial={false}
              animate={{ opacity: index === activeStep ? 1 : 0, scale: reduced || index === activeStep ? 1 : 1.04 }}
              transition={reduced ? { duration: 0 } : { duration: 0.5, ease: easeOut }}>
              <PhotoImage photo={photo} />
            </motion.div>
          ))}
        </div>
        <ol className="px-4 pt-3.5 pb-6 tablet:col-start-2 tablet:row-start-2 tablet:px-7 tablet:pt-10 tablet:pb-7 desktop:pt-14 desktop:pr-10 desktop:pb-10 desktop:pl-14">
          {visitSteps.map(({ title, time, detail }, index) => {
            const open = index === activeStep;
            const id = `visit-step-${index}`;
            return (
              <li key={id} className="border-t border-rule-dark">
                <h3>
                  <button type="button" aria-expanded={phoneLayout ? undefined : open}
                    aria-pressed={phoneLayout ? open : undefined} aria-controls={phoneLayout ? "first-visit-photos" : id}
                    onClick={() => setActiveStep(index)}
                    className={`group grid min-h-[76px] w-full cursor-pointer grid-cols-[40px_1fr_auto] items-center py-[18px] text-left tablet:min-h-[77px] desktop:min-h-[78.5px] ${focus}`}>
                    <span className="text-sm/[1.2] font-medium text-soft">0{index + 1}</span>
                    <span className={smallHeading}>
                      <span className={`relative inline-block after:absolute after:inset-x-0 after:-bottom-2 after:h-2 after:rounded-[50%] after:border-b-2 after:border-peach after:transition-opacity motion-reduce:after:transition-none ${open ? "after:opacity-100" : "after:opacity-0 group-hover:after:opacity-100"}`}>
                        {title}
                      </span>
                    </span>
                    <span className={`ml-3 text-sm/[1.2] font-medium ${open ? "" : "text-soft"}`}>{time}</span>
                  </button>
                </h3>
                <p className="pb-6 pl-10 text-base/6 text-balance text-soft tablet:hidden">{detail}</p>
                <div className="mobile:hidden">
                  <Disclosure id={id} open={open} className="pb-6 pl-10">
                    <p className="max-w-[344px] text-base/6 text-balance text-soft">{detail}</p>
                  </Disclosure>
                </div>
              </li>
            );
          })}
        </ol>
      </Reveal>
    </section>
  );
}
