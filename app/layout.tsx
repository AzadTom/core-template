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
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>
          Timber — Custom cabinetry, built-ins and closets in Brooklyn
        </title>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <script dangerouslySetInnerHTML={{ __html: motionBootstrap }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
