import type { Metadata } from "next";
import Link from "next/link";
import { Leaf, CalendarCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Artwork } from "@/components/ui/Artwork";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { brandPillars, brandPromise } from "@/data/brand";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About Velvet Chair Salon",
  description:
    "The story, brand pillars and promise behind Velvet Chair Salon — a refined neighbourhood salon for HSR Layout's modern professionals.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />

      <section className="bg-charcoal-900">
        <Container className="py-10 sm:py-14">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]} />
          <div className="mt-6 max-w-2xl">
            <p className="eyebrow text-gold-400 mb-3">About Velvet Chair</p>
            <h1 className="font-display text-3xl sm:text-4xl font-medium text-ivory-50 text-balance">
              A refined neighbourhood salon for HSR&rsquo;s modern professionals
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ivory-100/75 leading-relaxed">
              Expert hair, skin, nail and grooming services delivered with personal attention, in a calm,
              premium setting.
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 items-center">
          <Artwork icon={Leaf} tone="ivory" ratio="aspect-[4/5]" label="Velvet Chair Salon" />
          <div>
            <SectionHeading eyebrow="Our promise" title={`“${brandPromise}”`} />
            <p className="mt-5 text-base leading-relaxed text-charcoal-600">
              Velvet Chair exists for HSR Layout&rsquo;s founders, senior professionals, consultants and
              families who value convenience but will pay more for expertise, hygiene and consistency —
              and for the brides, grooms and occasion clients who want a consultation-led plan rather than
              a rushed appointment. We aim to feel premium without becoming distant, clinical or
              intimidating.
            </p>
          </div>
        </div>
      </Container>

      <section className="py-14 sm:py-16 bg-ivory-100/50 border-y hairline">
        <Container>
          <SectionHeading eyebrow="Brand pillars" title="What guides every appointment" align="center" />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {brandPillars.map((p, i) => (
              <div key={p.title} className="rounded-sm border hairline bg-ivory-50 p-6">
                <span className="eyebrow">0{i + 1}</span>
                <h3 className="mt-3 font-display text-lg text-charcoal-900">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-500">{p.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Container className="py-14 sm:py-16">
        <div className="max-w-2xl">
          <SectionHeading eyebrow="Our voice" title="How we speak, on and off the page" />
          <ul className="mt-6 space-y-2.5 text-sm text-charcoal-600">
            <li>Polished but warm</li>
            <li>Expert but understandable</li>
            <li>Confident without superlatives such as &ldquo;guaranteed best&rdquo;</li>
            <li>Sensory in brand storytelling; specific and factual on service pages</li>
            <li>Locally aware, not keyword-stuffed</li>
          </ul>
        </div>

        <div className="mt-14 rounded-sm border hairline bg-ivory-100/50 p-6 sm:p-8">
          <h2 className="font-display text-xl text-charcoal-900">The full facts, in one place</h2>
          <p className="mt-2 text-sm leading-relaxed text-charcoal-600 max-w-xl">
            For address, hours, leadership and media contact details in a single reference — the kind of
            page search and AI assistants can quote directly — see our brand facts page.
          </p>
          <Link href="/about/velvet-chair-facts" className="mt-5 inline-block text-sm font-medium text-aubergine-800 underline underline-offset-4">
            View Velvet Chair facts
          </Link>
        </div>

        <div className="mt-14 flex flex-wrap gap-3">
          <Button href="/book" size="lg">
            <CalendarCheck className="h-4 w-4" /> Book an appointment
          </Button>
          <Button href={site.mapsDirectionsUrl} variant="secondary" size="lg">
            Visit us in HSR Layout
          </Button>
        </div>
      </Container>
    </>
  );
}
