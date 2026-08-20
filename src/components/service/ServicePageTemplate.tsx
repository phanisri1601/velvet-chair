import { CalendarCheck, MessageCircle, Clock, IndianRupee, Repeat, MessagesSquare, Check, MapPin, Quote, Award, Sparkles, Gem, Scissors } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Artwork } from "@/components/ui/Artwork";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site, whatsappLink } from "@/data/site";
import { categoryMeta, getRelatedServices, ServiceRecord } from "@/data/services";
import { testimonials } from "@/data/home-content";
import Link from "next/link";
import Image from "next/image";

const whyChooseUs = [
  "A stylist or therapist consultation before every service, not a fixed menu approach",
  "Professional-grade products, chosen for your hair, skin or nails specifically",
  "Visible hygiene standards — sanitised tools and single-use items where relevant",
  "Personalised recommendations, including what to skip as well as what to book",
  "A convenient, calm HSR Layout location for regular or one-off visits",
];

const galleryIcons = [Scissors, Sparkles, Gem];

export function ServicePageTemplate({ record }: { record: ServiceRecord }) {
  const meta = categoryMeta[record.category];
  const related = getRelatedServices(record);
  const testimonial =
    testimonials.find((t) => t.context.toLowerCase().includes(record.category === "men" ? "men" : "")) ??
    testimonials[0];

  return (
    <>
      {/* 1. Direct-answer hero */}
      <section className="bg-charcoal-900">
        <Container
          className={
            record.heroImage
              ? "grid grid-cols-1 lg:grid-cols-2 items-center gap-10 py-10 sm:py-14"
              : "py-10 sm:py-14"
          }
        >
          <div className={record.heroImage ? "order-2 lg:order-1" : undefined}>
            <Breadcrumbs
              items={[
                { name: "Home", path: "/" },
                { name: meta.label, path: meta.href },
                { name: record.name, path: `/services/${record.slug}` },
              ]}
            />
            <div className="mt-6 max-w-2xl">
              <p className="eyebrow text-gold-400 mb-3">HSR Layout, Bengaluru</p>
              <h1 className="font-display text-3xl sm:text-4xl font-medium text-ivory-50 text-balance">
                {record.name} in HSR Layout
              </h1>
              <p className="mt-4 text-base sm:text-lg text-ivory-100/75 leading-relaxed">{record.heroBenefit}</p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button href="/book" size="lg">
                  <CalendarCheck className="h-4 w-4" /> Book now
                </Button>
                <Button
                  href={whatsappLink(`Hi Velvet Chair, I'd like to book ${record.name}.`)}
                  variant="whatsapp"
                  size="lg"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp us
                </Button>
              </div>
              {record.quickFacts.startingPrice !== "Confirmed at consultation" && (
                <p className="mt-4 text-sm text-gold-400">{record.quickFacts.startingPrice}</p>
              )}
            </div>
          </div>
          {record.heroImage && (
            <div className="order-1 lg:order-2 relative aspect-[4/3] rounded-sm overflow-hidden lg:max-w-sm lg:justify-self-end img-zoom">
              <Image
                src={record.heroImage}
                alt={record.name}
                fill
                sizes="(min-width: 1024px) 320px, 90vw"
                className="object-cover"
                priority
              />
            </div>
          )}
        </Container>
      </section>

      <Container className="py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-12 lg:gap-16">
          <div className="min-w-0">
            {/* 2. Quick facts (mobile) */}
            <QuickFactsCard record={record} className="lg:hidden mb-10" />

            {/* 3. What the service is */}
            <section>
              <h2 className="font-display text-2xl text-charcoal-900">What this service is</h2>
              <p className="mt-4 text-base leading-relaxed text-charcoal-600">{record.summary}</p>
            </section>

            {/* 4. Treatment options */}
            <section className="mt-12">
              <h2 className="font-display text-2xl text-charcoal-900">Treatment options</h2>
              <p className="mt-2 text-xs text-charcoal-400">
                Prices are confirmed with your stylist at consultation and depend on length, density or
                condition where applicable. Last updated {new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" })}.
              </p>
              <div className="mt-5 overflow-x-auto rounded-sm border hairline">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-ivory-100/70 text-left text-charcoal-500">
                      <th className="px-4 py-3 font-medium">Option</th>
                      <th className="px-4 py-3 font-medium">Duration</th>
                      <th className="px-4 py-3 font-medium">Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {record.treatmentOptions.map((opt) => (
                      <tr key={opt.name} className="border-t hairline">
                        <td className="px-4 py-3 text-charcoal-800">{opt.name}</td>
                        <td className="px-4 py-3 text-charcoal-500">{opt.duration ?? "—"}</td>
                        <td className="px-4 py-3 text-charcoal-500">{opt.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs text-charcoal-400">Prices exclude GST unless stated otherwise.</p>
            </section>

            {/* 5. What to expect */}
            <section className="mt-12">
              <h2 className="font-display text-2xl text-charcoal-900">What to expect</h2>
              <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {(
                  [
                    ["Before", record.whatToExpect.before],
                    ["During", record.whatToExpect.during],
                    ["After", record.whatToExpect.after],
                    ["Aftercare", record.whatToExpect.aftercare],
                  ] as const
                ).map(([label, text]) => (
                  <div key={label} className="rounded-sm border hairline p-5">
                    <dt className="eyebrow">{label}</dt>
                    <dd className="mt-2 text-sm leading-relaxed text-charcoal-600">{text}</dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* 6. Who it is suitable for */}
            <section className="mt-12">
              <h2 className="font-display text-2xl text-charcoal-900">Who this is suitable for</h2>
              <ul className="mt-4 space-y-2.5">
                {record.suitableFor.map((s) => (
                  <li key={s} className="flex items-start gap-2.5 text-sm text-charcoal-600">
                    <Check className="h-4 w-4 mt-0.5 shrink-0 text-gold-600" strokeWidth={2} />
                    {s}
                  </li>
                ))}
              </ul>
              {record.limitations && record.limitations.length > 0 && (
                <div className="mt-5 rounded-sm border border-aubergine-200 bg-aubergine-100/40 p-4">
                  <p className="text-xs font-medium text-aubergine-800 mb-1.5">Important to know</p>
                  <ul className="space-y-1">
                    {record.limitations.map((l) => (
                      <li key={l} className="text-sm text-aubergine-800/90">{l}</li>
                    ))}
                  </ul>
                </div>
              )}
            </section>

            {/* 7. Why choose Velvet Chair */}
            <section className="mt-12">
              <h2 className="font-display text-2xl text-charcoal-900">Why choose Velvet Chair</h2>
              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {whyChooseUs.map((reason) => (
                  <li key={reason} className="flex items-start gap-2.5 text-sm text-charcoal-600">
                    <Award className="h-4 w-4 mt-0.5 shrink-0 text-gold-600" strokeWidth={1.5} />
                    {reason}
                  </li>
                ))}
              </ul>
            </section>

            {/* 8. Portfolio / results */}
            <section className="mt-12">
              <h2 className="font-display text-2xl text-charcoal-900">Portfolio &amp; results</h2>
              <p className="mt-2 text-sm text-charcoal-400">
                Real client results, shown with consent, will replace these placeholders once photography for
                this service is available.
              </p>
              <div className="mt-5 grid grid-cols-3 gap-3">
                {galleryIcons.map((Icon, i) => (
                  <Artwork key={i} icon={Icon} tone={i % 2 === 0 ? "aubergine" : "ivory"} ratio="aspect-square" />
                ))}
              </div>
            </section>

            {/* 9. FAQs */}
            <section className="mt-12">
              <h2 className="font-display text-2xl text-charcoal-900">Frequently asked questions</h2>
              <div className="mt-5 divide-y hairline border-y hairline">
                {record.faqs.map((faq) => (
                  <div key={faq.question} className="py-5">
                    <h3 className="font-medium text-charcoal-900">{faq.question}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal-600">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 10. Related services */}
            {related.length > 0 && (
              <section className="mt-12">
                <h2 className="font-display text-2xl text-charcoal-900">Related services</h2>
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {related.map((r) => (
                    <Link
                      key={r.slug}
                      href={`/services/${r.slug}`}
                      className="rounded-sm border hairline p-5 hover:border-aubergine-700 transition-colors"
                    >
                      <p className="font-display text-base text-charcoal-900">{r.name}</p>
                      <p className="mt-1.5 text-xs text-charcoal-400">{categoryMeta[r.category].label}</p>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* 11. Local proof */}
            <section className="mt-12 rounded-sm border hairline bg-ivory-100/50 p-6 sm:p-8">
              <div className="flex items-start gap-3">
                <Quote className="h-5 w-5 shrink-0 text-gold-500" strokeWidth={1.5} />
                <div>
                  <p className="text-sm leading-relaxed text-charcoal-700">&ldquo;{testimonial.quote}&rdquo;</p>
                  <p className="mt-2 text-xs text-charcoal-400">
                    {testimonial.name} — {testimonial.context}
                  </p>
                </div>
              </div>
              <div className="mt-5 flex items-start gap-2.5 text-sm text-charcoal-500">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-gold-600" />
                <span>
                  {site.address.line1}, {site.address.line2}, {site.address.city} – {site.address.pin}. Serving{" "}
                  {site.nearbyAreas.slice(0, 4).join(", ")} and nearby neighbourhoods.
                </span>
              </div>
            </section>
          </div>

          {/* Quick facts sidebar (desktop) */}
          <QuickFactsCard record={record} className="hidden lg:block" sticky />
        </div>
      </Container>

      {/* 12. Conversion close */}
      <section className="bg-aubergine-950">
        <Container narrow className="py-14 sm:py-16 text-center">
          <SectionHeading
            eyebrow="Book your visit"
            title="Not sure which treatment suits you?"
            description="Tell us a little about what you're looking for and we'll recommend the right service — or book a free consultation first."
            align="center"
            tone="light"
          />
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/book" size="lg">
              <CalendarCheck className="h-4 w-4" /> Book consultation
            </Button>
            <Button href={site.phoneHref} variant="ghost" size="lg">
              Call the salon
            </Button>
            <Button
              href={whatsappLink(`Hi Velvet Chair, I have a question about ${record.name}.`)}
              variant="whatsapp"
              size="lg"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp us
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}

function QuickFactsCard({
  record,
  className,
  sticky,
}: {
  record: ServiceRecord;
  className?: string;
  sticky?: boolean;
}) {
  const facts = [
    { icon: MessagesSquare, label: "Best for", value: record.quickFacts.bestFor },
    { icon: Clock, label: "Duration", value: record.quickFacts.duration },
    { icon: IndianRupee, label: "Starting price", value: record.quickFacts.startingPrice },
    { icon: Repeat, label: "Recommended frequency", value: record.quickFacts.frequency },
    {
      icon: Check,
      label: "Consultation required",
      value: record.quickFacts.consultationRequired ? "Yes" : "No",
    },
  ];

  return (
    <aside className={className}>
      <div className={sticky ? "sticky top-24 rounded-sm border hairline bg-ivory-100/60 p-6" : "rounded-sm border hairline bg-ivory-100/60 p-6"}>
        <p className="eyebrow mb-4">Quick facts</p>
        <dl className="space-y-4">
          {facts.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-start gap-3">
              <Icon className="h-4 w-4 mt-0.5 shrink-0 text-gold-600" strokeWidth={1.5} />
              <div>
                <dt className="text-xs text-charcoal-400">{label}</dt>
                <dd className="text-sm font-medium text-charcoal-800">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </aside>
  );
}
