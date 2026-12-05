# Timber

Timber is a single-page Next.js App Router application with TypeScript. The supplied `index.html` is the reference for the landing page.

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

| Change                                                      | File                                       |
| ----------------------------------------------------------- | ------------------------------------------ |
| Section order                                               | [app/page.tsx](app/page.tsx)               |
| Section markup and copy                                     | [components/sections](components/sections) |
| Service names, captions, and photos                         | [data/services.ts](data/services.ts)       |
| Project details, photos, and links                          | [data/projects.ts](data/projects.ts)       |
| Estimator choices, defaults, and calculation                | [data/estimator.ts](data/estimator.ts)     |
| FAQ questions and answers                                   | [data/faq.ts](data/faq.ts)                 |
| Header and footer destinations                              | [data/navigation.ts](data/navigation.ts)   |
| Buttons, rulers, project cards, carousel, and FAQ accordion | [components/ui](components/ui)             |

Style sections and UI with Tailwind utilities in the components. Shared utility strings for typography and layout live in [components/ui/styles.ts](components/ui/styles.ts). [global.css](app/styles/global.css) defines the Tailwind theme and shared variants. [font.css](app/styles/font.css) loads the local fonts.

[components/motion/reveals.ts](components/motion/reveals.ts) uses Motion’s animation API for the entrance effects. [components/motion/scroll-scenes.ts](components/motion/scroll-scenes.ts) uses Motion’s scroll tracking for the hero and statement, services gallery, and desktop project details. Lenis handles smooth scrolling, and Swiper handles the mobile project carousel.

The original photos, responsive project image variants, both hero video formats, and the variable fonts are served from [public/assets](public/assets). Font licenses are in [public/assets/fonts](public/assets/fonts). The compiled reference stylesheet and scripts were retrieved from the page origin. [Original Timber page](https://timber.temlis.workers.dev/)

For a new project photo, add both `<name>.webp` and `<name>-768.webp` under `public/assets/images`, then set the project’s `image` field to `<name>`.

## Reference behavior and fallbacks

- The header CTA collapses to “Get a free” on smaller screens. The React version normalizes indentation inside the original button’s whitespace-preserving letter spans. This keeps the words together and leaves the CTA beside the brand on mobile.
- The estimator uses the reference formula in the browser. Estimate CTAs that pointed to Temlis still open that site. The project buttons retain their original `#work` destinations, and the footer’s Blogs link retains its external destination.
- Reduced-motion mode uses the hero poster and static section layouts. The estimator, project navigation, and FAQ remain interactive.
- With JavaScript disabled, the estimator displays the default range and a note explaining how to update it. Project details are shown with their photos and the mobile gallery can be scrolled horizontally. The FAQ uses native disclosure controls.

The landing page is the only application route.
