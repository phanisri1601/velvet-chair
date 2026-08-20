import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { articles } from "@/data/journal";

export const metadata: Metadata = {
  title: "The Velvet Journal",
  description:
    "Considered reading on hair, skin, nails, men's grooming and bridal preparation from Velvet Chair Salon, HSR Layout.",
  alternates: { canonical: "/journal" },
};

export default function JournalIndexPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Journal", path: "/journal" }])} />

      <section className="bg-charcoal-900">
        <Container className="py-10 sm:py-14">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Journal", path: "/journal" }]} />
          <div className="mt-6 max-w-2xl">
            <p className="eyebrow text-gold-400 mb-3">The Velvet Journal</p>
            <h1 className="font-display text-3xl sm:text-4xl font-medium text-ivory-50 text-balance">
              Considered reading before your visit
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ivory-100/75 leading-relaxed">
              Practical, specific answers on hair, skin, nails, men&rsquo;s grooming and bridal
              preparation — written by the team behind your appointment, not generic company news.
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((a) => (
            <Link
              key={a.slug}
              href={`/journal/${a.slug}`}
              className="group flex flex-col justify-between rounded-sm border hairline bg-ivory-50 p-7 min-h-[220px] hover:border-charcoal-900 transition-colors"
            >
              <div>
                <span className="eyebrow">{a.cluster}</span>
                <h2 className="mt-3 font-display text-lg leading-snug text-charcoal-900">{a.title}</h2>
                <p className="mt-2 text-sm text-charcoal-500 leading-relaxed">{a.excerpt}</p>
              </div>
              <p className="mt-6 text-xs text-charcoal-400">{a.readingMinutes} min read</p>
            </Link>
          ))}
        </div>
      </Container>
    </>
  );
}
