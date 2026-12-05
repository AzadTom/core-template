import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Ecommerce Development Company — Alva Commerce",
  icons: { icon: "/reference/media/apple-icon-152x152.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-US" suppressHydrationWarning>
      <body className="home-2 selection:bg-[#4462EE] selection:text-white" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
