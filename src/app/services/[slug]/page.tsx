import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allServices, getServiceBySlug, categoryMeta } from "@/data/services";
import { ServicePageTemplate } from "@/components/service/ServicePageTemplate";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, serviceSchema, faqSchema } from "@/lib/schema";

export function generateStaticParams() {
  return allServices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const record = getServiceBySlug(slug);
  if (!record) return {};

  return {
    title: `${record.name} in HSR Layout`,
    description: `${record.heroBenefit} Book ${record.name} at Velvet Chair Salon in HSR Layout, Bengaluru.`,
    alternates: { canonical: `/services/${record.slug}` },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const record = getServiceBySlug(slug);
  if (!record) notFound();

  const meta = categoryMeta[record.category];

  return (
    <>
      <JsonLd
        data={[
          serviceSchema(record),
          faqSchema(record.faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: meta.label, path: meta.href },
            { name: record.name, path: `/services/${record.slug}` },
          ]),
        ]}
      />
      <ServicePageTemplate record={record} />
    </>
  );
}
