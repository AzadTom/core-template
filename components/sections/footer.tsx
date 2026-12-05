import {
  contactLinks,
  sectionLinks,
  studioLinks,
  type NavigationLink,
} from "@/data/navigation";
import { TimberMark } from "@/components/ui/icons";

function FooterLink({
  link,
  compact = false,
}: {
  link: NavigationLink;
  compact?: boolean;
}) {
  return (
    <a
      className={`footer__link${compact ? " t-mono-wide t-mono-wide--sm" : ""}`}
      href={link.href}
      target={link.external ? "_blank" : undefined}
      rel={link.external ? "noopener noreferrer" : undefined}
    >
      <span className="footer__link-text">{link.label}</span>
    </a>
  );
}

function FooterNavigation({
  title,
  links,
}: {
  title: string;
  links: readonly NavigationLink[];
}) {
  return (
    <nav className="footer__col" aria-label={title}>
      <p className="footer__col-title t-mono-wide">{title}</p>
      <ul className="footer__col-list">
        {links.map((link) => (
          <li key={link.label}>
            <FooterLink link={link} compact />
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer" id="contact" tabIndex={-1}>
      <div className="container container--padded footer__inner">
        <div className="footer__top">
          <p className="footer__statement t-statement">
            Custom cabinetry and millwork, cut and finished in our own Brooklyn
            shop since 2008.
          </p>
          <div className="footer__links">
            <FooterNavigation title="Explore" links={sectionLinks} />
            <FooterNavigation title="Studio" links={studioLinks} />
            <div className="footer__contact">
              <p className="footer__col-title footer__contact-title">
                Let’s Talk
              </p>
              <p className="footer__contact-details">
                {contactLinks.map((link) => (
                  <FooterLink key={link.href} link={link} />
                ))}
              </p>
            </div>
          </div>
        </div>
        <div className="footer__brand" aria-hidden="true">
          <TimberMark className="footer__logo" large />
          <p className="footer__wordmark">Timber</p>
        </div>
      </div>
    </footer>
  );
}
