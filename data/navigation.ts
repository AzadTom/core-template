export type NavigationLink = {
  label: string;
  href: string;
  external?: boolean;
};

export const studioUrl = "https://temlis.com";

export const sectionLinks: readonly NavigationLink[] = [
  { label: "What we make", href: "#what-we-make" },
  { label: "Pricing", href: "#estimate" },
  { label: "Projects", href: "#work" },
  { label: "FAQ", href: "#faq" },
];

export const studioLinks: readonly NavigationLink[] = [
  { label: "Portfolio", href: studioUrl, external: true },
  { label: "Company", href: studioUrl, external: true },
  { label: "Blogs", href: studioUrl, external: true },
];

export const contactLinks: readonly NavigationLink[] = [
  { label: "(814) 413-9191", href: "tel:8144139191" },
  { label: "hello@timber.com", href: "mailto:hello@timber.com" },
];
