type Service = {
  number: string;
  name: string;
  caption?: string;
  image: string;
  alt: string;
};

export const initialServiceIndex = 2;

export const services: readonly Service[] = [
  {
    number: "01",
    name: "Built-ins",
    caption: "Built‑ins",
    image: "wwm-01.webp",
    alt: "Built-in oak shelving and cabinets framing a brick fireplace",
  },
  {
    number: "02",
    name: "Closets",
    image: "wwm-02.webp",
    alt: "A closet fitted with oak drawers, shelves and hanging rails",
  },
  {
    number: "03",
    name: "Kitchen cabinetry",
    image: "wwm-03.webp",
    alt: "Oak kitchen cabinetry with open shelves and a farmhouse sink",
  },
  {
    number: "04",
    name: "Bookshelves",
    image: "wwm-04.webp",
    alt: "A floor-to-ceiling oak bookcase with a rolling library ladder",
  },
  {
    number: "05",
    name: "Bars & banquettes",
    image: "wwm-05.webp",
    alt: "A leather corner banquette beneath an oak wine shelf",
  },
  {
    number: "06",
    name: "Reception desks",
    image: "wwm-06.webp",
    alt: "A curved oak reception desk in front of a panelled wall",
  },
];
