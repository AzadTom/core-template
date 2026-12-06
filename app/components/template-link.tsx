import { Reveal } from "./motion";
import { focus } from "./ui";

export function TemplateLink() {
  return (
    <Reveal onMount delay={1.4} distance={16}
      className="pointer-events-none fixed right-5 bottom-5 z-30">
      <a href="https://framer.link/iULs7fe" target="_blank" rel="noreferrer"
        className={`pointer-events-auto inline-flex h-12 items-center gap-2 rounded-full border border-white/15 bg-ink px-4 text-base/[1.2] font-medium text-paper shadow-[0_14px_34px_-10px_#17151280] transition-colors hover:bg-copy motion-reduce:transition-none ${focus}`}>
        <svg aria-hidden="true" viewBox="4 0 16 24" className="h-4 w-[11px]" fill="currentColor">
          <path d="M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z" />
        </svg>
        Use this template
      </a>
    </Reveal>
  );
}
