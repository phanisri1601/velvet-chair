import type { Metadata } from "next";
import { CalendarCheck, MessageCircle, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Artwork } from "@/components/ui/Artwork";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { mensGroomingPackage } from "@/data/mens-grooming-package";
import { whatsappLink } from "@/data/site";
import { Brush } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Men's Grooming Packages",
  description:
    "Bundled men's grooming packages at Velvet Chair Salon, HSR Layout — haircut, beard, facial, scalp and nail care together.",
  alternates: { canonical: "/packages/mens-grooming-packages-hsr" },
};

export default function MensGroomingPackagesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Men", path: "/men" },
          { name: "Men's Grooming Packages", path: "/packages/mens-grooming-packages-hsr" },
        ])}
      />

      <section className="bg-charcoal-900">
        <Container className="py-10 sm:py-14">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Men", path: "/men" },
              { name: "Grooming Packages", path: "/packages/mens-grooming-packages-hsr" },
            ]}
          />
          <div className="mt-6 max-w-2xl">
            <p className="eyebrow text-gold-400 mb-3">Packages & Offers</p>
            <h1 className="font-display text-3xl sm:text-4xl font-medium text-ivory-50 text-balance">
              {mensGroomingPackage.name}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ivory-100/75 leading-relaxed">
              {mensGroomingPackage.summary}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={whatsappLink("Hi Velvet Chair, I'd like to ask about a men's grooming package.")} variant="whatsapp" size="lg">
                <MessageCircle className="h-4 w-4" /> Ask about this package
              </Button>
              <Button href="/book" variant="ghost" size="lg">
                Book a consultation
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 items-center">
          <Artwork icon={Brush} tone="aubergine" ratio="aspect-[4/5]" label="Men's Grooming" />
          <div>
            <SectionHeading eyebrow="What's included" title="A complete monthly grooming plan" />
            <ul className="mt-6 space-y-3">
              {mensGroomingPackage.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm text-charcoal-700">
                  <Check className="h-4 w-4 mt-0.5 shrink-0 text-gold-600" strokeWidth={2} />
                  {h}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-charcoal-500">
              Exact inclusions and pricing are confirmed at consultation. For individual services, see{" "}
              <Link href="/men" className="text-charcoal-900 underline underline-offset-4">
                Men&rsquo;s Grooming
              </Link>
              , or for wedding-specific grooming, see{" "}
              <Link href="/bridal/groom-grooming-packages" className="text-charcoal-900 underline underline-offset-4">
                Groom Packages
              </Link>
              .
            </p>
            <Button href="/book" className="mt-8">
              <CalendarCheck className="h-4 w-4" /> Book consultation
            </Button>
          </div>
        </div>
      </Container>
    </>
  );
}
