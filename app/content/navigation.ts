export const site = "https://enamel.framer.ai";
export const contact = `${site}/contact`;

type NavigationItem = { label: string; href: string };

export const pages: readonly NavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "Home V2", href: `${site}/home-v2` },
  { label: "About", href: `${site}/about` },
  { label: "Services", href: `${site}/services` },
  { label: "Testimonials", href: `${site}/testimonials` },
  { label: "Transformations", href: `${site}/transformations` },
  { label: "Team", href: `${site}/team` },
  { label: "Blog", href: `${site}/blog` },
  { label: "Contact", href: contact },
  { label: "404", href: `${site}/404` },
];

export const legal: readonly NavigationItem[] = [
  { label: "Privacy Policy", href: `${site}/privacy-policy` },
  { label: "Terms & Conditions", href: `${site}/terms-conditions` },
];

export const menuLinks = pages.filter(
  ({ href }) => href !== "/" && href !== `${site}/404`,
);
