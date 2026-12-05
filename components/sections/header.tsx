import { sectionLinks, studioUrl } from "@/data/navigation";
import { TimberMark } from "@/components/ui/icons";
import { LinkButton } from "@/components/ui/link-button";
import { RevealText } from "@/components/ui/reveal-text";

export function SiteHeader() {
  return (
    <header className="header">
      <div className="container--padded header__inner">
        <a className="header__brand" href="/">
          <TimberMark className="header__logo" />
          <span className="header__wordmark t-brand">Timber</span>
        </a>
        <nav className="header__nav" aria-label="Main">
          <ul className="header__links">
            {sectionLinks.map(({ href, label }) => (
              <li key={href}>
                <a className="header__link" href={href}>
                  <span className="header__bullet" aria-hidden="true" />
                  <span className="section-label is-split">
                    <RevealText text={label} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <LinkButton
            href={studioUrl}
            external
            label="Get a free"
            collapseSuffix=" estimate"
          />
        </nav>
      </div>
    </header>
  );
}
