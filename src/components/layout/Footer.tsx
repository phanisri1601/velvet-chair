import Link from "next/link";
import Image from "next/image";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { site, whatsappLink } from "@/data/site";

const quickLinks = [
  { label: "Hair", href: "/hair" },
  { label: "Skin & Beauty", href: "/skin-beauty" },
  { label: "Nails", href: "/nails" },
  { label: "Men", href: "/men" },
  { label: "Bridal", href: "/bridal-salon-packages-bangalore" },
];

const columns = [
  {
    heading: "Services",
    links: [
      { label: "Hair", href: "/hair" },
      { label: "Skin & Beauty", href: "/skin-beauty" },
      { label: "Nails", href: "/nails" },
      { label: "Men's Grooming", href: "/men" },
      { label: "Bridal", href: "/bridal-salon-packages-bangalore" },
    ],
  },
  {
    heading: "Salon",
    links: [
      { label: "About", href: "/about" },
      { label: "The Velvet Journal", href: "/journal" },
      { label: "Packages & Offers", href: "/offers" },
      { label: "HSR Layout Location", href: "/salon-hsr-layout-bangalore" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Policies",
    links: [
      { label: "Booking & Cancellation", href: "/policies/booking-cancellation" },
      { label: "Privacy Policy", href: "/policies/privacy" },
      { label: "Terms of Service", href: "/policies/terms" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-charcoal-900 text-ivory-100">
      <Container className="py-14 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" aria-label={site.name}>
              <Image src="/logo.png" alt={site.name} width={602} height={424} className="h-20 w-auto" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory-100/70">
              {site.tagline}
            </p>
            <div className="mt-6 space-y-2 text-sm text-ivory-100/80">
              <p className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-gold-400" />
                <span>
                  {site.address.line1}, {site.address.line2}, {site.address.city} – {site.address.pin}
                </span>
              </p>
              <a href={site.phoneHref} className="flex items-center gap-2 hover:text-gold-400">
                <Phone className="h-4 w-4 text-gold-400" /> {site.phoneDisplay}
              </a>
              <a
                href={whatsappLink("Hi Velvet Chair, I have a question.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-gold-400"
              >
                <MessageCircle className="h-4 w-4 text-gold-400" /> WhatsApp us
              </a>
            </div>
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Velvet Chair on Instagram"
              className="mt-6 inline-flex items-center gap-2 text-sm text-ivory-100/70 hover:text-gold-400"
            >
              <InstagramIcon className="h-4 w-4" /> @the_velvet_chair_26
            </a>
          </div>

          {columns.map((col) => (
            <div key={col.heading}>
              <h3 className="eyebrow text-gold-400/90">{col.heading}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-ivory-100/75 hover:text-ivory-50">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 border-t border-ivory-100/10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-xs text-ivory-100/50">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
            {quickLinks.map((item) => (
              <Link key={item.href} href={item.href} className="text-xs text-ivory-100/50 hover:text-ivory-50">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  );
}
