import type { NextConfig } from "next";

// Standalone pages live as plain HTML in public/ (see README). Next.js does
// not serve folder index files on its own, so these rewrites map the clean
// URLs onto them. trailingSlash keeps relative paths inside those pages
// (e.g. data/households.json) resolving inside their own folder.
const staticPages = ["toilet-mapping", "ethnographic-research"];

const nextConfig: NextConfig = {
  trailingSlash: true,
  async rewrites() {
    return staticPages.map((page) => ({
      source: `/${page}/`,
      destination: `/${page}/index.html`,
    }));
  },
};

export default nextConfig;
