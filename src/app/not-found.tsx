import Link from "next/link";
import { CalendarCheck, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { categoryMeta } from "@/data/services";
import { whatsappLink } from "@/data/site";

export default function NotFound() {
  return (
    <section className="bg-charcoal-900 min-h-[70vh] flex items-center">
      <Container className="py-20 text-center max-w-xl mx-auto">
        <p className="eyebrow text-gold-400 mb-4">404</p>
        <h1 className="font-display text-3xl sm:text-4xl font-medium text-ivory-50">
          We couldn&rsquo;t find that page
        </h1>
        <p className="mt-4 text-base text-ivory-100/75 leading-relaxed">
          The page you&rsquo;re looking for may have moved. Try one of our service categories below, or
          go back home.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {Object.values(categoryMeta).map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="rounded-full border border-ivory-50/25 px-4 py-2 text-sm text-ivory-100/85 hover:bg-ivory-50/10"
            >
              {c.label}
            </Link>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/">Back to home</Button>
          <Button href="/book" variant="ghost">
            <CalendarCheck className="h-4 w-4" /> Book an appointment
          </Button>
          <Button href={whatsappLink("Hi Velvet Chair, I couldn't find what I was looking for on the site.")} variant="whatsapp">
            <MessageCircle className="h-4 w-4" /> WhatsApp us
          </Button>
        </div>
      </Container>
    </section>
  );
}
