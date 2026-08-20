import { Phone, MessageCircle, MapPin, CalendarCheck } from "lucide-react";
import { site, whatsappLink } from "@/data/site";
import { bookHref } from "@/data/navigation";

const items = [
  { label: "Call", icon: Phone, href: site.phoneHref },
  {
    label: "WhatsApp",
    icon: MessageCircle,
    href: whatsappLink("Hi Velvet Chair, I'd like to book an appointment."),
  },
  { label: "Directions", icon: MapPin, href: site.mapsDirectionsUrl },
  { label: "Book", icon: CalendarCheck, href: bookHref },
];

export function MobileBottomBar() {
  return (
    <nav
      aria-label="Quick actions"
      className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-charcoal-900/95 backdrop-blur pb-[env(safe-area-inset-bottom)]"
    >
      <ul className="grid grid-cols-4">
        {items.map(({ label, icon: Icon, href }) => (
          <li key={label}>
            <a
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="flex flex-col items-center gap-1 py-2.5 text-ivory-100/70 active:text-ivory-50"
            >
              <Icon className="h-5 w-5" strokeWidth={1.75} />
              <span className="text-[11px] font-medium">{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
