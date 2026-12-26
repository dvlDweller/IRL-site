import type { Metadata, Viewport } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import "./globals.css";

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#0e100f",
};

export const metadata: Metadata = {
  title: "Karl Abraham M. Saboco — Backend Developer | KARL.DEV",
  description:
    "Portfolio of Karl Abraham M. Saboco, Backend Developer. Laravel and Express REST APIs, authentication, data modeling, and documented API contracts — including Craigslist Upgrade and Bomb Pass API.",
  authors: [{ name: "Karl Abraham M. Saboco" }],
  keywords: [
    "Karl Abraham M. Saboco",
    "Backend Developer",
    "KARL.DEV",
    "Laravel",
    "Express",
    "REST API",
    "OpenAPI",
  ],
  openGraph: {
    type: "website",
    siteName: "KARL.DEV",
    title: "Karl Abraham M. Saboco — Backend Developer",
    description:
      "Backend portfolio: Laravel and Express REST APIs, documented contracts, and tested data layers.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body id="top" className="min-h-screen bg-canvas font-sans text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
