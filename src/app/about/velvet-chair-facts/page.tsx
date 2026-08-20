import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, localBusinessSchema } from "@/lib/schema";
import { site } from "@/data/site";
import { brandPromise } from "@/data/brand";

export const metadata: Metadata = {
  title: "Velvet Chair Facts",
  description:
    "Canonical business facts for The Velvet Chair Salon — name, address, hours, services and contact details, in one reference.",
  alternates: { canonical: "/about/velvet-chair-facts" },
};

const facts: { label: string; value: string }[] = [
  { label: "Official business name", value: site.name },
  { label: "Short description", value: brandPromise },
  {
    label: "Long description",
    value:
      "A refined neighbourhood salon in HSR Layout, Bengaluru, offering hair, skin, nail and men's grooming services with consultation-led, personalised care in a calm, premium setting.",
  },
  {
    label: "Address",
    value: `${site.address.line1}, ${site.address.line2}, ${site.address.city}, ${site.address.state} – ${site.address.pin}`,
  },
  { label: "Phone", value: `${site.phoneDisplay} (verify before launch)` },
  { label: "Canonical domain", value: `${site.url} (verify before launch — see README)` },
  { label: "Opening hours", value: site.hours.map((h) => `${h.days}: ${h.time}`).join(" · ") },
  {
    label: "Founding story",
    value:
      "Velvet Chair was created to bring Bodycraft-level service depth and SCENT-level sensory presentation together for HSR Layout, without losing a neighbourhood salon's warmth and accessibility.",
  },
  { label: "Leadership / team", value: "Named stylist and therapist profiles to be added once photography and bios are finalised." },
  {
    label: "Service categories",
    value: "Hair, Skin & Beauty, Nails, Men's Grooming, Bridal & Occasion Packages",
  },
  {
    label: "Booking process",
    value: "Book online, call the salon directly, or message on WhatsApp. Appointments are confirmed by staff, not auto-confirmed on submission.",
  },
  { label: "Media contact", value: `${site.phoneDisplay} (verify before launch)` },
];

export default function VelvetChairFactsPage() {
  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
            { name: "Velvet Chair Facts", path: "/about/velvet-chair-facts" },
          ]),
        ]}
      />

      <section className="bg-charcoal-900">
        <Container className="py-10 sm:py-14">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "About", path: "/about" },
              { name: "Velvet Chair Facts", path: "/about/velvet-chair-facts" },
            ]}
          />
          <div className="mt-6 max-w-2xl">
            <p className="eyebrow text-gold-400 mb-3">Reference</p>
            <h1 className="font-display text-3xl sm:text-4xl font-medium text-ivory-50 text-balance">
              Velvet Chair Facts
            </h1>
            <p className="mt-4 text-base text-ivory-100/75 leading-relaxed">
              A single, canonical reference for Velvet Chair Salon&rsquo;s core facts — written for
              people, and structured so search and AI assistants can quote it directly.
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-14 sm:py-16 max-w-2xl">
        <dl className="divide-y hairline border-y hairline">
          {facts.map((f) => (
            <div key={f.label} className="py-5 grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-1.5 sm:gap-6">
              <dt className="text-sm font-medium text-charcoal-500">{f.label}</dt>
              <dd className="text-sm text-charcoal-800 leading-relaxed">{f.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </>
  );
}
