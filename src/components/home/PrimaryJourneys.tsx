import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { primaryJourneys } from "@/data/home-content";

export function PrimaryJourneys() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {primaryJourneys.map(({ label, href, icon: Icon, description }, i) => (
            <Reveal key={href} delay={i * 80}>
            <Link
              href={href}
              className="group relative flex flex-col justify-between rounded-sm border hairline bg-ivory-100/60 p-7 min-h-[220px] transition-colors hover:bg-aubergine-900 hover:border-aubergine-900"
            >
              <Icon
                className="h-7 w-7 text-aubergine-700 group-hover:text-gold-400 transition-colors"
                strokeWidth={1.5}
              />
              <div className="mt-8">
                <h3 className="font-display text-xl text-charcoal-900 group-hover:text-ivory-50 transition-colors">
                  {label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-500 group-hover:text-ivory-100/75 transition-colors">
                  {description}
                </p>
              </div>
              <ArrowUpRight
                className="absolute top-6 right-6 h-4 w-4 text-charcoal-300 group-hover:text-gold-400 transition-colors"
                strokeWidth={1.75}
              />
            </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
