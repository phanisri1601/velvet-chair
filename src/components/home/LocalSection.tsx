import { MapPin, Clock, Car, Navigation, Phone, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { MapEmbed } from "@/components/ui/MapEmbed";
import { Reveal } from "@/components/ui/Reveal";
import { site, whatsappLink } from "@/data/site";

export function LocalSection() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-16">
          <div>
            <SectionHeading eyebrow="Find us" title="Your Premium Salon in HSR Layout" />

            <dl className="mt-8 space-y-6">
              <div className="flex gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-gold-600 mt-0.5" strokeWidth={1.5} />
                <div>
                  <dt className="font-medium text-charcoal-900">Address</dt>
                  <dd className="text-sm text-charcoal-500 mt-1">
                    {site.address.line1}, {site.address.line2}, {site.address.city},{" "}
                    {site.address.state} – {site.address.pin}
                  </dd>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock className="h-5 w-5 shrink-0 text-gold-600 mt-0.5" strokeWidth={1.5} />
                <div>
                  <dt className="font-medium text-charcoal-900">Opening hours</dt>
                  <dd className="text-sm text-charcoal-500 mt-1 space-y-0.5">
                    {site.hours.map((h) => (
                      <p key={h.days}>
                        {h.days}: {h.time}
                      </p>
                    ))}
                  </dd>
                </div>
              </div>
              <div className="flex gap-3">
                <Car className="h-5 w-5 shrink-0 text-gold-600 mt-0.5" strokeWidth={1.5} />
                <div>
                  <dt className="font-medium text-charcoal-900">Parking &amp; access</dt>
                  <dd className="text-sm text-charcoal-500 mt-1">
                    On-street and building parking near 19th Main Road, first-floor salon entrance.
                  </dd>
                </div>
              </div>
            </dl>

            <p className="mt-8 text-sm text-charcoal-500">
              Also convenient for{" "}
              {site.nearbyAreas.slice(1).map((a, i, arr) => (
                <span key={a}>
                  {a}
                  {i < arr.length - 1 ? ", " : "."}
                </span>
              ))}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={site.phoneHref} variant="secondary">
                <Phone className="h-4 w-4" /> Call salon
              </Button>
              <Button
                href={whatsappLink("Hi Velvet Chair, I'd like to know more about visiting the salon.")}
                variant="whatsapp"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp us
              </Button>
              <Button href={site.mapsDirectionsUrl} variant="secondary">
                <Navigation className="h-4 w-4" /> Get directions
              </Button>
            </div>
          </div>

          <Reveal delay={100} className="relative aspect-[4/5] lg:aspect-auto lg:h-full min-h-[320px] rounded-sm overflow-hidden border hairline">
            <MapEmbed />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
