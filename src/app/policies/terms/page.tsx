import type { Metadata } from "next";
import { PolicyTemplate } from "@/components/policy/PolicyTemplate";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of use for the Velvet Chair Salon website and appointment requests.",
  alternates: { canonical: "/policies/terms" },
};

export default function TermsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Terms of Service", path: "/policies/terms" }])} />
      <PolicyTemplate title="Terms of Service" updated="August 2026" path="/policies/terms">
        <p>
          This is a placeholder terms page, to be reviewed and finalised with the salon&rsquo;s legal
          counsel before launch.
        </p>
        <h2 className="font-display text-lg text-charcoal-900 mt-8">Use of this website</h2>
        <p>
          This website provides information about Velvet Chair Salon&rsquo;s services, pricing approach
          and location, and allows you to request appointments. Submitting a request does not guarantee
          availability until confirmed by our team.
        </p>
        <h2 className="font-display text-lg text-charcoal-900 mt-8">Service information</h2>
        <p>
          Descriptions, durations and &ldquo;starting from&rdquo; pricing on this site are general
          guidance. Final treatment recommendations and pricing are confirmed in person, based on your
          specific hair, skin or nail condition.
        </p>
        <h2 className="font-display text-lg text-charcoal-900 mt-8">No medical claims</h2>
        <p>
          Services described as supporting hair, skin or scalp health are cosmetic salon treatments, not
          medical or dermatological treatments, unless explicitly stated otherwise.
        </p>
      </PolicyTemplate>
    </>
  );
}
