import type { Metadata } from "next";
import { Phone, MessageCircle, MapPin, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { MapEmbed } from "@/components/ui/MapEmbed";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, localBusinessSchema } from "@/lib/schema";
import { BookingPanel } from "@/components/home/BookingPanel";
import { site, whatsappLink } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Velvet Chair Salon",
  description:
    "Call, WhatsApp or visit Velvet Chair Salon in HSR Layout, Bengaluru. Address, opening hours, directions and appointment requests.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(),
          breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]),
        ]}
      />

      <section className="bg-charcoal-900">
        <Container className="py-10 sm:py-14">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} />
          <div className="mt-6 max-w-2xl">
            <p className="eyebrow text-gold-400 mb-3">Get in touch</p>
            <h1 className="font-display text-3xl sm:text-4xl font-medium text-ivory-50 text-balance">
              Contact Velvet Chair
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ivory-100/75 leading-relaxed">
              Call, message us on WhatsApp, or drop by the salon in HSR Layout. For appointment
              requests, use the form below.
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="space-y-6">
            <div className="flex gap-3">
              <MapPin className="h-5 w-5 shrink-0 text-gold-600 mt-0.5" strokeWidth={1.5} />
              <div>
                <p className="font-medium text-charcoal-900">Address</p>
                <p className="text-sm text-charcoal-500 mt-1">
                  {site.address.line1}, {site.address.line2}, {site.address.city}, {site.address.state} –{" "}
                  {site.address.pin}
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <Clock className="h-5 w-5 shrink-0 text-gold-600 mt-0.5" strokeWidth={1.5} />
              <div>
                <p className="font-medium text-charcoal-900">Opening hours</p>
                {site.hours.map((h) => (
                  <p key={h.days} className="text-sm text-charcoal-500 mt-1">
                    {h.days}: {h.time}
                  </p>
                ))}
              </div>
            </div>
            <div className="flex gap-3">
              <Phone className="h-5 w-5 shrink-0 text-gold-600 mt-0.5" strokeWidth={1.5} />
              <div>
                <p className="font-medium text-charcoal-900">Phone</p>
                <a href={site.phoneHref} className="text-sm text-charcoal-500 hover:text-charcoal-900 mt-1 block">
                  {site.phoneDisplay}
                </a>
              </div>
            </div>
            <div className="flex gap-3">
              <InstagramIcon className="h-5 w-5 shrink-0 text-gold-600 mt-0.5" />
              <div>
                <p className="font-medium text-charcoal-900">Instagram</p>
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-charcoal-500 hover:text-charcoal-900 mt-1 block"
                >
                  @the_velvet_chair_26
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button href={site.phoneHref} variant="secondary">
                <Phone className="h-4 w-4" /> Call salon
              </Button>
              <Button href={whatsappLink("Hi Velvet Chair, I have a question.")} variant="whatsapp">
                <MessageCircle className="h-4 w-4" /> WhatsApp us
              </Button>
              <Button href={site.mapsDirectionsUrl} variant="secondary">
                Get directions
              </Button>
            </div>
          </div>

          <div className="relative aspect-[4/3] rounded-sm overflow-hidden border hairline">
            <MapEmbed />
          </div>
        </div>
      </Container>

      <BookingPanel />
    </>
  );
}
