"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, LucideIcon, Scissors, Sparkles, Gem, Brush, Crown } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Artwork } from "@/components/ui/Artwork";
import { getServicesByCategory, ServiceCategory } from "@/data/services";
import { bridalTierDetails } from "@/data/bridal";

type TabKey = ServiceCategory | "bridal";

const tabs: { key: TabKey; label: string; icon: LucideIcon }[] = [
  { key: "hair", label: "Hair", icon: Scissors },
  { key: "skin-beauty", label: "Skin & Beauty", icon: Sparkles },
  { key: "nails", label: "Nails", icon: Gem },
  { key: "men", label: "Men", icon: Brush },
  { key: "bridal", label: "Bridal", icon: Crown },
];

const bridalImages = ["/indian-bride-portrait.jpg", "/team-bride-celebrating-before-wedding.jpg"];

function cardsFor(tab: TabKey) {
  if (tab === "bridal") {
    return bridalTierDetails.map((t, i) => ({
      name: `${t.name} Bridal Package`,
      href: `/bridal/${t.slug}`,
      caption: t.price,
      image: bridalImages[i % bridalImages.length],
    }));
  }
  return getServicesByCategory(tab)
    .slice(0, 8)
    .map((s) => ({ name: s.name, href: `/services/${s.slug}`, caption: s.quickFacts.duration, image: s.heroImage }));
}

export function ServiceCategoryBrowser() {
  const [active, setActive] = useState<TabKey>("hair");
  const activeTab = tabs.find((t) => t.key === active)!;
  const cards = cardsFor(active);

  return (
    <section id="browse-services" className="py-14 sm:py-16 border-b hairline scroll-mt-20">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-8">
          <div>
            <p className="eyebrow mb-3">Browse services</p>
            <h2 className="font-display text-2xl sm:text-3xl text-charcoal-900">
              Explore our full range of treatments
            </h2>
          </div>
        </div>

        <div role="tablist" aria-label="Service categories" className="flex flex-wrap gap-2 border-b hairline pb-4 mb-8">
          {tabs.map((tab) => {
            const isActive = tab.key === active;
            return (
              <button
                key={tab.key}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(tab.key)}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-charcoal-900 text-ivory-50"
                    : "bg-ivory-100 text-charcoal-600 hover:bg-ivory-200"
                }`}
              >
                <tab.icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex gap-4 overflow-x-auto pb-2 -mx-5 px-5 sm:mx-0 sm:px-0 snap-x snap-mandatory">
          {cards.map((card) => (
            <Link key={card.href} href={card.href} className="group shrink-0 w-[220px] snap-start">
              <div className="relative aspect-[4/5] rounded-sm overflow-hidden mb-3 img-zoom">
                {card.image ? (
                  <Image
                    src={card.image}
                    alt={card.name}
                    fill
                    sizes="220px"
                    className="object-cover"
                  />
                ) : (
                  <Artwork icon={activeTab.icon} tone="aubergine" ratio="aspect-[4/5]" />
                )}
              </div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-medium text-sm text-charcoal-900 leading-snug">{card.name}</p>
                  <p className="text-xs text-charcoal-400 mt-0.5">{card.caption}</p>
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 mt-1 text-charcoal-300 group-hover:text-charcoal-900 transition-colors" />
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8">
          <Link
            href={active === "bridal" ? "/bridal-salon-packages-bangalore" : `/${active}`}
            className="text-sm font-medium text-charcoal-900 underline underline-offset-4 decoration-charcoal-300 hover:decoration-charcoal-900"
          >
            View all {activeTab.label.toLowerCase()} services
          </Link>
        </div>
      </Container>
    </section>
  );
}
