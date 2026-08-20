import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ServiceSearch } from "@/components/home/ServiceSearch";
import { bookHref } from "@/data/navigation";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-charcoal-900 min-h-[560px] sm:min-h-[640px] lg:min-h-[720px] flex items-center">
      <Image
        src="/banner-image.jpg"
        alt="Model with flowing, dimensional hair colour in a salon setting"
        fill
        sizes="100vw"
        priority
        className="object-cover object-[75%_center]"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(5,5,5,0.85) 0%, rgba(5,5,5,0.55) 42%, rgba(5,5,5,0.15) 65%, rgba(5,5,5,0) 100%)",
        }}
      />
      <Container className="relative py-14 sm:py-16 lg:py-20">
        <div className="max-w-2xl">
          <p className="eyebrow text-gold-400 mb-5">HSR Layout, Bengaluru</p>
          <h1 className="text-balance font-display text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] font-medium text-ivory-50">
            Luxury Hair, Skin &amp; Nail Salon in HSR Layout
          </h1>
          <p className="mt-6 max-w-lg text-base sm:text-lg leading-relaxed text-ivory-100/80">
            Personalised beauty and grooming for HSR&rsquo;s residents, professionals and
            special occasions — considered expertise, delivered in a calm, premium setting.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button href={bookHref} size="lg">
              Book an appointment
            </Button>
            <Button href="#browse-services" variant="ghost" size="lg">
              Explore services
            </Button>
          </div>
          <div className="mt-8">
            <ServiceSearch />
          </div>
        </div>
      </Container>
    </section>
  );
}
