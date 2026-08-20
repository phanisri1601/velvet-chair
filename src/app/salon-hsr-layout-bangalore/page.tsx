import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Clock, Car, Bus, CalendarCheck, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MapEmbed } from "@/components/ui/MapEmbed";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, localBusinessSchema } from "@/lib/schema";
import { categoryMeta } from "@/data/services";
import { site, whatsappLink } from "@/data/site";
import { testimonials } from "@/data/home-content";

export const metadata: Metadata = {
  title: "Salon in HSR Layout, Bangalore",
  description:
    "Velvet Chair Salon, HSR Layout, 3rd Sector — hair, skin, nail and men's grooming services. Address, hours, parking, directions and FAQs.",
  alternates: { canonical: "/salon-hsr-layout-bangalore" },
};

const faqs = [
  {
    question: "Where exactly is Velvet Chair Salon located?",
    answer: `${site.address.line1}, ${site.address.line2}, ${site.address.city} – ${site.address.pin}, on the first floor.`,
  },
  {
    question: "Is parking available near the salon?",
    answer: "On-street and building parking is available near 19th Main Road, close to the salon entrance.",
  },
  {
    question: "Does Velvet Chair accept walk-ins?",
    answer: "We recommend booking ahead by phone, WhatsApp or online to guarantee your preferred time, though walk-ins are accommodated where availability allows.",
  },
  {
    question: "Which neighbourhoods does Velvet Chair serve?",
    answer: `Primarily HSR Layout Sectors 1–7, along with nearby ${site.nearbyAreas.slice(1).join(", ")}.`,
  },
];

export default function HsrLocationPage() {
  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "HSR Layout Location", path: "/salon-hsr-layout-bangalore" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: { "@type": "Answer", text: f.answer },
            })),
          },
        ]}
      />

      <section className="bg-charcoal-900">
        <Container className="py-10 sm:py-14">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "HSR Layout Location", path: "/salon-hsr-layout-bangalore" }]} />
          <div className="mt-6 max-w-2xl">
            <p className="eyebrow text-gold-400 mb-3">Visit us</p>
            <h1 className="font-display text-3xl sm:text-4xl font-medium text-ivory-50 text-balance">
              Velvet Chair Salon, HSR Layout, Bangalore
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ivory-100/75 leading-relaxed">
              A refined neighbourhood salon on 19th Main Road, HSR Layout 3rd Sector — offering hair,
              skin, nail and men&rsquo;s grooming services with a consultation-led approach.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={site.mapsDirectionsUrl} size="lg">
                Get directions
              </Button>
              <Button href={whatsappLink("Hi Velvet Chair, I have a question about visiting the salon.")} variant="whatsapp" size="lg">
                <MessageCircle className="h-4 w-4" /> WhatsApp us
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-12">
          <div>
            <SectionHeading eyebrow="What we offer" title="Hair, skin, nail & men's grooming, in one visit" />
            <p className="mt-4 text-base leading-relaxed text-charcoal-600">
              Velvet Chair brings together precision haircuts and colour, skin-specific facials,
              threading and waxing, nail extensions and artistry, and a dedicated men&rsquo;s grooming
              menu — all consultation-led, in a calm, unhurried setting within HSR Layout.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {Object.values(categoryMeta).map((c) => (
                <Link
                  key={c.href}
                  href={c.href}
                  className="rounded-full border hairline px-4 py-2 text-sm text-charcoal-700 hover:border-charcoal-900"
                >
                  {c.label}
                </Link>
              ))}
            </div>

            <dl className="mt-10 space-y-6">
              <div className="flex gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-gold-600 mt-0.5" strokeWidth={1.5} />
                <div>
                  <dt className="font-medium text-charcoal-900">Address & floor</dt>
                  <dd className="text-sm text-charcoal-500 mt-1">
                    {site.address.line1}, {site.address.line2}, {site.address.city} – {site.address.pin}.
                    First-floor salon entrance.
                  </dd>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock className="h-5 w-5 shrink-0 text-gold-600 mt-0.5" strokeWidth={1.5} />
                <div>
                  <dt className="font-medium text-charcoal-900">Opening hours</dt>
                  <dd className="text-sm text-charcoal-500 mt-1 space-y-0.5">
                    {site.hours.map((h) => (
                      <p key={h.days}>{h.days}: {h.time}</p>
                    ))}
                  </dd>
                </div>
              </div>
              <div className="flex gap-3">
                <Car className="h-5 w-5 shrink-0 text-gold-600 mt-0.5" strokeWidth={1.5} />
                <div>
                  <dt className="font-medium text-charcoal-900">Parking & accessibility</dt>
                  <dd className="text-sm text-charcoal-500 mt-1">
                    On-street and building parking near 19th Main Road.
                  </dd>
                </div>
              </div>
              <div className="flex gap-3">
                <Bus className="h-5 w-5 shrink-0 text-gold-600 mt-0.5" strokeWidth={1.5} />
                <div>
                  <dt className="font-medium text-charcoal-900">Getting here</dt>
                  <dd className="text-sm text-charcoal-500 mt-1">
                    A short walk from HSR Layout&rsquo;s main commercial stretch on 19th Main Road,
                    with auto and cab access throughout the sector.
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="flex flex-col gap-3">
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden border hairline">
              <MapEmbed />
            </div>
            <Button href={site.mapsDirectionsUrl} className="self-start">
              Open in Google Maps
            </Button>
          </div>
        </div>

        <div className="mt-14">
          <p className="text-sm text-charcoal-500">
            Also convenient for clients from {site.nearbyAreas.slice(1).join(", ")}.
          </p>
        </div>

        <section className="mt-14">
          <SectionHeading eyebrow="From HSR clients" title="What people say about visiting us" />
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {testimonials.map((t) => (
              <div key={t.name} className="rounded-sm border hairline p-6">
                <p className="text-sm leading-relaxed text-charcoal-700">&ldquo;{t.quote}&rdquo;</p>
                <p className="mt-3 text-xs text-charcoal-400">{t.name} — {t.context}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 max-w-2xl">
          <SectionHeading eyebrow="Questions" title="Frequently asked questions" />
          <div className="mt-6 divide-y hairline border-y hairline">
            {faqs.map((f) => (
              <div key={f.question} className="py-4">
                <h3 className="font-medium text-charcoal-900 text-sm">{f.question}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-charcoal-600">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-14 flex flex-wrap gap-3">
          <Button href="/book" size="lg">
            <CalendarCheck className="h-4 w-4" /> Book an appointment
          </Button>
          <Button href={site.mapsDirectionsUrl} variant="secondary" size="lg">
            Get directions
          </Button>
        </div>
      </Container>
    </>
  );
}
