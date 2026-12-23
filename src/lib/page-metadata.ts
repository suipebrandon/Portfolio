import type { Metadata } from "next";
import { site } from "@/data/site";

/** Title, description and link preview for one page. */
export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.brand,
      locale: "en",
      url: path,
      title,
      description,
      images: [{ url: "/preview.png", width: 1200, height: 630, alt: "Brandon Stack" }],
    },
  };
}
