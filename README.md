# Enamel

A single landing page at `/`, built with the Next.js App Router, TypeScript, Tailwind CSS v4, and Motion. The supplied `index.html` is the visual and content reference.

## Run locally

Use Node.js 20.9 or later.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000/). Use `npm run typecheck` and `npm run build` for verification, then `npm run start` to serve the production build.

## Edit the landing page

| What to edit                                                              | Where                                                                             |
| ------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Section order                                                             | `app/page.tsx`                                                                    |
| Section markup and layout                                                 | `app/sections/`                                                                   |
| Shared buttons, images, accordions, comparison cards, and carousel        | `app/components/`                                                                 |
| Repeated copy, treatments, FAQ answers, biographies, and photo references | `app/content/landing.ts`                                                          |
| Main navigation, contact destination, and legal links                     | `app/content/navigation.ts`                                                       |
| Color, font, and breakpoint tokens                                        | `app/global.css`                                                                  |
| Local font declarations                                                   | `app/font.css`                                                                    |
| Shared Motion timing and easing                                           | `app/components/animation.tsx`                                                    |
| Section-specific Motion behavior                                          | The About and Header sections, Accordion, ComparisonCard, and TestimonialCarousel |
| Original images, icons, and font files                                    | `public/enamel/`                                                                  |

The reference breakpoints are 810px, 1280px, and 1600px. Static styling lives in Tailwind utilities, with recurring layout and typography classes in `app/components/styles.ts`.

## Differences from the reference

- The mobile FAQ introduction and accordion stack at full width. In the saved reference the narrow heading and wide accordion overlap and clip.
- Booking and off-page destinations point to the original published Enamel site. The hero booking button uses the same contact destination as the header button. This project serves the landing page only. The reference social icons have no URLs, so they are decorative here.
- Motion reproduces the entrance, scroll, and interaction effects with simplified text reveals and photo transitions. Reduced motion shows the final count values, a still About image, and instant interactive transitions. The Framer badge and editor, SEO metadata, and analytics are omitted.

The supplied HTML can report a Framer hydration error in Edge. The visual comparison used the settled reference render and the original CSS to check dimensions that varied during hydration.
