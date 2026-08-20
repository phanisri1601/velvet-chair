import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    // generateSitemaps() (src/app/sitemap.ts) splits the sitemap by page
    // type into these three files rather than one combined /sitemap.xml —
    // list each explicitly since Next does not auto-generate an index.
    sitemap: [`${site.url}/sitemap/0.xml`, `${site.url}/sitemap/1.xml`, `${site.url}/sitemap/2.xml`],
  };
}
