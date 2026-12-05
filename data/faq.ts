export type Faq = { number: string; question: string; answer: string };

export const faqs: readonly Faq[] = [
  {
    number: "01",
    question: "How much does a custom built‑in cost?",
    answer:
      "Most built-ins land between $400 and $700 per linear foot, finished and installed. The estimator above gets you a range in ten seconds; a firm number comes after we measure.",
  },
  {
    number: "02",
    question: "How long does it take?",
    answer:
      "Four to eight weeks from the day you approve the drawings. Two of those are milling and finishing, and installation is usually a single day.",
  },
  {
    number: "03",
    question: "Do you do the installation too?",
    answer:
      "Always. The same people who cut the piece scribe it to your walls — that is the only way a custom fit stays custom.",
  },
  {
    number: "04",
    question: "What areas do you cover?",
    answer:
      "All five boroughs, plus Westchester and the near parts of New Jersey. Anything further we quote case by case.",
  },
  {
    number: "05",
    question: "Can you match cabinets I already have?",
    answer:
      "Usually. Bring us a door or a drawer front and we will match the species, the profile and the sheen — matching a factory finish exactly is the one thing we cannot promise.",
  },
];
