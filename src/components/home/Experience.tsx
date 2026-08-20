import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { experiencePillars } from "@/data/home-content";

export function Experience() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-20 items-center">
          <Reveal className="relative aspect-[4/5] rounded-sm overflow-hidden img-zoom">
            <Image
              src="/velvet-chair-experience.jpg"
              alt="The Velvet Chair Experience"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
          </Reveal>

          <Reveal delay={120}>
            <SectionHeading
              eyebrow="The Velvet Chair experience"
              title="Step away from the pace of HSR"
              description="From precision cuts and dimensional colour to restorative rituals, skin treatments and nail artistry, every service begins with understanding what you need."
            />
            <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
              {experiencePillars.map(({ title, icon: Icon, description }) => (
                <li key={title} className="flex gap-4">
                  <Icon className="h-5 w-5 shrink-0 text-gold-600 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <p className="font-medium text-charcoal-900">{title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-charcoal-500">{description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
