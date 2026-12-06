"use client";

import { useState } from "react";
import { address, email, phone, questions } from "../../content/landing";
import { Disclosure, Reveal } from "../motion";
import { container, focus, heading, Label, sectionSpace, smallHeading } from "../ui";

const contacts = [
  { title: "Call", ...phone },
  { title: "Write", ...email },
  { title: "Visit", ...address },
];

function Question({ title, answer, id }: { title: string; answer: string; id: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-t border-rule py-[23.5px]">
      <h3>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}
          className={`group grid w-full cursor-pointer grid-cols-[1fr_36px] items-center gap-6 text-left text-balance ${smallHeading} ${focus}`}>
          <span>{title}</span>
          <span aria-hidden="true" className="relative grid size-9 place-items-center rounded-full bg-sand transition-colors group-hover:bg-blush motion-reduce:transition-none">
            <span className="absolute h-px w-3 bg-ink" />
            <span className={`absolute h-px w-3 bg-ink transition-transform motion-reduce:transition-none ${open ? "rotate-0" : "rotate-90"}`} />
          </span>
        </button>
      </h3>
      <Disclosure id={id} open={open} className="pt-3 pr-[60px]">
        <p className="max-w-[520px] text-base/6 text-copy">{answer}</p>
      </Disclosure>
    </div>
  );
}

export function Questions() {
  return (
    <section aria-labelledby="questions-title" className={`grid gap-12 tablet:gap-16 desktop:grid-cols-[1fr_1.8fr] desktop:gap-[120px] ${container} ${sectionSpace}`}>
      <Reveal>
        <Label className="text-copy">Questions</Label>
        <h2 id="questions-title" className={`mt-4 tablet:mt-5 ${heading}`}>No question is too small.</h2>
        <p className="mt-[22px] text-base/6 text-copy tablet:mt-6 desktop:mt-7">If yours isn’t on the list, call, write or drop by.</p>
        <dl className="mt-7 tablet:mt-10 tablet:grid tablet:grid-cols-3 tablet:gap-6 desktop:mt-[46px] desktop:block">
          {contacts.map(({ title, label, href }) => (
            <div key={title} className="flex min-h-[52px] items-center justify-between border-t border-rule tablet:block tablet:pt-3.5 desktop:flex desktop:pt-0">
              <dt className="text-sm/[1.2] font-medium text-muted">{title}</dt>
              <dd className="text-base/6 tablet:mt-2 desktop:mt-0">
                <a href={href} target={href === address.href ? "_blank" : undefined}
                  rel={href === address.href ? "noreferrer" : undefined}
                  className={`hover:underline ${focus}`}>{label}</a>
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
      <Reveal distance={4} className="border-b border-rule">
        {questions.map(({ title, answer }, index) => <Question key={title} title={title} answer={answer} id={`faq-${index}`} />)}
      </Reveal>
    </section>
  );
}
