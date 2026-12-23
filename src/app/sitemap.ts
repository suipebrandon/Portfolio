import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export const dynamic = "force-static";

const paths = [
  "",
  "/projects",
  "/projects/heart-disease-prediction",
  "/resources",
  "/resources/ai-engineer-roadmap",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
