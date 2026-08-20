import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CalendarCheck, MessageCircle, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { bridalTierDetails } from "@/data/bridal";
import { site, whatsappLink } from "@/data/site";

export function generateStaticParams() {
  return bridalTierDetails.map((t) => ({ tier: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tier: string }>;
}): Promise<Metadata> {
  const { tier } = await params;
  const detail = bridalTierDetails.find((t) => t.slug === tier);
  if (!detail) return {};
  return {
    title: `${detail.name} Bridal Package`,
    description: `${detail.summary} From ${detail.price} at Velvet Chair Salon, HSR Layout.`,
    alternates: { canonical: `/bridal/${detail.slug}` },
  };
}

export default async function BridalTierPage({
  params,
}: {
  params: Promise<{ tier: string }>;
}) {
  const { tier } = await params;
  const detail = bridalTierDetails.find((t) => t.slug === tier);
  if (!detail) notFound();

  const included = detail.inclusions;

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Bridal Packages", path: "/bridal-salon-packages-bangalore" },
          { name: `${detail.name} Package`, path: `/bridal/${detail.slug}` },
        ])}
      />

      <section className="bg-aubergine-950">
        <Container className="py-10 sm:py-14">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Bridal Packages", path: "/bridal-salon-packages-bangalore" },
              { name: `${detail.name} Package`, path: `/bridal/${detail.slug}` },
            ]}
          />
          <div className="mt-6 max-w-2xl">
            <p className="eyebrow text-gold-400 mb-3">Bridal Package</p>
            <h1 className="font-display text-3xl sm:text-4xl font-medium text-ivory-50 text-balance">
              {detail.name} Bridal Package
            </h1>
            <p className="mt-2 text-gold-400 font-medium text-lg">{detail.price}</p>
            <p className="mt-4 text-base sm:text-lg text-ivory-100/75 leading-relaxed">{detail.summary}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={whatsappLink(`Hi Velvet Chair, I'd like to book the ${detail.name} bridal package.`)} variant="whatsapp" size="lg">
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
        <SectionHeading eyebrow="Best for" title={detail.bestFor} />

        <h2 className="mt-10 font-display text-2xl text-charcoal-900">What&rsquo;s included</h2>
        <ul className="mt-5 space-y-3">
          {included.map((inc) => (
            <li key={inc} className="flex items-start gap-2.5 text-sm text-charcoal-700">
              <Check className="h-4 w-4 mt-0.5 shrink-0 text-gold-600" strokeWidth={2} />
              {inc}
            </li>
          ))}
        </ul>
        <p className="mt-5 text-xs text-charcoal-400">
          Inclusions are taken from the salon&rsquo;s printed bridal package flyer; exact timing and
          scheduling are confirmed with your stylist at consultation.
        </p>

        <div className="mt-12 rounded-sm border hairline bg-ivory-100/50 p-6 sm:p-8">
          <h2 className="font-display text-xl text-charcoal-900">Plan your appointments</h2>
          <p className="mt-2 text-sm leading-relaxed text-charcoal-600">
            Address: {site.address.line1}, {site.address.line2}, {site.address.city} – {site.address.pin}.
            We recommend starting bridal consultations at least 4–6 weeks ahead of your first function.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/book">
              <CalendarCheck className="h-4 w-4" /> Book consultation
            </Button>
            <Button href="/bridal-salon-packages-bangalore" variant="secondary">
              Compare all packages
            </Button>
          </div>
        </div>
      </Container>
    </>
  );
}
