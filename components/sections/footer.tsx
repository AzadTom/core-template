import {
  contactLinks,
  sectionLinks,
  studioLinks,
  type NavigationLink,
} from "@/data/navigation";
import { TimberMark } from "@/components/ui/icons";

import { container, focusOutline, type } from "@/components/ui/styles";

function FooterLink({
  link,
  compact = false,
}: {
  link: NavigationLink;
  compact?: boolean;
}) {
  return (
    <a
      className={`group/footer-link relative opacity-80 transition-opacity duration-150 ease-[ease] before:absolute before:top-1/2 before:left-0 before:size-1 before:-translate-y-1/2 before:scale-0 before:bg-accent before:transition-[scale] before:duration-350 before:ease-timber desktop:pointer-fine:hover:opacity-100 desktop:pointer-fine:hover:before:scale-100 ${focusOutline} ${compact ? type.monoWideSmall : ""}`}
      href={link.href}
      target={link.external ? "_blank" : undefined}
      rel={link.external ? "noopener noreferrer" : undefined}
    >
      <span className="inline-block transition-[translate] duration-350 ease-timber desktop:pointer-fine:group-hover/footer-link:translate-x-3">
        {link.label}
      </span>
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
    <nav
      className="flex flex-col gap-4 whitespace-nowrap text-text-white desktop:gap-5"
      aria-label={title}
    >
      <p className={type.monoWide}>{title}</p>
      <ul className="flex flex-col gap-3 [&>li]:flex">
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
    <footer
      className="overflow-clip bg-bg-dark pt-(--section-py-sm)"
      id="contact"
      tabIndex={-1}
    >
      <div
        className={`${container} @container flex flex-col gap-9 phone:gap-10 tablet:gap-12 desktop:gap-15`}
      >
        <div className="footer__top flex flex-col items-start justify-between gap-8 phone:gap-10 desktop:flex-row">
          <p
            className={`min-w-0 flex-none text-text-white desktop:flex-[0_24.6875rem] ${type.statement}`}
          >
            Custom cabinetry and millwork, cut and finished in our own Brooklyn
            shop since 2008.
          </p>
          <div className="flex min-w-0 flex-none flex-wrap items-start justify-between gap-x-6 gap-y-7 self-stretch phone:gap-y-8 tablet:flex-nowrap tablet:gap-y-10 desktop:flex-[0_39.1875rem] desktop:gap-10 desktop:self-auto">
            <FooterNavigation title="Explore" links={sectionLinks} />
            <FooterNavigation title="Studio" links={studioLinks} />
            <div className="flex flex-col gap-3 whitespace-nowrap text-text-white">
              <p className="font-mono leading-normal font-semibold">
                Let’s Talk
              </p>
              <p className="flex flex-col font-mono leading-normal">
                {contactLinks.map((link) => (
                  <FooterLink key={link.href} link={link} />
                ))}
              </p>
            </div>
          </div>
        </div>
        <div
          className="footer__brand -mb-[6.51cqw] flex items-center gap-[8.04cqw] text-accent unrevealed:translate-y-[var(--rise,110%)]"
          aria-hidden="true"
        >
          <TimberMark large />
          <p className="whitespace-nowrap font-mono text-[21.46cqw] leading-none font-normal tracking-[-0.03em] text-text-white uppercase">
            Timber
          </p>
        </div>
      </div>
    </footer>
  );
}
