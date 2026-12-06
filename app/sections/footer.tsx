import { logo, services } from "../content/landing";
import { legal, pages, site } from "../content/navigation";
import { SocialIcons } from "../components/social-icons";
import { container, focus, gutters } from "../components/styles";

const columns = [
  { title: "Pages", links: pages },
  {
    title: "Services",
    links: services.map(({ title, id }) => ({
      label: title,
      href: `${site}/services/${id}`,
    })),
  },
  { title: "Legal", links: legal },
];

export function Footer() {
  return (
    <footer
      className={`relative isolate overflow-hidden bg-deep pt-16 pb-[120px] tablet:pt-[72px] tablet:pb-40 laptop:pt-20 laptop:pb-[200px] wide:pt-[100px] ${gutters}`}
    >
      <div className={`${container} grid gap-10 laptop:gap-[100px]`}>
        <div className="flex items-center gap-4 laptop:gap-10">
          <a href="/" aria-label="Enamel home" className={focus}>
            <img
              {...logo}
              className="h-[34px] w-[106px] object-contain laptop:w-[120px]"
            />
          </a>
          <div className="h-px flex-1 bg-cream/40" />
          <SocialIcons />
        </div>
        <div className="grid gap-10 tablet:grid-cols-[35%_1fr] tablet:grid-rows-[auto_1fr] tablet:gap-x-16 laptop:grid-cols-[42%_1fr] laptop:gap-x-10">
          <p className="max-w-[430px] text-balance text-[21px]/[1.35] font-medium text-lime max-tablet:border-b max-tablet:border-cream/25 max-tablet:pb-10 laptop:text-[22.5px]/[1.4]">
            A great smile isn&apos;t something you notice. It&apos;s something
            you feel every time you walk into a room.
          </p>
          <nav
            aria-label="Footer navigation"
            className="grid gap-10 tablet:row-span-2 tablet:flex tablet:flex-wrap tablet:justify-between tablet:gap-5"
          >
            {columns.map(({ title, links }) => (
              <div
                key={title}
                className="grid content-start gap-4 max-tablet:gap-2"
              >
                <h2 className="font-medium text-lime">{title}</h2>
                <ul className="grid gap-3">
                  {links.map(({ label, href }) => (
                    <li key={href}>
                      <a
                        href={href}
                        aria-current={href === "/" ? "page" : undefined}
                        className={`hover:underline ${focus}`}
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          <p className="max-w-[275px] max-tablet:max-w-none max-tablet:border-t max-tablet:border-cream/25 max-tablet:pt-10 max-tablet:text-[12px] tablet:row-start-2 tablet:self-start">
            Copyright &copy; 2026 Enamel. All rights reserved. Designed by{" "}
            <a
              href="https://fazal.site"
              target="_blank"
              rel="noreferrer"
              className={`hover:underline ${focus}`}
            >
              Fazal
            </a>
            .
          </p>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-12 hidden h-[122px] justify-center gap-1 overflow-visible tablet:flex"
      >
        {Array.from({ length: 17 }, (_, index) => (
          <img
            key={index}
            src="/enamel/tooth.svg"
            alt=""
            className="size-[121px] shrink-0 odd:-rotate-6 even:rotate-6"
          />
        ))}
      </div>
    </footer>
  );
}
