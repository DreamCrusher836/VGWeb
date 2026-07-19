import type { Metadata } from "next";
import { Saira_Stencil_One, Work_Sans, Caveat } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

/**
 * Fonts (self-hosted via next/font — no external <link> tags).
 * Each exposes a CSS variable consumed by tailwind.config.ts fontFamily tokens.
 */

// Display — stencil-style headings (single weight). Always rendered UPPERCASE.
const display = Saira_Stencil_One({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});

// Body — paragraphs, nav, buttons.
const body = Work_Sans({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

// Annotation — hand-written step numbers & small notes.
const hand = Caveat({
  weight: "600",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-hand",
});

export const metadata: Metadata = {
  // Fictional production origin — used to resolve OpenGraph/Twitter image URLs.
  metadataBase: new URL("https://heartwoodandgrain.co"),
  title: {
    default: "Heartwood & Grain Co. | Custom Furniture & Millwork",
    // Per-page titles render as "<page> — Heartwood & Grain Co."
    template: "%s — Heartwood & Grain Co.",
  },
  description:
    "Heartwood & Grain Co. — custom furniture and architectural millwork, handcrafted in the Midwest for residential and commercial clients.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${hand.variable} h-full`}
    >
      <head>
        {/*
          Progressive enhancement: flag JS as active BEFORE first paint so the
          scroll-entrance hidden states (`.js .reveal-*`) only apply when we can
          actually animate. With JS off, `.js` is never added and all content is
          visible by default (no flash, no hidden content).
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body className="flex min-h-full flex-col">
        {/* Keyboard skip link — first focusable element. */}
        <a
          href="#main-content"
          className="sr-only z-modal rounded-none bg-pine-900 px-4 py-2 font-body text-sm font-medium text-white focus-visible:not-sr-only focus-visible:fixed focus-visible:left-4 focus-visible:top-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oak-500"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
