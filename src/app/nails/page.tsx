import type { Metadata } from "next";
import { Gem } from "lucide-react";
import { CategoryHubTemplate } from "@/components/category/CategoryHubTemplate";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Nail Salon in HSR Layout",
  description:
    "Manicures, pedicures, gel and acrylic extensions, and considered nail art at Velvet Chair Salon in HSR Layout, Bengaluru.",
  alternates: { canonical: "/nails" },
};

export default function NailsHubPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Nails", path: "/nails" }])} />
      <CategoryHubTemplate
        category="nails"
        icon={Gem}
        intro="From everyday manicures and pedicures to gel and acrylic extensions and considered nail artistry, finished at an unhurried pace."
      />
    </>
  );
}
