import Image from "next/image";
import { Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ClientStoryVideo } from "@/components/home/ClientStoryVideo";
import { testimonials } from "@/data/home-content";

const gallery = [
  { src: "/team-bride-celebrating-before-wedding.jpg", alt: "Bride and her team celebrating before the wedding" },
  { src: "/indian-bride-portrait.jpg", alt: "Bridal hair and makeup result" },
  { src: "/cosmetologist-applying-mask-face-client-beauty-salon.jpg", alt: "A facial treatment in progress" },
];

export function LoveWall() {
  return (
    <section className="py-16 sm:py-20 bg-ivory-100/50 border-y hairline">
      <Container>
        <SectionHeading eyebrow="Love Wall" title="Notes of appreciation" />
        <p className="text-xs italic text-charcoal-300 mt-3 max-w-2xl">
          Sample testimonials shown for layout purposes — to be replaced with verified Google
          reviews before launch.
        </p>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 90}>
              <figure className="rounded-sm border hairline bg-ivory-50 p-7 h-full">
                <Quote className="h-6 w-6 text-gold-500" strokeWidth={1.5} />
                <blockquote className="mt-4 text-sm leading-relaxed text-charcoal-700">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 text-sm">
                  <span className="font-medium text-charcoal-900">{t.name}</span>
                  <span className="text-charcoal-400"> — {t.context}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {gallery.map((img, i) => (
            <Reveal key={img.src} delay={i * 90} className="relative aspect-square rounded-sm overflow-hidden img-zoom">
              <Image src={img.src} alt={img.alt} fill sizes="(min-width: 640px) 25vw, 50vw" className="object-cover" />
            </Reveal>
          ))}
          <Reveal delay={gallery.length * 90} className="relative aspect-square rounded-sm overflow-hidden">
            <ClientStoryVideo className="absolute inset-0" />
          </Reveal>
        </div>

        <div className="mt-10 flex items-center gap-4">
          <Button
            href="https://www.google.com/maps/search/The+Velvet+Chair+Salon+HSR+Layout+Bengaluru"
            variant="secondary"
          >
            Read reviews on Google
          </Button>
        </div>
      </Container>
    </section>
  );
}
