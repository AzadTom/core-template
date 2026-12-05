export type Project = {
  number: string;
  place: string;
  piece: string;
  wood: string;
  image: string;
  alt: string;
  href: string;
};

export const projects: readonly Project[] = [
  {
    number: "01",
    place: "Park Slope",
    piece: "floor‑to‑ceiling bookshelf",
    wood: "white oak",
    image: "work-1",
    alt: "floor-to-ceiling bookshelf in white oak",
    href: "#work",
  },
  {
    number: "02",
    place: "DUMBO",
    piece: "reception desk",
    wood: "walnut",
    image: "work-2",
    alt: "reception desk in walnut",
    href: "#work",
  },
  {
    number: "03",
    place: "Fort Greene",
    piece: "kitchen cabinetry",
    wood: "white oak",
    image: "work-3",
    alt: "kitchen cabinetry in white oak",
    href: "#work",
  },
];
