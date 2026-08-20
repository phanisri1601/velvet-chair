"use client";

import { useState, FormEvent } from "react";
import { CalendarCheck, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const serviceOptions = [
  "Hair",
  "Skin & Beauty",
  "Nails",
  "Men's Grooming",
  "Bridal Preparation",
  "Not sure yet — I'd like a consultation",
];

export function BookingPanel() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // No booking backend is wired up yet — this captures intent for the
    // design-system review. Wire to the real booking system in Phase 3.
    setSubmitted(true);
  }

  return (
    <section id="booking" className="py-16 sm:py-20 bg-aubergine-950">
      <Container narrow>
        <SectionHeading
          eyebrow="Book your visit"
          title="Request an appointment"
          description="Not sure which treatment suits you? Tell us a little and we'll confirm your appointment shortly."
          align="center"
          tone="light"
        />

        <div className="mt-10 rounded-sm border border-ivory-50/15 bg-aubergine-900/40 p-6 sm:p-9">
          {submitted ? (
            <div className="flex flex-col items-center text-center gap-3 py-6">
              <CheckCircle2 className="h-8 w-8 text-gold-400" strokeWidth={1.5} />
              <p className="font-display text-xl text-ivory-50">Request received</p>
              <p className="text-sm text-ivory-100/75 max-w-sm">
                We&rsquo;ll confirm your appointment shortly by phone or WhatsApp. This form is not
                a confirmed booking until our team responds.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <label className="flex flex-col gap-1.5 sm:col-span-2">
                <span className="text-sm font-medium text-ivory-100/85">Service</span>
                <select
                  required
                  className="rounded-sm border border-ivory-50/20 bg-aubergine-950 px-3.5 py-2.5 text-sm text-ivory-50 focus-visible:outline-2 focus-visible:outline-gold-500"
                >
                  {serviceOptions.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-medium text-ivory-100/85">Preferred date</span>
                <input
                  type="date"
                  required
                  className="rounded-sm border border-ivory-50/20 bg-aubergine-950 px-3.5 py-2.5 text-sm text-ivory-50 focus-visible:outline-2 focus-visible:outline-gold-500"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-medium text-ivory-100/85">Preferred time</span>
                <input
                  type="time"
                  required
                  className="rounded-sm border border-ivory-50/20 bg-aubergine-950 px-3.5 py-2.5 text-sm text-ivory-50 focus-visible:outline-2 focus-visible:outline-gold-500"
                />
              </label>

              <label className="flex flex-col gap-1.5 sm:col-span-2">
                <span className="text-sm font-medium text-ivory-100/85">Phone number</span>
                <input
                  type="tel"
                  required
                  placeholder="98XXX XXXXX"
                  className="rounded-sm border border-ivory-50/20 bg-aubergine-950 px-3.5 py-2.5 text-sm text-ivory-50 placeholder:text-ivory-100/30 focus-visible:outline-2 focus-visible:outline-gold-500"
                />
              </label>

              <label className="flex items-start gap-2.5 sm:col-span-2 text-sm text-ivory-100/75">
                <input
                  type="checkbox"
                  className="mt-0.5 h-4 w-4 rounded-sm border-ivory-50/30 bg-aubergine-950"
                />
                I consent to being contacted on WhatsApp about this appointment.
              </label>

              <Button type="submit" size="lg" className="sm:col-span-2 mt-2">
                <CalendarCheck className="h-4 w-4" /> Request appointment
              </Button>
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}
