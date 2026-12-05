import type { ReactNode } from "react";
import "./styles/global.css";

// Prepare reveal styles before paint and restore the static page if hydration stalls.
const motionBootstrap = `
  if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    const root = document.documentElement;
    root.setAttribute('data-motion', 'pending');
    setTimeout(() => {
      if (root.getAttribute('data-motion') === 'pending') root.removeAttribute('data-motion');
    }, 2500);
  }
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="scroll-smooth motion-reduce:scroll-auto
        [--container-padding:1rem] phone:[--container-padding:1.5rem] tablet:[--container-padding:2rem] desktop:[--container-padding:3.25rem]
        [--section-py:3.5rem] phone:[--section-py:4rem] tablet:[--section-py:5rem] desktop:[--section-py:7.5rem]
        [&.lenis.lenis-stopped:not(.lenis-autoToggle)]:overflow-clip
        [&.lenis-autoToggle]:transition-[overflow] [&.lenis-autoToggle]:duration-1 [&.lenis-autoToggle]:transition-discrete"
    >
      <head>
        <title>
          Timber — Custom cabinetry, built-ins and closets in Brooklyn
        </title>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <script dangerouslySetInnerHTML={{ __html: motionBootstrap }} />
      </head>
      <body className="overflow-x-clip bg-bg-page font-body text-base/normal text-text-muted antialiased [&_p]:wrap-break-word [&_:is(h1,h2,h3)]:wrap-break-word">
        {children}
      </body>
    </html>
  );
}
