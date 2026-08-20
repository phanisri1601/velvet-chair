import { ServiceCategory, ServiceRecord } from "./types";
import { hairServices } from "./hair";
import { skinBeautyServices } from "./skin-beauty";
import { nailsServices } from "./nails";
import { menServices } from "./men";

export * from "./types";

export const allServices: ServiceRecord[] = [
  ...hairServices,
  ...skinBeautyServices,
  ...nailsServices,
  ...menServices,
];

export function getServiceBySlug(slug: string): ServiceRecord | undefined {
  return allServices.find((s) => s.slug === slug);
}

export function getServicesByCategory(category: ServiceCategory): ServiceRecord[] {
  return allServices.filter((s) => s.category === category);
}

export function getRelatedServices(record: ServiceRecord): ServiceRecord[] {
  return record.relatedSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is ServiceRecord => Boolean(s));
}
