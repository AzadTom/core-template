"use client";

import { useState } from "react";
import { TimberMark } from "@/components/ui/icons";
import {
  defaultSelections,
  estimateFields,
  estimateRange,
  selectedOption,
} from "@/data/estimator";

export function EstimateCalculator() {
  const [selections, setSelections] = useState(defaultSelections);

  return (
    <div className="est__panel">
      <div className="est__bar">
        <span className="est__mark">
          <TimberMark />
        </span>
      </div>
      <div className="est__card">
        {estimateFields.map((field) => {
          const id = `est-${field.id}`;
          return (
            <p className="est__row" key={id}>
              <label
                className="est__label t-mono t-mono--tight t-mono--bold"
                htmlFor={id}
              >
                {field.label}
              </label>
              <span className="est__dash" aria-hidden="true" />
              <span className="est__choice">
                <span
                  className="est__choice-text t-mono t-mono--tight"
                  aria-hidden="true"
                >
                  {selectedOption(field, selections[field.id]).label}
                </span>
                <select
                  className="est__select t-mono t-mono--tight"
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
      <p className="est__total t-mono">
        <span>Estimated range</span>
        <output
          className="est__value"
          htmlFor={estimateFields.map(({ id }) => `est-${id}`).join(" ")}
        >
          {estimateRange(selections)}
        </output>
      </p>
      <noscript>
        <p className="est__no-script">
          Enable JavaScript to update the estimated range.
        </p>
      </noscript>
    </div>
  );
}
