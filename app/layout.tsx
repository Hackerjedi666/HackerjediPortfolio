import type { Metadata, Viewport } from "next";
import { Cascadia_Code } from "next/font/google";
import "./globals.css";
import { CursorCard } from "@/components/ui/cursor-card";
import { META } from "@/lib/content/site";

/**
 * One family for the whole site.
 *
 * The reference sets everything in Cascadia Code, headings and body and
 * labels alike, and that single choice is most of its character. It is a
 * variable font, so the full 200 to 700 range is one file rather than
 * three families of four weights each, which is also a third of the font
 * weight this layout used to request.
 */
const cascadia = Cascadia_Code({
  variable: "--font-cascadia",
  subsets: ["latin"],
  display: "swap",
  /* next/font has no metric overrides for Cascadia Code, so it cannot
     build a size-adjusted fallback, and it warns about that on every
     build. This option records the decision but does NOT silence the
     warning under Turbopack; it is expected, not a regression. The stack
     falls back to ui-monospace, which is also monospaced, so the swap
     changes glyph shapes but barely moves line lengths. */
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  /* Required for the generated OG card to resolve to an absolute URL.
     Without it Next warns at build and crawlers get a relative src, which
     most of them simply drop: the card would silently not appear. */
  metadataBase: new URL("https://rubberduckypro.com"),
  title: `${META.name} · Offensive Security`,
  description:
    "Red teamer turned founder. Assumed-breach operations against banks, insurers and state platforms, and Forensia: threat intelligence that doesn't drown you.",
  openGraph: {
    title: `${META.name} · Offensive Security`,
    description:
      "Founder of OverWatch Labs, building Web3 Forensia. Security research, code and conversations from my practice.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#090a0b",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={cascadia.variable}>
      <body>
        <a
          href="#top"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[400] focus:bg-acid focus:px-4 focus:py-3 focus:text-label focus:font-bold focus:text-acid-ink"
        >
          Skip to content
        </a>

        <CursorCard />

        {children}
      </body>
    </html>
  );
}
