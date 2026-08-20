import type { Metadata } from "next";
import { PolicyTemplate } from "@/components/policy/PolicyTemplate";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Booking & Cancellation Policy",
  description: "Booking, consultation, rescheduling and cancellation terms at Velvet Chair Salon, HSR Layout.",
  alternates: { canonical: "/policies/booking-cancellation" },
};

export default function BookingCancellationPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Booking & Cancellation", path: "/policies/booking-cancellation" }])} />
      <PolicyTemplate title="Booking & Cancellation Policy" updated="August 2026" path="/policies/booking-cancellation">
        <p>
          This page summarises how appointments, consultations and cancellations work at Velvet Chair
          Salon. Specific terms — deposit requirements, cancellation windows and no-show charges — are
          being finalised and will be confirmed here before launch.
        </p>
        <h2 className="font-display text-lg text-charcoal-900 mt-8">Booking</h2>
        <p>
          Appointments can be requested online, by phone or by WhatsApp. A request is not a confirmed
          booking until a member of staff confirms your date and time — we recommend waiting for this
          confirmation before making other plans around your visit.
        </p>
        <h2 className="font-display text-lg text-charcoal-900 mt-8">Consultations</h2>
        <p>
          Colour, texture treatment, facial and bridal services begin with a short consultation so your
          stylist or therapist can confirm the right treatment and, where applicable, pricing, before
          starting.
        </p>
        <h2 className="font-display text-lg text-charcoal-900 mt-8">Rescheduling & cancellation</h2>
        <p>
          We ask clients to give as much notice as possible if they need to reschedule or cancel, so the
          appointment slot can be offered to another client. Specific notice-period and fee terms will be
          published here once finalised.
        </p>
        <h2 className="font-display text-lg text-charcoal-900 mt-8">Pricing</h2>
        <p>
          Prices shown on service pages are starting points confirmed at consultation, based on factors
          like hair length, density or condition. Final pricing is agreed with you before any chemical or
          higher-cost service begins.
        </p>
      </PolicyTemplate>
    </>
  );
}
