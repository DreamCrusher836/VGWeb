import type { Config } from "tailwindcss";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  HEARTWOOD & GRAIN CO. — DESIGN TOKEN SYSTEM (Tailwind v3.4, config-based)
 * ─────────────────────────────────────────────────────────────────────────────
 *  Brand mnemonic:  pine = brand green · oak = craft tan · cream = paper · ink = text
 *
 *  Colors are sourced from CSS custom properties defined in app/globals.css as
 *  space-separated RGB *channels* (e.g. --color-pine-700: 61 74 66). Wrapping
 *  them in `rgb(var(--x) / <alpha-value>)` gives us BOTH:
 *    1. Runtime-themeable CSS variables, and
 *    2. Working Tailwind opacity modifiers  →  bg-pine-700/40, border-sage-300/40
 *
 *  In raw CSS you can use a token directly with:  color: rgb(var(--color-pine-700));
 * ─────────────────────────────────────────────────────────────────────────────
 */

/** Helper: build an alpha-aware color from an RGB-channel CSS variable. */
const withAlpha = (variable: string) => `rgb(var(${variable}) / <alpha-value>)`;

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    // Breakpoints — Tailwind defaults. NOTE: `lg` (1024px) is the desktop
    // layout switch for this project (mobile/tablet below, desktop at/above).
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px", // ← desktop layout switch
      xl: "1280px",
    },
    extend: {
      colors: {
        pine: {
          900: withAlpha("--color-pine-900"), // darkest — footer bottom bar, hero scrim
          700: withAlpha("--color-pine-700"), // PRIMARY brand — nav, footer, buttons, headings on light
          500: withAlpha("--color-pine-500"), // hover states, secondary text on light
        },
        sage: {
          300: withAlpha("--color-sage-300"), // subtle borders, dividers (NOT body text — 2.26:1 on cream)
        },
        oak: {
          500: withAlpha("--color-oak-500"), // ACCENT — tan feature bg, arrows, highlights
          300: withAlpha("--color-oak-300"), // accent hover / soft tint backgrounds
        },
        cream: {
          50: withAlpha("--color-cream-50"), // page background (NOT pure white)
          100: withAlpha("--color-cream-100"), // alternate surface / cards
        },
        white: withAlpha("--color-white"), // text on dark, card surfaces on tan
        ink: {
          900: withAlpha("--color-ink-900"), // primary body text
        },
        // Semantic status tokens
        success: withAlpha("--color-success"), // form success
        warning: withAlpha("--color-warning"), // warnings
        error: withAlpha("--color-error"), // form errors
      },

      fontFamily: {
        // Loaded via next/font in app/layout.tsx (variables set on <body>).
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"], // Saira Stencil One
        body: ["var(--font-body)", "ui-sans-serif", "system-ui", "sans-serif"], // Work Sans
        hand: ["var(--font-hand)", "ui-serif", "cursive"], // Caveat
      },

      // Type scale — desktop → mobile via clamp(); [size, { lineHeight, ... }]
      fontSize: {
        "display-xl": ["clamp(2.5rem, 5vw, 4rem)", { lineHeight: "1.05" }], // hero
        "display-lg": ["clamp(2rem, 3.5vw, 2.75rem)", { lineHeight: "1.1" }], // section H2
        "display-md": ["clamp(1.5rem, 2.5vw, 2rem)", { lineHeight: "1.15" }], // H3
        "body-lg": ["1.125rem", { lineHeight: "1.7" }],
        "body-md": ["1rem", { lineHeight: "1.7" }], // default paragraph (intentionally larger)
        "body-sm": ["0.875rem", { lineHeight: "1.6" }],
        // Apply the `uppercase` utility alongside `text-eyebrow` for the eyebrow label.
        eyebrow: ["0.8125rem", { lineHeight: "1.4", letterSpacing: "0.14em" }],
        // Oversized handwritten step number (Part 2 AnnotationNumber primitive).
        annotation: ["var(--text-annotation)", { lineHeight: "1" }],
        // Sub-wordmark lockup ("DESIGN CO."): 11px, wide 0.3em tracking (Part 3).
        wordmark: ["0.6875rem", { lineHeight: "1.4", letterSpacing: "0.3em" }],
      },

      letterSpacing: {
        display: "0.03em", // Saira Stencil headings
        eyebrow: "0.14em",
      },

      // 8px grid extras (Tailwind's default 4px scale already covers the grid).
      spacing: {
        section: "var(--section-y)", // clamp(4rem, 8vw, 7.5rem) — vertical section padding
        chevron: "var(--chevron-depth)", // clamp(2.5rem, 6vw, 5rem) — saw-cut divider depth
      },

      maxWidth: {
        container: "1200px", // site content max-width
      },

      // Squared edges are a brand rule → default radius is 0.
      borderRadius: {
        none: "0",
        DEFAULT: "0",
        sm: "2px", // form fields only
        full: "9999px", // pills
      },

      // Only two elevation values exist in this system.
      boxShadow: {
        lift: "0 4px 20px rgb(38 43 39 / 0.10)",
        deep: "0 12px 40px rgb(38 43 39 / 0.18)",
      },

      borderWidth: {
        DEFAULT: "1px", // default rule
        2: "2px", // emphasized rule
      },

      // Default border color = sage-300 @ 40% opacity.
      borderColor: {
        DEFAULT: "rgb(var(--color-sage-300) / 0.4)",
      },

      transitionDuration: {
        fast: "150ms",
        base: "250ms",
        slow: "500ms",
        draw: "1200ms", // SVG line-draw animations (later parts)
      },

      transitionTimingFunction: {
        craft: "cubic-bezier(0.33, 1, 0.68, 1)",
      },

      zIndex: {
        base: "0",
        raised: "10",
        "sticky-nav": "40",
        overlay: "50",
        modal: "60",
      },
    },
  },
  plugins: [],
};

export default config;
