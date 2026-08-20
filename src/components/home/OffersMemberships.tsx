import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { offers } from "@/data/home-content";

export function OffersMemberships() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-3">
          <SectionHeading eyebrow="Offers & memberships" title="Currently at Velvet Chair" />
          <Link
            href="/offers"
            className="text-sm font-medium text-aubergine-800 underline underline-offset-4 decoration-aubergine-800/30 hover:decoration-aubergine-800 whitespace-nowrap"
          >
            See all offers &amp; memberships
          </Link>
        </div>
        <p className="text-xs italic text-charcoal-300 mb-10">
          Offers shown are illustrative and will be replaced with confirmed, time-bound terms before launch.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {offers.map((offer, i) => (
            <Reveal key={offer.title} delay={i * 90}>
              <Link
                href={offer.href}
                className="group flex flex-col justify-between rounded-sm border hairline p-7 h-full hover:border-aubergine-700 transition-colors"
              >
                <div>
                  <h3 className="font-display text-lg text-charcoal-900">{offer.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-500">{offer.description}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-aubergine-800">
                  Learn more <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
