import type { Metadata } from "next";
import { CalendarCheck, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { offers } from "@/data/home-content";
import { whatsappLink } from "@/data/site";

export const metadata: Metadata = {
  title: "Offers & Memberships",
  description:
    "Current offers, combo packages and monthly memberships at Velvet Chair Salon, HSR Layout. Terms are confirmed before each offer goes live.",
  alternates: { canonical: "/offers" },
};

export default function OffersPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Offers", path: "/offers" }])} />

      <section className="bg-charcoal-900">
        <Container className="py-10 sm:py-14">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Offers", path: "/offers" }]} />
          <div className="mt-6 max-w-2xl">
            <p className="eyebrow text-gold-400 mb-3">Packages & Offers</p>
            <h1 className="font-display text-3xl sm:text-4xl font-medium text-ivory-50 text-balance">
              Current Offers at Velvet Chair
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ivory-100/75 leading-relaxed">
              A small, considered set of current offers — we intentionally don&rsquo;t run a large discount
              catalogue, as that works against the calm, premium experience we want every visit to have.
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-14 sm:py-16">
        <p className="text-xs italic text-charcoal-300 mb-8 max-w-2xl">
          Offers shown are illustrative and will be replaced with confirmed, time-bound terms — validity,
          exclusions and cancellation rules — before launch.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {offers.map((offer) => (
            <div key={offer.title} className="rounded-sm border hairline p-7">
              <h2 className="font-display text-lg text-charcoal-900">{offer.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-500">{offer.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <a
            href="/offers/salon-combo-packages-hsr"
            className="rounded-sm border hairline p-7 hover:border-aubergine-700 transition-colors"
          >
            <h2 className="font-display text-lg text-charcoal-900">Combo Packages</h2>
            <p className="mt-2 text-sm text-charcoal-500">Women&rsquo;s and men&rsquo;s service combinations, bundled for a single visit.</p>
          </a>
          <a
            href="/memberships/monthly-salon-packages-hsr"
            className="rounded-sm border hairline p-7 hover:border-aubergine-700 transition-colors"
          >
            <h2 className="font-display text-lg text-charcoal-900">Monthly Memberships</h2>
            <p className="mt-2 text-sm text-charcoal-500">Recurring plans for clients who visit regularly across the month.</p>
          </a>
        </div>

        <div className="mt-14 flex flex-wrap gap-3">
          <Button href="/book" size="lg">
            <CalendarCheck className="h-4 w-4" /> Book an appointment
          </Button>
          <Button href={whatsappLink("Hi Velvet Chair, I'd like to ask about current offers.")} variant="whatsapp" size="lg">
            <MessageCircle className="h-4 w-4" /> Ask on WhatsApp
          </Button>
        </div>
      </Container>
    </>
  );
}
