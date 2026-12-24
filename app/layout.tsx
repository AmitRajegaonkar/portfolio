import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Cursor } from "@/components/cursor";

const inter = localFont({
  src: "../public/inter-latin.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

// Custom display font (public/main_font.otf) used for all headings.
const heading = localFont({
  src: "../public/main_font.otf",
  variable: "--font-heading",
  display: "swap",
});

const spaceMono = localFont({
  src: [
    { path: "../public/space-mono-regular.woff2", weight: "400" },
    { path: "../public/space-mono-bold.woff2", weight: "700" },
  ],
  variable: "--font-space-mono",
  display: "swap",
});

// Resolve the canonical site URL: an explicit env var override, otherwise the
// real custom domain in production and localhost in dev. Used to make OG/social
// URLs absolute. (We avoid VERCEL_URL here so canonical links use the custom
// domain, not the *.vercel.app preview/production URL.)
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.NODE_ENV === "production"
    ? "https://amitbuilds.works"
    : "http://localhost:3000");

const title = "Amit Rajegaonkar — AI Software Engineer";
const description =
  "Mumbai-based AI software engineer and founder of Amarklab. Explore my work in Python backend development, applied AI, system design, and software engineering.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: {
    canonical: siteUrl,
  },
  keywords: [
    "Amit Rajegaonkar",
    "AI software engineer",
    "backend engineering",
    "backend development",
    "system design",
    "Python",
    "FastAPI",
    "local AI",
    "applied AI",
    "LLM",
    "computer vision",
    "product engineering",
  ],
  authors: [{ name: "Amit Rajegaonkar" }],
  openGraph: {
    title,
    description,
    type: "website",
    url: siteUrl,
    images: ["/imgs/amit.png"],
  },
  twitter: {
    card: "summary",
    images: ["/imgs/amit.png"],
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${heading.variable} ${spaceMono.variable}`}
      >
        <noscript><style>{`main [style*="opacity"] {opacity:1!important;transform:none!important}`}</style></noscript>
        <Cursor />
        {children}
      </body>
    </html>
  );
}
