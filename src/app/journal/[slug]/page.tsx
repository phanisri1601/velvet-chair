import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CalendarCheck, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { articles, getArticleBySlug } from "@/data/journal";
import { getServiceBySlug } from "@/data/services";
import { site, whatsappLink } from "@/data/site";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/journal/${article.slug}` },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = article.relatedServiceSlugs
    .map((s) => getServiceBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <>
      <JsonLd
        data={[
          faqSchema(article.faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Journal", path: "/journal" },
            { name: article.title, path: `/journal/${article.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: article.title,
            description: article.excerpt,
            datePublished: article.publishedAt,
            dateModified: article.updatedAt,
            author: { "@type": "Organization", name: site.name },
            publisher: { "@type": "Organization", name: site.name },
          },
        ]}
      />

      <section className="bg-charcoal-900">
        <Container className="py-10 sm:py-14" narrow>
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Journal", path: "/journal" },
              { name: article.title, path: `/journal/${article.slug}` },
            ]}
          />
          <div className="mt-6">
            <p className="eyebrow text-gold-400 mb-3">{article.cluster}</p>
            <h1 className="font-display text-3xl sm:text-4xl font-medium text-ivory-50 text-balance">
              {article.title}
            </h1>
            <p className="mt-4 text-xs text-ivory-100/50">
              Published {new Date(article.publishedAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
              {" · "}Updated {new Date(article.updatedAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
              {" · "}{article.readingMinutes} min read {" · "}Reviewed by the Velvet Chair team
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-14 sm:py-16" narrow>
        <p className="text-base leading-relaxed text-charcoal-700">{article.intro}</p>

        {article.sections.map((s) => (
          <section key={s.heading} className="mt-10">
            <h2 className="font-display text-xl text-charcoal-900">{s.heading}</h2>
            <p className="mt-3 text-base leading-relaxed text-charcoal-600">{s.body}</p>
          </section>
        ))}

        <section className="mt-12">
          <h2 className="font-display text-xl text-charcoal-900">Frequently asked questions</h2>
          <div className="mt-4 divide-y hairline border-y hairline">
            {article.faqs.map((f) => (
              <div key={f.question} className="py-4">
                <h3 className="font-medium text-charcoal-900 text-sm">{f.question}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-charcoal-600">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {related.length > 0 && (
          <section className="mt-12">
            <h2 className="font-display text-xl text-charcoal-900">Related services</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/services/${r.slug}`}
                  className="rounded-full border hairline px-4 py-2 text-sm text-charcoal-700 hover:border-charcoal-900"
                >
                  {r.name}
                </Link>
              ))}
            </div>
          </section>
        )}

        <div className="mt-14 rounded-sm border hairline bg-ivory-100/50 p-6 sm:p-8">
          <h2 className="font-display text-lg text-charcoal-900">Ready to book?</h2>
          <p className="mt-2 text-sm text-charcoal-600">
            Tell us what you&rsquo;re considering and we&rsquo;ll help you plan the right visit.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button href="/book">
              <CalendarCheck className="h-4 w-4" /> Book an appointment
            </Button>
            <Button href={whatsappLink(`Hi Velvet Chair, I read "${article.title}" and have a question.`)} variant="whatsapp">
              <MessageCircle className="h-4 w-4" /> WhatsApp us
            </Button>
          </div>
        </div>
      </Container>
    </>
  );
}
