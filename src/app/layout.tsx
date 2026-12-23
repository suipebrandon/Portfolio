import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Intro } from "@/components/intro";
import { Nav } from "@/components/nav";
import { site, social } from "@/data/site";
import "./globals.css";

const orbitron = localFont({
  src: "../fonts/orbitron-latin-700-normal.woff2",
  weight: "700",
  variable: "--font-orbitron",
});
const montserrat = localFont({
  src: [
    { path: "../fonts/montserrat-latin-400-normal.woff2", weight: "400" },
    { path: "../fonts/montserrat-latin-600-normal.woff2", weight: "600" },
  ],
  variable: "--font-montserrat",
});
const rubik = localFont({
  src: "../fonts/rubik-latin-500-normal.woff2",
  weight: "500",
  variable: "--font-rubik",
});
const jetbrains = localFont({
  src: [
    { path: "../fonts/jetbrains-mono-latin-400-normal.woff2", weight: "400" },
    { path: "../fonts/jetbrains-mono-latin-500-normal.woff2", weight: "500" },
  ],
  variable: "--font-jetbrains",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Brandon Stack | Software and AI engineer in Buea",
    template: "%s | Brandon Stack",
  },
  description: site.description,
  openGraph: { type: "website", siteName: site.brand, locale: "en" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0e1118" };

// Runs before the first paint, so a saved light theme never flashes dark.
const restoreTheme = `try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch{}`;

// Plays the opening animation once per visit, and never for people who prefer less motion.
const prepareIntro = `try{if(sessionStorage.getItem("intro")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.intro="seen";else sessionStorage.setItem("intro","1")}catch{}`;

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.person,
  alternateName: site.brand,
  jobTitle: "Software Engineer",
  url: site.url,
  address: { "@type": "PostalAddress", addressLocality: "Buea", addressCountry: "CM" },
  worksFor: { "@type": "Organization", name: "Stack Forge" },
  sameAs: [social.GitHub.href, social.LinkedIn.href, social.TikTok.href],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const fonts = [orbitron, montserrat, rubik, jetbrains].map((font) => font.variable).join(" ");
  return (
    <html lang="en" className={fonts} data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `${restoreTheme};${prepareIntro}` }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
      </head>
      <body>
        <Intro />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Nav />
        {children}
      </body>
    </html>
  );
}
