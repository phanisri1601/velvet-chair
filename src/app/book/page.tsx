import type { Metadata } from "next";
import { Phone, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { BookingPanel } from "@/components/home/BookingPanel";
import { site, whatsappLink } from "@/data/site";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description:
    "Request an appointment at Velvet Chair Salon, HSR Layout — by form, phone or WhatsApp. We'll confirm your appointment shortly.",
  alternates: { canonical: "/book" },
};

export default function BookPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Book", path: "/book" }])} />

      <section className="bg-charcoal-900">
        <Container className="py-10 sm:py-14">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Book", path: "/book" }]} />
          <div className="mt-6 max-w-2xl">
            <p className="eyebrow text-gold-400 mb-3">Book your visit</p>
            <h1 className="font-display text-3xl sm:text-4xl font-medium text-ivory-50 text-balance">
              Book an Appointment
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ivory-100/75 leading-relaxed">
              Fill in the form below, or reach us directly by phone or WhatsApp — whichever is easiest.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={site.phoneHref} variant="ghost">
                <Phone className="h-4 w-4" /> {site.phoneDisplay}
              </Button>
              <Button href={whatsappLink("Hi Velvet Chair, I'd like to book an appointment.")} variant="whatsapp">
                <MessageCircle className="h-4 w-4" /> WhatsApp us
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <BookingPanel />
    </>
  );
}
