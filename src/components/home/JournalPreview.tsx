import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { journalPreview } from "@/data/home-content";

export function JournalPreview() {
  return (
    <section className="py-16 sm:py-20 bg-ivory-100/50 border-y hairline">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <SectionHeading eyebrow="The Velvet Journal" title="Considered reading before your visit" />
          <Link
            href="/journal"
            className="text-sm font-medium text-aubergine-800 underline underline-offset-4 decoration-aubergine-800/30 hover:decoration-aubergine-800 whitespace-nowrap"
          >
            Visit the journal
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {journalPreview.map((post, i) => (
            <Reveal key={post.title} delay={i * 90}>
              <Link
                href={post.href}
                className="group flex flex-col justify-between rounded-sm border hairline bg-ivory-50 p-7 min-h-[200px] h-full hover:border-aubergine-700 transition-colors"
              >
                <div>
                  <span className="eyebrow">{post.cluster}</span>
                  <h3 className="mt-3 font-display text-lg leading-snug text-charcoal-900">
                    {post.title}
                  </h3>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-aubergine-800">
                  Read article <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
