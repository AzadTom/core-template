# Crescent Dental Studio

A Next.js App Router landing page at `/`. The supplied `index.html` is the visual and content reference.

## Run locally

Use Node.js 20.9 or later.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000/).

```sh
npm run typecheck
npm run build
npm start
```

## Edit the page

| What | Where |
| --- | --- |
| Section order | [app/page.tsx](app/page.tsx) |
| Section layouts and interactions | [app/components/sections](app/components/sections) |
| Buttons, labels, typography and layout utilities | [app/components/ui.tsx](app/components/ui.tsx) |
| Treatments, team, visit steps, reviews, FAQs, and destinations | [app/content/landing.ts](app/content/landing.ts) |
| Tailwind theme tokens and breakpoints | [app/global.css](app/global.css) |
| Local General Sans font faces | [app/font.css](app/font.css) |
| Shared Motion reveals and disclosures | [app/components/motion.tsx](app/components/motion.tsx) |
| Portrait drift, review ticker, slider hint, and rolling figures | [hero.tsx](app/components/sections/hero.tsx), [reviews.tsx](app/components/sections/reviews.tsx), [comparison.tsx](app/components/comparison.tsx), and [rolling-number.tsx](app/components/rolling-number.tsx) |

Original photos and fonts are served from `public/images` and `public/fonts`. The reference uses phone, tablet, and desktop layouts with breakpoints at 810px and 1200px.

To compare the export in a browser, serve the repository over HTTP (for example, with `python -m http.server 4100`) and open `http://localhost:4100/index.html`. The export loads its original Framer assets over the network.

## Intentional differences

- The original secondary pages, including booking, open on the published Crescent site. The phone and email links also work directly from the landing page.
- React and Motion implement the Framer interactions. The exact intermediate frames of the portrait drift, reviews, and scroll reveals can differ. Reduced-motion mode shows content immediately, keeps the portrait arc still, leaves reviews manually scrollable, and skips the comparison hint.
- The landing page ships without Framer analytics, tracking, or SEO metadata.
