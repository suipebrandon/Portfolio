import type { NextConfig } from "next";

const config: NextConfig = {
  // Every page is plain HTML, so the site can live on any host.
  output: "export",
  images: { unoptimized: true },
};

export default config;
