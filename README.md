# Alva Commerce landing page

This Next.js App Router project reconstructs the supplied [index.html](index.html). The landing page is the only application route.

## Run locally

Use Node.js 20.9 or newer.

```powershell
npm.cmd ci
npm.cmd run dev
```

Open http://127.0.0.1:3000. Use `npm.cmd run build` for a production build and `npm.cmd run typecheck` for TypeScript validation.

## Where to make changes

| Change | Location |
| --- | --- |
| Section order | [app/page.tsx](app/page.tsx) |
| Section copy and markup | [components/sections/](components/sections/) |
| Projects, services, articles, and carousels’ media | [content/](content/) |
| Header, navigation, and footer links | [components/header.tsx](components/header.tsx), [components/footer.tsx](components/footer.tsx) |
| Shared buttons, cards, and carousels | [components/ui/](components/ui/) |
| Menus, smooth scrolling, and section animation | [components/landing-behavior.tsx](components/landing-behavior.tsx), [components/motion/](components/motion/) |

## Design system

The reference theme remains in [public/reference/theme/build.css](public/reference/theme/build.css), including the original Graphik typography, responsive utilities, and button and surface styles. Use the existing theme class combinations when editing a section. Put shared style additions in [styles/tokens.css](styles/tokens.css) and [styles/landing-overrides.css](styles/landing-overrides.css).

- **Buttons** use [AnimatedButton](components/ui/animated-button.tsx) with the original `btn-line`, `btn-default-black`, or `btn-small-black` styles. The filled styles use the `wrapped` option.
- **Cards** use [ProjectCard](components/ui/project-card.tsx), [ServiceCard](components/ui/service-card.tsx), or [ArticleCard](components/ui/article-card.tsx). Edit their content in the matching module under `content/`.
- **Carousels** use [Carousel](components/ui/carousel.tsx) with Swiper Free Mode and the original track and slide classes.

Videos, fonts, images, and Lottie files are served locally from `public/reference/`. The compiled stylesheet identifies Tailwind CSS 3.4.17. Its custom configuration was outside the snapshot, so the project serves the original compiled CSS to preserve its custom utilities and breakpoints. Runtime motion uses GSAP, SplitType, Lenis, Lottie, and Matter.js.

The contact control opens a local project or audit dialog and prepares an email draft. Case studies and other destination pages open their original URLs.
