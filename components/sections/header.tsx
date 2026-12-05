import { sectionLinks, studioUrl } from "@/data/navigation";
import { TimberMark } from "@/components/ui/icons";
import { LinkButton } from "@/components/ui/link-button";
import { RevealText } from "@/components/ui/reveal-text";

import { gutters, type, wipeReveal } from "@/components/ui/styles";

export function SiteHeader() {
  return (
    <header className="header absolute inset-x-0 top-0 z-10 py-4 @container/header before:pointer-events-none before:absolute before:inset-[0_0_-50%] before:-z-1 before:mask-[linear-gradient(#000_0%_35%,transparent_100%)] before:[-webkit-backdrop-filter:blur(15px)]">
      <div
        className={`${gutters} flex min-h-10 flex-wrap items-center justify-between gap-3`}
      >
        <a
          className={`header__brand flex min-h-11 flex-none items-center gap-[0.5625rem] text-accent ${wipeReveal}`}
          href="/"
        >
          <TimberMark />
          <span className={`${type.brand} uppercase text-text-white`}>
            Timber
          </span>
        </a>
        <nav
          className="flex flex-none items-center gap-10 @max-[21.66rem]/header:hidden"
          aria-label="Main"
        >
          <ul className="hidden items-center gap-10 desktop:flex">
            {sectionLinks.map(({ href, label }) => (
              <li key={href}>
                <a
                  className="header__link group/header-link flex items-center gap-2"
                  href={href}
                >
                  <span
                    className={`header__bullet size-1 flex-none bg-text-white desktop:pointer-fine:group-hover/header-link:bg-accent ${wipeReveal}`}
                    aria-hidden="true"
                  />
                  <span className={`section-label is-split ${type.section}`}>
                    <RevealText text={label} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <LinkButton
            href={studioUrl}
            compact
            className={wipeReveal}
            external
            label="Get a free"
            collapseSuffix=" estimate"
          />
        </nav>
      </div>
    </header>
  );
}
