import type { Metadata } from "next";
import Link from "next/link";
import { CalendarCheck, MessageCircle, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { groomPackage } from "@/data/bridal";
import { whatsappLink } from "@/data/site";

export const metadata: Metadata = {
  title: "Groom Grooming Packages",
  description:
    "Pre-wedding grooming packages for grooms and couples at Velvet Chair Salon, HSR Layout — haircut, beard styling, facial, de-tan and nail care.",
  alternates: { canonical: "/bridal/groom-grooming-packages" },
};

export default function GroomPackagesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Bridal Packages", path: "/bridal-salon-packages-bangalore" },
          { name: "Groom Packages", path: "/bridal/groom-grooming-packages" },
        ])}
      />

      <section className="bg-aubergine-950">
        <Container className="py-10 sm:py-14">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Bridal Packages", path: "/bridal-salon-packages-bangalore" },
              { name: "Groom Packages", path: "/bridal/groom-grooming-packages" },
            ]}
          />
          <div className="mt-6 max-w-2xl">
            <p className="eyebrow text-gold-400 mb-3">Groom & Couple Grooming</p>
            <h1 className="font-display text-3xl sm:text-4xl font-medium text-ivory-50 text-balance">
              {groomPackage.name}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ivory-100/75 leading-relaxed">{groomPackage.summary}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={whatsappLink("Hi Velvet Chair, I'd like to book a groom grooming package.")} variant="whatsapp" size="lg">
                <MessageCircle className="h-4 w-4" /> Request this package
              </Button>
              <Button href="/book" variant="ghost" size="lg">
                Book a consultation
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-14 sm:py-16 max-w-2xl">
        <SectionHeading eyebrow="What's included" title="A complete pre-wedding grooming plan" />
        <ul className="mt-6 space-y-3">
          {groomPackage.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2.5 text-sm text-charcoal-700">
              <Check className="h-4 w-4 mt-0.5 shrink-0 text-gold-600" strokeWidth={2} />
              {h}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-charcoal-500">
          For individual grooming services, see{" "}
          <Link href="/men" className="text-charcoal-900 underline underline-offset-4">
            Men&rsquo;s Grooming
          </Link>
          , or explore the full{" "}
          <Link href="/bridal-salon-packages-bangalore" className="text-charcoal-900 underline underline-offset-4">
            bridal package comparison
          </Link>{" "}
          for the bride&rsquo;s side.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/book">
            <CalendarCheck className="h-4 w-4" /> Book consultation
          </Button>
        </div>
      </Container>
    </>
  );
}
