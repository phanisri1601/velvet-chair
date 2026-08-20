import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { allServices } from "@/data/services";
import { articles } from "@/data/journal";
import { bridalTierDetails } from "@/data/bridal";

/**
 * Sitemaps separated by page type (per the strategy doc §14): 0 = core
 * static pages, 1 = individual service pages, 2 = journal + bridal +
 * packages pages. Next.js serves each as /sitemap/<id>.xml behind a
 * generated index at /sitemap.xml.
 */
export async function generateSitemaps() {
  return [{ id: 0 }, { id: 1 }, { id: 2 }];
}

const staticRoutes = [
  "",
  "/hair",
  "/skin-beauty",
  "/nails",
  "/men",
  "/about",
  "/about/velvet-chair-facts",
  "/journal",
  "/contact",
  "/book",
  "/offers",
  "/offers/salon-combo-packages-hsr",
  "/memberships/monthly-salon-packages-hsr",
  "/packages/mens-grooming-packages-hsr",
  "/bridal-salon-packages-bangalore",
  "/bridal/groom-grooming-packages",
  "/salon-hsr-layout-bangalore",
  "/policies/booking-cancellation",
  "/policies/privacy",
  "/policies/terms",
];

export default async function sitemap({ id }: { id: number }): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  if (id === 0) {
    return staticRoutes.map((path) => ({
      url: `${site.url}${path}`,
      lastModified: now,
      changeFrequency: path === "" ? "weekly" : "monthly",
      priority: path === "" ? 1 : 0.7,
    }));
  }

  if (id === 1) {
    return allServices.map((s) => ({
      url: `${site.url}/services/${s.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }));
  }

  return [
    ...articles.map((a) => ({
      url: `${site.url}/journal/${a.slug}`,
      lastModified: new Date(a.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...bridalTierDetails.map((t) => ({
      url: `${site.url}/bridal/${t.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
