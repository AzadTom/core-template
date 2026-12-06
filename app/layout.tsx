import type { ReactNode } from "react";
import "./global.css";
import "./font.css";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="motion-safe:scroll-smooth">
      <body className="bg-navy font-display text-[14px]/[1.5] text-cream tablet:text-[14.5px]/[1.5] laptop:text-[15px]/[1.5] wide:text-base/6">
        {children}
      </body>
    </html>
  );
}
