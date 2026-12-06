import { socialIcons } from "../../content/icons";
import { address, footerLinks, hours } from "../../content/landing";
import { Reveal } from "../motion";
import { container, destination, focus, Label, Logo } from "../ui";

const socialLinks = [
  { icon: "instagram", label: "Crescent on Instagram", href: "https://www.instagram.com/" },
  { icon: "facebook", label: "Crescent on Facebook", href: "https://www.facebook.com/" },
  { icon: "google", label: "Crescent on Google reviews", href: "https://www.google.com/maps" },
] as const;

export function Footer() {
  return (
    <footer className={`pt-[72px] tablet:pt-24 desktop:pt-[120px] ${container}`}>
      <div className="grid items-start gap-y-11 tablet:grid-cols-[auto_auto_auto_240px] tablet:justify-between tablet:gap-y-12 desktop:gap-y-0 desktop:grid-cols-[220px_auto_auto_auto_280px]">
        <div className="tablet:col-span-4 desktop:col-span-1">
          <Logo />
          <p className="mt-5 text-base/6 text-balance text-copy tablet:max-w-[340px] desktop:max-w-[220px]">
            A dental studio for people who put it off. Longer visits, honest prices and no lectures.
          </p>
          <div className="mt-7 flex gap-2">
            {socialLinks.map(({ icon, label, href }) => (
              <a key={icon} href={href} aria-label={label} target="_blank" rel="noreferrer"
                className={`grid size-11 place-items-center rounded-full border border-rule bg-white transition-colors hover:border-ink hover:bg-ink hover:text-paper motion-reduce:transition-none ${focus}`}>
                <svg aria-hidden="true" viewBox="0 0 16 16" className="size-[18px]" fill="currentColor">
                  {socialIcons[icon].map(({ d, transform }) => <path key={d} d={d} transform={transform} />)}
                </svg>
              </a>
            ))}
          </div>
        </div>
        {footerLinks.map(({ title, links }) => (
          <div key={title}>
            <Label className="h-7 text-copy">{title}</Label>
            <ul className="mt-5 grid gap-3 text-base/6 text-copy">
              {links.map(({ href, label }) => (
                <li key={label}>
                  <a href={destination(href)} target={href === address.href ? "_blank" : undefined}
                    rel={href === address.href ? "noreferrer" : undefined}
                    className={`hover:text-ink hover:underline ${focus}`}>{label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <Label className="h-7 text-copy">Hours</Label>
          <dl className="mt-3.5">
            {hours.map(({ day, time }) => (
              <div key={day} className="flex justify-between min-h-9 items-center gap-4 text-base/6 not-last:border-b not-last:border-rule">
                <dt className="text-copy">{day}</dt><dd>{time}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="pt-16 pb-7 tablet:pt-24 tablet:pb-9 desktop:pt-28 desktop:pb-11">
        <Reveal className="[container-type:inline-size]" distance={24}>
          <p className="-ml-[.032em] pb-[.165em] text-[length:calc(100cqw/5.952)]/none font-medium tracking-[-.03em] whitespace-nowrap">
            See you <span className="relative">soon
              <svg aria-hidden="true" viewBox="0 0 100 16" preserveAspectRatio="none"
                className="pointer-events-none absolute inset-x-0 top-[94%] h-[.115em] w-full overflow-visible text-peach">
                <path d="M1 2 Q50 29 99 2" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              </svg>
            </span>.
          </p>
        </Reveal>
      </div>
      <div className="flex flex-col gap-3 border-t border-rule pt-5 pb-7 text-sm/[1.45] tablet:flex-row tablet:justify-between tablet:pt-6 tablet:pb-8">
        <p className="text-muted">© 2026 Crescent Dental Studio</p>
        <div className="flex gap-6 text-copy">
          <a href={destination("/legal/privacy")} className={`hover:underline ${focus}`}>Privacy</a>
          <a href={destination("/legal/terms")} className={`hover:underline ${focus}`}>Terms</a>
        </div>
      </div>
    </footer>
  );
}
