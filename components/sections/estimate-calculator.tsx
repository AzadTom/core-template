"use client";

import { useState } from "react";
import { TimberMark } from "@/components/ui/icons";
import {
  defaultSelections,
  estimateFields,
  estimateRange,
  selectedOption,
} from "@/data/estimator";

import { type, wipeReveal } from "@/components/ui/styles";

export function EstimateCalculator() {
  const [selections, setSelections] = useState(defaultSelections);

  return (
    <div
      className={`est__panel flex w-full min-w-0 flex-none flex-col justify-start desktop:w-auto desktop:flex-[0_26.8125rem] ${wipeReveal}`}
    >
      <div className="flex">
        <span className="flex items-center justify-center bg-accent px-4 py-2 text-logo-ink">
          <TimberMark />
        </span>
      </div>
      <div className="flex flex-col gap-2 bg-bg-white px-3 py-6 tablet:gap-6">
        {estimateFields.map((field) => {
          const id = `est-${field.id}`;
          return (
            <p
              className="flex min-h-11 items-center gap-2.5 overflow-clip tablet:min-h-0"
              key={id}
            >
              <label
                className={`flex min-w-11 flex-none cursor-pointer items-center self-stretch text-text-primary tablet:block tablet:min-w-0 tablet:self-auto ${type.monoBold}`}
                htmlFor={id}
              >
                {field.label}
              </label>
              <span
                className="est__dash h-0 min-w-4 flex-auto border-t border-dashed border-border-dark unrevealed:origin-left unrevealed:[scale:var(--draw,0)_1]"
                aria-hidden="true"
              />
              <span className="group/choice relative flex max-w-[55%] flex-none items-center self-stretch phone:max-w-[60%] tablet:items-stretch tablet:self-auto has-[select:focus-visible]:outline-2 has-[select:focus-visible]:outline-offset-2 has-[select:focus-visible]:outline-accent">
                <span
                  className={`est__choice-text min-w-0 truncate text-text-secondary desktop:pointer-fine:group-hover/choice:text-text-primary desktop:pointer-fine:group-hover/choice:underline ${type.monoTight}`}
                  aria-hidden="true"
                >
                  {selectedOption(field, selections[field.id]).label}
                </span>
                <select
                  className={`est__select absolute inset-0 h-full w-full cursor-pointer appearance-none opacity-0 no-script:hidden ${type.monoTight}`}
                  id={id}
                  name={field.id}
                  value={selections[field.id]}
                  onChange={(event) => {
                    const value = event.currentTarget.value;
                    setSelections((previous) => ({
                      ...previous,
                      [field.id]: value,
                    }));
                  }}
                >
                  {field.options.map(({ value, label }) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </span>
            </p>
          );
        })}
      </div>
      <p
        className={`flex items-center justify-center gap-2 bg-accent px-4 py-2 text-center text-text-white ${type.mono}`}
      >
        <span>Estimated range</span>
        <output
          className="[font:inherit]"
          htmlFor={estimateFields.map(({ id }) => `est-${id}`).join(" ")}
        >
          {estimateRange(selections)}
        </output>
      </p>
      <noscript>
        <p className="est__no-script px-4 py-3 text-text-white">
          Enable JavaScript to update the estimated range.
        </p>
      </noscript>
    </div>
  );
}
