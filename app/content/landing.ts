export type Photo = { file: string; alt: string };
export const photoUrl = (file: string) => `/images/${file}`;

export const publishedSite = "https://innovative-opportunity-011796.framer.app";
export const phone = { label: "(206) 555-0142", href: "tel:+12065550142" };
export const email = { label: "hello@crescent.dental", href: "mailto:hello@crescent.dental" };
export const address = {
  label: "214 Linden Avenue, Seattle",
  href: "https://www.google.com/maps/search/?api=1&query=214+Linden+Avenue+Seattle+WA+98102",
};

export type Destination = { label: string; href: string };
export const navigation: Destination[] = [
  { label: "Treatments", href: "/treatments" },
  { label: "Results", href: "/results" },
  { label: "About", href: "/about" },
  { label: "Fees", href: "/fees" },
  { label: "Journal", href: "/journal" },
];
export const booking: Destination = { label: "Book a visit", href: "/contact" };

export const portraits: Photo[] = [
  { file: "oXT3zDxYoJZjvVZJyxQOOiRXnNc.jpg", alt: "Woman with a dark bob in a pink blazer" },
  { file: "15XNA2374CD0TGbyGb4zN6HZPI.jpg", alt: "Older man with white hair" },
  { file: "JQOZmrhTvtNLQHGFjoP7vC2mq4.jpg", alt: "Girl in a rust pinafore" },
  { file: "f3GfBKTwu0JImVcP1ZHA9FktfZs.jpg", alt: "Older woman with short gray hair and round glasses" },
  { file: "H11rppjmb7WIrKOrcIX5nL76tZk.jpg", alt: "Teenage boy in a denim jacket" },
  { file: "uFh1QYCS2N7xsz0h3aISYgJjHaY.jpg", alt: "Woman with curly hair, laughing" },
  { file: "DoNk33ra5p8A3IbqE0zTCQcum9k.jpg", alt: "Man with curly hair" },
  { file: "cV0PaN2AN1lorpuX6gyPiZoJ2yo.jpg", alt: "Teenage girl with braces" },
  { file: "Pg2KiRmfN17xXGFaoS7wFs.jpg", alt: "Woman laughing" },
  { file: "U2oqlMWj1CbGf3EXwRa0MbVwyLI.jpg", alt: "Boy in a brown sweater" },
];

export const welcomeFacts: { value: string; start: string; suffix?: string; detail: string }[] = [
  { value: "4.9", start: "0.0", suffix: " / 5", detail: "average rating across 1,240 reviews on Google." },
  { value: "15", start: " 0", suffix: " years", detail: "on Linden Avenue with the same faces at the desk." },
  { value: "0", start: "9", detail: "lectures about flossing in all of those years." },
];

export type Treatment = Destination & { detail: string; price: string; time: string; photo: Photo };
export const treatments: Treatment[] = [
  {
    label: "Check-ups & cleaning", href: "/treatments/check-ups-and-cleaning",
    detail: "A gentle clean, a careful look and a plan in plain English.", price: "$140", time: "45 min",
    photo: { file: "bJp4fuvmYII9fUbarHiH1YylEBg.jpg", alt: "Relaxed patient in glasses smiling in the dental chair" },
  },
  {
    label: "Whitening", href: "/treatments/whitening",
    detail: "In-chair or take-home, matched to a shade that suits you.", price: "$290", time: "75 min",
    photo: { file: "7Hz884LyKnkk2auZE0xpN9WG29o.jpg", alt: "Woman with curly hair laughing" },
  },
  {
    label: "Clear aligners", href: "/treatments/clear-aligners",
    detail: "Straighter teeth without the brackets, planned on a 3D scan.", price: "$3,400", time: "6–14 months",
    photo: { file: "s24JNhGMd74BeFNg419W0T4.jpg", alt: "Smiling woman holding a clear aligner" },
  },
  {
    label: "Fillings & repairs", href: "/treatments/fillings-and-repairs",
    detail: "Tooth-colored fillings and small fixes, usually done in one visit.", price: "$180", time: "40 min",
    photo: { file: "15pbDWe9zctBjVQTeveu8Khk.jpg", alt: "Woman holding a toothbrush and smiling" },
  },
  {
    label: "Crowns & veneers", href: "/treatments/crowns-and-veneers",
    detail: "Porcelain made to match, for teeth that need more than a filling.", price: "$1,150", time: "About 2 weeks",
    photo: { file: "xuOjB535TphlrAFWnh7YB89RM.jpg", alt: "Porcelain tooth sculpture on a peach background" },
  },
  {
    label: "Implants", href: "/treatments/implants",
    detail: "A fixed replacement for a missing tooth, placed by our own surgeon.", price: "$3,900", time: "3–5 months",
    photo: { file: "WK34Afl5JWxhSsKD8El8GL26U.jpg", alt: "Smiling woman looking up, warm background" },
  },
];

export const visitSteps: { title: string; time: string; detail: string; photo: Photo }[] = [
  {
    title: "Say hello", time: "10 min",
    detail: "Coffee, a quiet room and a chat about what brought you in.",
    photo: { file: "Nxk7O50Wfi6JHtFanZMEWb9z8.jpg", alt: "Soft armchair in the Crescent lounge" },
  },
  {
    title: "A careful look", time: "20 min",
    detail: "Photos and a low-dose scan. You see everything we see.",
    photo: { file: "sahNgbRFskzD5YNGFggR61l3FL4.jpg", alt: "Hygienist smiling while she gently checks a patient’s teeth" },
  },
  {
    title: "Your options", time: "20 min",
    detail: "Every option explained, with the price written next to it.",
    photo: { file: "aNYXuYAo6r1jYuZvEmcSwhJORo4.jpg", alt: "A dental nurse explaining the options to a young patient" },
  },
  {
    title: "You decide", time: "10 min",
    detail: "Take the plan home. Nothing starts until you say so.",
    photo: { file: "OwVkbGG7MLBgfrlizUwMTjMnJsI.jpg", alt: "Patient smiling after her first visit" },
  },
];

export const featuredResult = {
  title: "In-chair whitening",
  detail: "Eight shades lighter after one in-chair session, with the gel applied in three short rounds.",
  before: { file: "6ortJL6P7oxbQS6EgHGnb850.jpg", alt: "Close-up of a smile, before treatment" },
  after: { file: "sg4GoQLixq0heklm4hNNY6y4jE.jpg", alt: "Close-up of a smile, after treatment" },
  facts: [
    { label: "Treatment", value: "Whitening" },
    { label: "Time", value: "75 minutes" },
    { label: "Cost", value: "$390" },
  ],
};

export type TeamMember = Destination & { role: string; photo: Photo };
export const team: TeamMember[] = [
  { label: "Dr. Naomi Adeyemi", href: "/team/naomi-adeyemi", role: "Founder, general dentistry", photo: { file: "xiyOmNVQU3K1PcHTvswZCBFuug.jpg", alt: "Portrait of Dr. Naomi Adeyemi" } },
  { label: "Dr. Daniel Reyes", href: "/team/daniel-reyes", role: "Implants and oral surgery", photo: { file: "milycDtUMEjFjfdPLNdVp3dwRo.jpg", alt: "Portrait of Dr. Daniel Reyes" } },
  { label: "Dr. Anna Lindqvist", href: "/team/anna-lindqvist", role: "Orthodontics and aligners", photo: { file: "ULvTDhrEH26q0rtEGzEvnF7Rj3E.jpg", alt: "Portrait of Dr. Anna Lindqvist" } },
  { label: "Claire Brennan", href: "/team/claire-brennan", role: "Dental hygienist, gum care", photo: { file: "z1wNBPwnTqdPGfFk7YVh6TnDvZw.jpg", alt: "Portrait of Claire Brennan" } },
];

export type Review = { name: string; visit: string; quote: string; photo: Photo };
export const reviews: Review[] = [
  { name: "Rachel M.", visit: "Check-up, 2023", quote: "It had been a long time and I almost turned around in the parking lot. Ten minutes later I was laughing with the hygienist about my coffee habit.", photo: { file: "pqVOhlMWeeXGzpdIrUL6oyXA.jpg", alt: "Portrait of Rachel, a Crescent patient" } },
  { name: "Thomas B.", visit: "Crown, 2025", quote: "I asked a hundred questions and never once felt rushed. Dr. Adeyemi even held up the shade tabs so I could pick the color of my own crown.", photo: { file: "InARoTHFipXRORG9p1Mmzhu4E.jpg", alt: "Portrait of Thomas, a Crescent patient" } },
  { name: "Priya V.", visit: "Kids’ visit, 2026", quote: "My son hid under the chair at his last dentist. Here he asked for a second sticker and whether they were hiring.", photo: { file: "jGDs941Jo7DDCkQe5sfUJxDjIFw.jpg", alt: "Portrait of Priya, a Crescent patient" } },
  { name: "Owen T.", visit: "Emergency visit, 2026", quote: "Woke up with a swollen cheek, called at eight and was in the chair by ten. Kind, quick and no drama about how long I had put it off.", photo: { file: "7SE2wza3m6gXhijEV9828oDn1Pk.jpg", alt: "Portrait of Owen, a Crescent patient" } },
  { name: "Hannah L.", visit: "Cleaning, 2025", quote: "I put off my cleaning for three years. Claire is so gentle that I now book the next one on my way out.", photo: { file: "Wq9FHImEyV5196l9d1aD4S0VpU.jpg", alt: "Portrait of Hannah, a Crescent patient" } },
  { name: "Marta K.", visit: "Clear aligners, 2025", quote: "I wore aligners through a job change, a wedding and a marathon. The trays were the easy part. Thank you, Dr. Lindqvist.", photo: { file: "G1BmLc6u1LMWfLyF0DD1PJnBGdM.jpg", alt: "Portrait of Marta, a Crescent patient" } },
];

export const questions: { title: string; answer: string }[] = [
  { title: "I haven’t been to a dentist in years. Is that a problem?", answer: "Not for us. It is the most common thing new patients tell us. We start with a look and a conversation, nothing more, and you decide what happens after that." },
  { title: "Will it hurt?", answer: "We numb thoroughly and wait until it has worked. Most people feel pressure, not pain. If anything feels sharp, raise a hand and we stop right away." },
  { title: "I’m very nervous. What can you do?", answer: "Tell us when you book. We can schedule extra time, explain each step, play your own music and take breaks whenever you need them. For longer procedures we also offer mild sedation." },
  { title: "Can I be seen today?", answer: "Often, yes. Call before 2 pm on a weekday, or before 11 am on a Saturday, and we will fit you in the same day for anything painful or urgent." },
  { title: "Do you see children?", answer: "From the very first tooth. First visits are short and playful, and a parent stays in the room the whole time." },
];

export const studioPhoto: Photo = {
  file: "T7SaABUBzI9xm8XyoansiGzQBY.jpg",
  alt: "A quiet corner of the studio: a cream sofa and a lit table lamp against warm oak panelling",
};

export const footerLinks: { title: string; links: Destination[] }[] = [
  { title: "Explore", links: [navigation[0], navigation[1], navigation[3]] },
  { title: "Studio", links: [navigation[2], navigation[4], { label: "Contact", href: "/contact" }] },
  { title: "Visit", links: [
    { label: "214 Linden Avenue", href: address.href },
    { label: "Seattle, WA 98102", href: address.href },
    phone, email,
  ] },
];

export const hours: { day: string; time: string }[] = [
  { day: "Mon – Thu", time: "8 am – 6 pm" },
  { day: "Friday", time: "8 am – 4 pm" },
  { day: "Saturday", time: "9 am – 1 pm" },
  { day: "Sunday", time: "Closed" },
];
