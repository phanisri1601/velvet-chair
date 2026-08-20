import type { Metadata } from "next";
import { Brush } from "lucide-react";
import { CategoryHubTemplate } from "@/components/category/CategoryHubTemplate";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Men's Salon & Grooming in HSR Layout",
  description:
    "Haircuts, beard styling, traditional shaving, scalp treatments and grooming packages for men at Velvet Chair Salon in HSR Layout.",
  alternates: { canonical: "/men" },
};

export default function MenHubPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Men", path: "/men" }])} />
      <CategoryHubTemplate
        category="men"
        icon={Brush}
        intro="Grooming for professionals who expect more than a conventional barbershop — haircuts, beard styling, traditional shaving and scalp care in one considered visit."
      />
    </>
  );
}
