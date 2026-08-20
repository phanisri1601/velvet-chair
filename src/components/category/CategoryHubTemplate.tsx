import Link from "next/link";
import { ArrowUpRight, CalendarCheck, MessageCircle, LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Artwork } from "@/components/ui/Artwork";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { categoryMeta, getServicesByCategory, ServiceCategory } from "@/data/services";
import { categoryGroups } from "@/data/category-groups";
import { site, whatsappLink } from "@/data/site";

export function CategoryHubTemplate({
  category,
  icon: Icon,
  intro,
}: {
  category: ServiceCategory;
  icon: LucideIcon;
  intro: string;
}) {
  const meta = categoryMeta[category];
  const services = getServicesByCategory(category);
  const groups = categoryGroups[category];

  return (
    <>
      <section className="bg-charcoal-900">
        <Container className="py-10 sm:py-14">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: meta.label, path: meta.href }]} />
          <div className="mt-6 max-w-2xl">
            <p className="eyebrow text-gold-400 mb-3">HSR Layout, Bengaluru</p>
            <h1 className="font-display text-3xl sm:text-4xl font-medium text-ivory-50 text-balance">
              {meta.label} Salon in HSR Layout
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ivory-100/75 leading-relaxed">{intro}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/book" size="lg">
                <CalendarCheck className="h-4 w-4" /> Book an appointment
              </Button>
              <Button href={whatsappLink(`Hi Velvet Chair, I have a question about ${meta.label} services.`)} variant="whatsapp" size="lg">
                <MessageCircle className="h-4 w-4" /> WhatsApp us
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-14 sm:py-16">
        {groups.map((group) => {
          const groupServices = group.slugs
            .map((slug) => services.find((s) => s.slug === slug))
            .filter(Boolean);
          if (groupServices.length === 0) return null;
          return (
            <section key={group.heading} className="mb-14 last:mb-0">
              <h2 className="font-display text-2xl text-charcoal-900 mb-6">{group.heading}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {groupServices.map((s) => {
                  if (!s) return null;
                  return (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      className="group flex flex-col justify-between rounded-sm border hairline bg-ivory-50 p-6 min-h-[170px] hover:border-aubergine-700 transition-colors"
                    >
                      <div>
                        <h3 className="font-display text-lg text-charcoal-900">{s.name}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-charcoal-500">{s.heroBenefit}</p>
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-aubergine-800">
                        View details
                        <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </span>
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
      </Container>

      <section className="py-14 sm:py-16 bg-ivory-100/50 border-y hairline">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 items-center">
            <Artwork icon={Icon} tone="aubergine" ratio="aspect-[4/5]" label={`${meta.label} at Velvet Chair`} />
            <div>
              <SectionHeading
                eyebrow="Why HSR chooses Velvet Chair"
                title="Consultation-led, not menu-driven"
                description="Every visit starts with a conversation about your hair, skin or nails — not a fixed list of add-ons. That's what keeps clients returning for regular maintenance as well as special-occasion services."
              />
              <div className="mt-8">
                <Button href="/about">More about Velvet Chair</Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-16">
        <Container narrow className="text-center">
          <SectionHeading
            eyebrow="Visit us"
            title="Find Velvet Chair in HSR Layout"
            description={`${site.address.line1}, ${site.address.line2}, ${site.address.city}. Also convenient for ${site.nearbyAreas.slice(1, 4).join(", ")} and nearby neighbourhoods.`}
            align="center"
          />
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button href={site.mapsDirectionsUrl}>Get directions</Button>
            <Button href="/salon-hsr-layout-bangalore" variant="secondary">
              Visit our HSR Layout page
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
