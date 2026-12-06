import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./font.css";
import "./global.css";

export const metadata: Metadata = {
  icons: {
    icon: [
      { url: "/images/crescent-light.svg", type: "image/svg+xml", media: "(prefers-color-scheme: light)" },
      { url: "/images/crescent-dark.svg", type: "image/svg+xml", media: "(prefers-color-scheme: dark)" },
    ],
    apple: "/images/crescent-apple.png",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-paper font-sans text-ink">{children}</body>
    </html>
  );
}
