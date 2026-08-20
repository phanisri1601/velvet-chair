import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { signatureTreatments } from "@/data/home-content";

export function SignatureTreatments() {
  return (
    <section className="py-16 sm:py-20 bg-ivory-100/50 border-y hairline">
      <Container>
        <Reveal className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Signature treatments"
            title="Six services our clients return for"
          />
          <Link
            href="/hair"
            className="text-sm font-medium text-aubergine-800 underline underline-offset-4 decoration-aubergine-800/30 hover:decoration-aubergine-800 whitespace-nowrap"
          >
            View all services
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-charcoal-900/10">
          {signatureTreatments.map(({ name, href, icon: Icon, description }, i) => (
            <Reveal key={href} delay={(i % 3) * 90}>
            <Link
              href={href}
              className="group bg-ivory-50 p-8 flex flex-col gap-4 hover:bg-aubergine-900 transition-colors h-full"
            >
              <Icon
                className="h-6 w-6 text-gold-600 group-hover:text-gold-400 transition-colors"
                strokeWidth={1.5}
              />
              <h3 className="font-display text-lg text-charcoal-900 group-hover:text-ivory-50 transition-colors">
                {name}
              </h3>
              <p className="text-sm leading-relaxed text-charcoal-500 group-hover:text-ivory-100/75 transition-colors">
                {description}
              </p>
            </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
