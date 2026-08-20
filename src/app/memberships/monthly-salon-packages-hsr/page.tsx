import type { Metadata } from "next";
import { CalendarCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { membershipTerms, membershipTiers } from "@/data/packages";

export const metadata: Metadata = {
  title: "Monthly Salon Memberships",
  description:
    "Prepaid monthly package plans at Velvet Chair Salon, HSR Layout, for clients who visit regularly across hair, skin and nail care.",
  alternates: { canonical: "/memberships/monthly-salon-packages-hsr" },
};

export default function MembershipsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Offers", path: "/offers" },
          { name: "Monthly Memberships", path: "/memberships/monthly-salon-packages-hsr" },
        ])}
      />

      <section className="bg-charcoal-900">
        <Container className="py-10 sm:py-14">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Offers", path: "/offers" },
              { name: "Monthly Memberships", path: "/memberships/monthly-salon-packages-hsr" },
            ]}
          />
          <div className="mt-6 max-w-2xl">
            <p className="eyebrow text-gold-400 mb-3">Packages & Offers</p>
            <h1 className="font-display text-3xl sm:text-4xl font-medium text-ivory-50 text-balance">
              Monthly Special Package
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ivory-100/75 leading-relaxed">
              A prepaid package plan: pay upfront and draw down services against your balance over the
              matching validity period — the more you prepay, the longer it stays valid.
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-14 sm:py-16">
        <SectionHeading eyebrow="Prepaid tiers" title="Pay once, use across the validity period" />
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[420px] text-sm border-collapse">
            <thead>
              <tr>
                <th className="text-left py-3 pr-4 font-medium text-charcoal-500 border-b hairline">Pay</th>
                <th className="text-left py-3 pr-4 font-medium text-charcoal-500 border-b hairline">Valid for</th>
              </tr>
            </thead>
            <tbody>
              {membershipTiers.map((tier) => (
                <tr key={tier.pay} className="border-b hairline">
                  <td className="py-4 pr-4 font-display text-lg text-charcoal-900">{tier.pay}</td>
                  <td className="py-4 pr-4 text-charcoal-600">{tier.validity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-6 text-xs text-charcoal-400 max-w-xl">{membershipTerms}</p>
        <p className="mt-2 text-xs text-charcoal-400 max-w-xl">
          Figures are taken from the salon&rsquo;s printed monthly package flyer.
        </p>

        <div className="mt-10">
          <Button href="/book" size="lg">
            <CalendarCheck className="h-4 w-4" /> Speak to us about a package
          </Button>
        </div>
      </Container>
    </>
  );
}
