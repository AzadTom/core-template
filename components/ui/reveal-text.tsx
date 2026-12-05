import { Fragment } from "react";

export function RevealText({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text.replaceAll("\n", " ")}</span>
      <span aria-hidden="true">
        {text.split("\n").map((line, lineIndex) => (
          <Fragment key={lineIndex}>
            {lineIndex > 0 && <br />}
            {line.split(/(\s+)/).map((word, wordIndex) => (
              <Fragment key={wordIndex}>
                {/\s/.test(word)
                  ? word
                  : Array.from(word, (character, index) => (
                      <span
                        className="rv-char [[data-motion]_.is-split:not(.is-in)_&]:text-transparent"
                        key={index}
                      >
                        {character}
                      </span>
                    ))}
              </Fragment>
            ))}
          </Fragment>
        ))}
      </span>
    </>
  );
}
