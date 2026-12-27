import type { MetadataRoute } from "next";

// Everyone may crawl, search and AI crawlers included.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/profile", "/reset-password"],
    },
    sitemap: "https://www.pidro.online/sitemap.xml",
  };
}
