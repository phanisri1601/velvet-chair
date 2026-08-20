import Image from "next/image";
import clsx from "clsx";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { bridalTierDetails } from "@/data/bridal";

export function BridalFeature() {
  return (
    <section className="py-16 sm:py-20 bg-aubergine-950">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16 items-center">
          <Reveal className="relative aspect-[4/5] rounded-sm overflow-hidden img-zoom order-2 lg:order-1">
            <Image
              src="/indian-bride-portrait.jpg"
              alt="Bridal hair and makeup at Velvet Chair"
              fill
              sizes="(min-width: 1024px) 35vw, 90vw"
              className="object-cover"
            />
          </Reveal>
          <Reveal delay={100} className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="Bridal & occasion"
              title="Three considered paths to your bridal look"
              description="Every tier is consultation-led. Final inclusions and pricing are confirmed with your stylist before booking."
              tone="light"
            />
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {bridalTierDetails.map((tier, i) => (
            <Reveal key={tier.slug} delay={i * 90}>
              <div
                className={clsx(
                  "flex flex-col rounded-sm border p-8 h-full",
                  i === 1
                    ? "border-gold-500 bg-aubergine-900"
                    : "border-ivory-50/15 bg-aubergine-900/40"
                )}
              >
                {i === 1 && <span className="eyebrow text-gold-400 mb-4">Most chosen</span>}
                <h3 className="font-display text-2xl text-ivory-50">{tier.name}</h3>
                <p className="mt-1 text-lg text-gold-400 font-medium">{tier.price}</p>
                <ul className="mt-6 space-y-3 flex-1">
                  {tier.inclusions.slice(0, 4).map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-ivory-100/80">
                      <Check className="h-4 w-4 mt-0.5 shrink-0 text-gold-400" strokeWidth={2} />
                      {h}
                    </li>
                  ))}
                </ul>
                <Button href={`/bridal/${tier.slug}`} variant="ghost" className="mt-8 w-full">
                  View {tier.name.toLowerCase()} package
                </Button>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button href="/bridal-salon-packages-bangalore" size="lg">
            Request a bridal consultation
          </Button>
        </div>
      </Container>
    </section>
  );
}
