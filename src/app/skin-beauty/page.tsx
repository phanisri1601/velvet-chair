import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import { CategoryHubTemplate } from "@/components/category/CategoryHubTemplate";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Facial & Skincare Salon in HSR Layout",
  description:
    "Skin-specific facials, threading, waxing and de-tan treatments at Velvet Chair Salon in HSR Layout. Considered skincare, tailored to your skin type.",
  alternates: { canonical: "/skin-beauty" },
};

export default function SkinBeautyHubPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Skin & Beauty", path: "/skin-beauty" }])} />
      <CategoryHubTemplate
        category="skin-beauty"
        icon={Sparkles}
        intro="Facials chosen for your skin, not a fixed routine — alongside threading, waxing and de-tan treatments for a visibly brighter, more even complexion."
      />
    </>
  );
}
