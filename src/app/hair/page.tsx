import type { Metadata } from "next";
import { Scissors } from "lucide-react";
import { CategoryHubTemplate } from "@/components/category/CategoryHubTemplate";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Hair Salon in HSR Layout",
  description:
    "Precision haircuts, dimensional colour, smoothening and hair spa rituals at Velvet Chair Salon in HSR Layout. Consultation-led hair care for every texture.",
  alternates: { canonical: "/hair" },
};

export default function HairHubPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Hair", path: "/hair" }])} />
      <CategoryHubTemplate
        category="hair"
        icon={Scissors}
        intro="From precision cuts and dimensional colour to smoothening treatments and restorative hair spa rituals — every hair service begins with a consultation, not a fixed menu."
      />
    </>
  );
}
