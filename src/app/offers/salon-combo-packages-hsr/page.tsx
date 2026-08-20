import type { Metadata } from "next";
import { CalendarCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { comboPackages } from "@/data/packages";

export const metadata: Metadata = {
  title: "Salon Combo Packages",
  description:
    "Women's and men's salon combo packages at Velvet Chair, HSR Layout — bundled service pricing from the salon's printed combo offer menu.",
  alternates: { canonical: "/offers/salon-combo-packages-hsr" },
};

export default function ComboPackagesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Offers", path: "/offers" },
          { name: "Combo Packages", path: "/offers/salon-combo-packages-hsr" },
        ])}
      />

      <section className="bg-charcoal-900">
        <Container className="py-10 sm:py-14">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Offers", path: "/offers" },
              { name: "Combo Packages", path: "/offers/salon-combo-packages-hsr" },
            ]}
          />
          <div className="mt-6 max-w-2xl">
            <p className="eyebrow text-gold-400 mb-3">Packages & Offers</p>
            <h1 className="font-display text-3xl sm:text-4xl font-medium text-ivory-50 text-balance">
              Salon Combo Packages
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ivory-100/75 leading-relaxed">
              Considered service combinations for women and men, bundled to save a return visit.
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-14 sm:py-16">
        <SectionHeading eyebrow="Combos" title="For women" />
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {comboPackages
            .filter((c) => c.audience === "Women")
            .map((c) => (
              <div key={c.name} className="rounded-sm border hairline p-6 flex flex-col">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg text-charcoal-900">{c.name}</h3>
                  <span className="shrink-0 text-gold-600 font-medium">{c.price}</span>
                </div>
                <ul className="mt-3 text-sm text-charcoal-500 space-y-1 flex-1">
                  {c.includes.map((inc) => (
                    <li key={inc}>• {inc}</li>
                  ))}
                </ul>
              </div>
            ))}
        </div>

        <SectionHeading eyebrow="Combos" title="For men" className="mt-14" />
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {comboPackages
            .filter((c) => c.audience === "Men")
            .map((c) => (
              <div key={c.name} className="rounded-sm border hairline p-6 flex flex-col">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg text-charcoal-900">{c.name}</h3>
                  <span className="shrink-0 text-gold-600 font-medium">{c.price}</span>
                </div>
                <ul className="mt-3 text-sm text-charcoal-500 space-y-1 flex-1">
                  {c.includes.map((inc) => (
                    <li key={inc}>• {inc}</li>
                  ))}
                </ul>
              </div>
            ))}
        </div>

        <p className="mt-10 text-xs text-charcoal-400">
          Prices are taken from the salon&rsquo;s printed combo offer menu and exclude GST unless
          stated otherwise; confirm current validity with the salon before booking.
        </p>

        <div className="mt-8">
          <Button href="/book" size="lg">
            <CalendarCheck className="h-4 w-4" /> Book a combo package
          </Button>
        </div>
      </Container>
    </>
  );
}
