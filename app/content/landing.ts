export type Photo = { src: string; alt: string };
export type Disclosure = { title: string; description: string };
type Service = Disclosure & {
  id: string;
  image: Photo;
  treatments: readonly Disclosure[];
};
export type Comparison = { before: Photo; after: Photo };
export type Testimonial = { image: Photo; quote: string; author: string };
type Clinician = { image: Photo; name: string; role: string };
export type Metric = {
  value: number;
  suffix: string;
  label: string;
  decimals?: number;
};

export const logo = {
  src: "/enamel/logo.svg",
  alt: "Enamel white logo",
};

export const hero = {
  title: "A calmer way to care for your smile.",
  description:
    "We combine modern dentistry, thoughtful communication, and a gentle approach to help you feel confident from the moment you arrive.",
  image: {
    src: "/enamel/hero.webp",
    alt: "A young woman smiling showing her teeth",
  },
};

export const aboutCopy =
  "Our team combines decades of advanced training with a genuine eye for what looks right, not just what passes clinically. Every case is planned with precision, delivered with care, and built to hold up long after you leave the chair.";

export const stats: readonly Metric[] = [
  { value: 21, suffix: "+", label: "Years of Experience" },
  { value: 2.4, suffix: "K+", label: "Patient Treated", decimals: 1 },
  { value: 99, suffix: "%", label: "Patients’ Satisfaction" },
  { value: 40, suffix: "+", label: "Team Members" },
];

export const aboutImages: readonly Photo[] = [
  {
    src: "/enamel/clinic-team.png",
    alt: "Image of two dentists posing",
  },
  {
    src: "/enamel/dental-treatment.jpeg",
    alt: "Female Dentists treating the patient's teeth",
  },
  {
    src: "/enamel/clinic-treatment.jpeg",
    alt: "Female Dentists treating the patient's teeth",
  },
  {
    src: "/enamel/dental-tool.jpeg",
    alt: "A tool for dentists",
  },
  {
    src: "/enamel/patient-treatment.jpeg",
    alt: "Female Dentists treating the patient's teeth",
  },
];

export const statement = {
  title: "Great dental work is visible and that’s the whole point",
  description:
    "When your smile changes, people notice. They just can't explain why. You look rested, confident, different in a way they can't quite place. That's what great dental work does. It doesn't announce itself. It just makes you impossible to ignore.",
  image: {
    src: "/enamel/statement.webp",
    alt: "a young white woman smiling confidently",
  },
};

export const services: readonly Service[] = [
  {
    id: "esthetic-dentistry",
    title: "Esthetic Dentistry",
    description:
      "For patients who want their smile to look exactly the way they want it to look. No compromise on the result.",
    image: {
      src: "/enamel/esthetic.png",
      alt: "A female dentist fixing teeth",
    },
    treatments: [
      {
        title: "Porcelain Veneers",
        description:
          "Custom-crafted shells bonded to the front of your teeth. They correct shape, color, size, and spacing in one treatment.",
      },
      {
        title: "Composite Bonding",
        description:
          "Tooth-colored resin sculpted directly onto the tooth surface. Fixes chips, closes gaps, and reshapes teeth in one visit.",
      },
      {
        title: "Teeth Whitening",
        description:
          "Professional-grade whitening that delivers brighter, even results without the downsides of over-the-counter products.",
      },
      {
        title: "Smile Design",
        description:
          "A complete planning process that maps the final result digitally before any treatment begins. You approve it first.",
      },
      {
        title: "Gum Contouring",
        description:
          "Reshaping the gum line to balance the relationship between teeth and gums. Corrects a gummy smile or uneven height.",
      },
    ],
  },
  {
    id: "restorative-dentistry",
    title: "Restorative Dentistry",
    description:
      "For teeth that are damaged, decayed, or missing. We restore full function without treating aesthetics as an afterthought.",
    image: {
      src: "/enamel/restorative.jpg",
      alt: "A female dentist fixing teeth",
    },
    treatments: [
      {
        title: "Dental Crowns",
        description:
          "A full-coverage cap that restores a damaged or weakened tooth to full function. Matched to your natural color and bite.",
      },
      {
        title: "Dental Bridges",
        description:
          "A fixed restoration that fills the gap left by a missing tooth, anchored to neighboring teeth or implants.",
      },
      {
        title: "Full Mouth Rehabilitation",
        description:
          "A comprehensive treatment plan that restores function and appearance across an entire mouth with extensive damage or tooth loss.",
      },
      {
        title: "Inlays and Onlays",
        description:
          "Custom-made restorations for moderate tooth damage. More conservative than a full crown, more durable than a direct filling.",
      },
      {
        title: "Tooth-Colored Fillings",
        description:
          "Composite resin fillings matched precisely to your natural tooth color. No metal, no visibility — just a restored tooth.",
      },
    ],
  },
  {
    id: "implant-dentistry",
    title: "Implant Dentistry",
    description:
      "The permanent solution for missing teeth. Built to function, look, and feel like the real thing.",
    image: {
      src: "/enamel/implant.jpg",
      alt: "a young woman showing teeth",
    },
    treatments: [
      {
        title: "Single Tooth Implants",
        description:
          "A titanium post placed into the jawbone with a custom crown on top. Replaces the root and the tooth completely.",
      },
      {
        title: "Implant-Supported Bridges",
        description:
          "Multiple missing teeth replaced using implants as anchors instead of natural teeth. Healthy adjacent teeth stay untouched.",
      },
      {
        title: "All-on-4 Implants",
        description:
          "Full arch restoration on four strategically placed implants. A fixed, permanent set of teeth in a single surgical appointment.",
      },
      {
        title: "Implant Restoration",
        description:
          "Replacing or upgrading the crown or abutment on an existing implant post without removing or disturbing the implant itself.",
      },
      {
        title: "Bone Grafting & Sinus Lift",
        description:
          "Site preparation that rebuilds the bone needed to support a stable, long-lasting dental implant.",
      },
    ],
  },
  {
    id: "preventive-care",
    title: "Preventive Care",
    description:
      "The work that keeps everything else from becoming a problem. Done thoroughly, every visit.",
    image: {
      src: "/enamel/preventive.jpg",
      alt: "dentists fixing teeth",
    },
    treatments: [
      {
        title: "Dental Cleaning & Scaling",
        description:
          "Professional removal of plaque and tartar above and below the gum line. The foundation of long-term oral health.",
      },
      {
        title: "Digital X-Rays & Screening",
        description:
          "Low-radiation imaging that reveals cavities, bone changes, and early issues before they become visible or symptomatic.",
      },
      {
        title: "Fluoride Treatment",
        description:
          "Clinically applied fluoride that strengthens enamel and significantly reduces cavity risk. Quick, painless, and evidence-based.",
      },
      {
        title: "Fissure Sealants",
        description:
          "Protective resin coatings applied to the chewing surfaces of back teeth to block bacteria from settling in hard-to-clean grooves.",
      },
      {
        title: "Oral Hygiene Coaching",
        description:
          "Personalized guidance on brushing, flossing, and daily habits — a practical review of what is working and what is not.",
      },
    ],
  },
];

export const transformations: readonly Comparison[] = [
  {
    before: {
      src: "/enamel/transformation-1-before.webp",
      alt: "a young white woman smiling showing bad teeth",
    },
    after: {
      src: "/enamel/transformation-1-after.webp",
      alt: "a young white woman smiling showing teeth",
    },
  },
  {
    before: {
      src: "/enamel/transformation-2-before.webp",
      alt: "Image of a bad smile",
    },
    after: {
      src: "/enamel/transformation-2-after.webp",
      alt: "Image of a bad smile",
    },
  },
  {
    before: {
      src: "/enamel/transformation-3-before.webp",
      alt: "a young woman smiling showing teeth",
    },
    after: {
      src: "/enamel/transformation-3-after.webp",
      alt: "a young woman smiling showing teeth",
    },
  },
  {
    before: {
      src: "/enamel/transformation-4-before.webp",
      alt: "a young woman smiling showing teeth",
    },
    after: {
      src: "/enamel/transformation-4-after.webp",
      alt: "a young woman smiling showing teeth",
    },
  },
  {
    before: {
      src: "/enamel/transformation-5-before.webp",
      alt: "a young man showing teeth",
    },
    after: {
      src: "/enamel/transformation-5-after.webp",
      alt: "a young man showing teeth",
    },
  },
];

export const testimonials: readonly Testimonial[] = [
  {
    image: {
      src: "/enamel/maria.webp",
      alt: "a young woman smiling showing teeth",
    },
    quote:
      "“I'd put off fixing my teeth for years. Not because of the cost, because I didn't trust anyone enough to actually do it. Three months later I have veneers I think about every time I look in the mirror. In a good way.”",
    author: "— Maria T.",
  },
  {
    image: {
      src: "/enamel/james.webp",
      alt: "a young man smiling showing teeth",
    },
    quote:
      "“I came in for a cleaning and left with a full treatment plan I actually understood. First time a dentist has ever explained things to me like I was an adult.”",
    author: "— James R.",
  },
  {
    image: {
      src: "/enamel/carlos.webp",
      alt: "a young man smiling showing teeth",
    },
    quote:
      "\"The implant looks identical to the tooth next to it. My own dentist back home couldn't tell which one it was. That's all I needed to know.\"",
    author: "— Carlos M.",
  },
  {
    image: {
      src: "/enamel/sandra.webp",
      alt: "Testimonial Card (Liv9TX5dF)",
    },
    quote:
      "I've been to a lot of dental offices. This is the first one that didn't feel like I was being rushed through. They took their time. So did I.",
    author: "— Sandra L.",
  },
];

export const team: readonly Clinician[] = [
  {
    image: {
      src: "/enamel/joel-gale.webp",
      alt: "a young man showing teeth",
    },
    name: "Dr. Joel Gale",
    role: "Founder and Lead Clinician",
  },
  {
    image: {
      src: "/enamel/maria-ali.webp",
      alt: "Muslim woman smiling",
    },
    name: "Dr. Maria Ali",
    role: "Associate Dentist, General and Preventive Care",
  },
  {
    image: {
      src: "/enamel/nuria-otero.webp",
      alt: "Image of a Female dentist",
    },
    name: "Dr. Nuria Otero",
    role: "Partner, Prosthodontics",
  },
  {
    image: {
      src: "/enamel/larry-grillo.webp",
      alt: "Image of a male dentist",
    },
    name: "Dr. Larry Grillo",
    role: "Senior Partner, Restorative and Cosmetic Dentistry",
  },
];

export const faq: readonly Disclosure[] = [
  {
    title: "How do I know which treatment is right for me?",
    description:
      "That's exactly what the consultation is for. We look at where your teeth are now, what you want them to look like, and what's actually achievable. You leave with a clear plan, not a sales pitch.",
  },
  {
    title: "Do you see new patients?",
    description:
      "Yes. All three locations are accepting new patients. Book a consultation and we'll take it from there.",
  },
  {
    title: "How long do veneers last?",
    description:
      "With proper care, porcelain veneers last anywhere from 10 to 20 years. The quality of the materials and the precision of the placement make the biggest difference in how long they hold up. Both are things we take seriously.",
  },
  {
    title: "Is the process painful?",
    description:
      "Most procedures are far more comfortable than patients expect. We use local anesthesia for anything that warrants it and take the time to make sure you're settled before we start. If something feels off, you tell us and we stop.",
  },
  {
    title: "How much does treatment cost?",
    description:
      "It depends entirely on what you need. We don't quote prices before we've had a proper look. What we do is give you a complete, itemized treatment plan with no hidden costs before anything is agreed to.",
  },
  {
    title: "Can I get everything done in one place?",
    description:
      "Yes. From preventive care and restorations to veneers, implants, and facial aesthetics, it's all available across our three locations. You won't be referred out for anything we can handle here.",
  },
  {
    title: "Do you offer payment options?",
    description:
      "Yes. We work with financing options that allow you to spread the cost of treatment over time. Ask us during your consultation and we'll walk you through what's available.",
  },
];

export const consultation = {
  title: "Ready to change what you see in the mirror?",
  description:
    "Join hundreds of patients across US who made the decision to stop settling for a smile that doesn't reflect who they are.",
  note: "Your first consultation is a conversation, not a commitment.",
  benefits: [
    "No hidden costs.",
    "Same specialist from start to finish.",
    "Results built around your face.",
  ],
  image: {
    src: "/enamel/family.webp",
    alt: "A family enjoying the sunshine",
  },
  mobileImage: {
    src: "/enamel/family-mobile.jpg",
    alt: "A family enjoying the sunshine",
  },
};
