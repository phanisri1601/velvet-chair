import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Check, CalendarCheck, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { bridalConsultation, bridalTierDetails, groomPackage } from "@/data/bridal";
import { site, whatsappLink } from "@/data/site";

export const metadata: Metadata = {
  title: "Bridal Salon Packages in Bangalore | HSR Layout",
  description:
    "Premium, Signature and Luxury bridal packages at Velvet Chair Salon in HSR Layout — consultation-led hair, skin and nail preparation for your wedding. Request a bridal consultation.",
  alternates: { canonical: "/bridal-salon-packages-bangalore" },
};

export default function BridalPackagesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Bridal Packages", path: "/bridal-salon-packages-bangalore" }])} />

      <section className="bg-aubergine-950">
        <Container className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 py-10 sm:py-14">
          <div className="order-2 lg:order-1">
            <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Bridal Packages", path: "/bridal-salon-packages-bangalore" }]} />
            <p className="eyebrow text-gold-400 mt-6 mb-3">Bridal & Occasion</p>
            <h1 className="font-display text-3xl sm:text-4xl font-medium text-ivory-50 text-balance">
              Bridal Salon Packages in Bangalore
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ivory-100/75 leading-relaxed">
              Three consultation-led paths to your wedding-day look, covering hair, skin and nail
              preparation for brides across HSR Layout and Bangalore. Every package starts with a
              conversation about your functions, timeline and priorities.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={whatsappLink("Hi Velvet Chair, I'd like to request a bridal consultation.")} variant="whatsapp" size="lg">
                <MessageCircle className="h-4 w-4" /> Request a bridal consultation
              </Button>
              <Button href="/bridal/groom-grooming-packages" variant="ghost" size="lg">
                View groom packages
              </Button>
            </div>
          </div>
          <div className="order-1 lg:order-2 relative aspect-[4/5] rounded-sm overflow-hidden">
            <Image
              src="/indian-bride-portrait.jpg"
              alt="Bride with traditional bridal makeup and jewellery"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
              priority
            />
          </div>
        </Container>
      </section>

      <Container className="py-14 sm:py-16">
        <SectionHeading eyebrow="Compare packages" title="Premium, Signature & Luxury" />
        <p className="mt-3 text-sm text-charcoal-500 max-w-2xl">{bridalConsultation}</p>
        <p className="mt-2 text-xs italic text-charcoal-300 max-w-2xl">
          Inclusions and prices are taken from the salon&rsquo;s printed bridal package flyer.
        </p>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {bridalTierDetails.map((t, i) => (
            <div
              key={t.slug}
              className={
                i === 1
                  ? "rounded-sm border-2 border-charcoal-900 p-6 flex flex-col"
                  : "rounded-sm border hairline p-6 flex flex-col"
              }
            >
              {i === 1 && <span className="eyebrow mb-3">Most chosen</span>}
              <h3 className="font-display text-xl text-charcoal-900">{t.name}</h3>
              <p className="mt-1 text-gold-600 font-medium">{t.price}</p>
              <ul className="mt-5 space-y-2.5 flex-1">
                {t.inclusions.map((inc) => (
                  <li key={inc} className="flex items-start gap-2.5 text-sm text-charcoal-600">
                    <Check className="h-4 w-4 mt-0.5 shrink-0 text-gold-600" strokeWidth={2} />
                    {inc}
                  </li>
                ))}
              </ul>
              <Button href={`/bridal/${t.slug}`} variant="secondary" className="mt-6">
                View {t.name.toLowerCase()} details
              </Button>
            </div>
          ))}
        </div>
      </Container>

      <section className="py-14 sm:py-16 bg-ivory-100/50 border-y hairline">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 items-center">
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden">
              <Image
                src="/team-bride-celebrating-before-wedding.jpg"
                alt="Bride and her team celebrating before the wedding"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            </div>
            <div>
              <SectionHeading eyebrow="For grooms & couples" title={groomPackage.name} description={groomPackage.summary} />
              <ul className="mt-6 space-y-2.5">
                {groomPackage.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-charcoal-600">
                    <Check className="h-4 w-4 mt-0.5 shrink-0 text-gold-600" strokeWidth={2} />
                    {h}
                  </li>
                ))}
              </ul>
              <Button href="/bridal/groom-grooming-packages" className="mt-7">
                View groom packages
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-16">
        <Container narrow className="text-center">
          <SectionHeading
            eyebrow="Plan your bridal timeline"
            title="Start with a bridal consultation"
            description="Share your wedding date and functions and we'll help you plan hair, skin and nail appointments around your full timeline — with no obligation to book on the first visit."
            align="center"
          />
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/book" size="lg">
              <CalendarCheck className="h-4 w-4" /> Book consultation
            </Button>
            <Button href={site.phoneHref} variant="secondary" size="lg">
              Call the salon
            </Button>
          </div>
          <p className="mt-6 text-sm text-charcoal-400">
            Also read:{" "}
            <Link
              href="/journal/six-month-pre-bridal-beauty-timeline"
              className="text-charcoal-900 underline underline-offset-4"
            >
              A Six-Month Pre-Bridal Beauty Timeline
            </Link>{" "}
            on The Velvet Journal.
          </p>
        </Container>
      </section>
    </>
  );
}
