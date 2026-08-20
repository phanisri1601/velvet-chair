import { UserRoundCheck, ShieldCheck, MessagesSquare, MapPinned, ReceiptText } from "lucide-react";
import { Container } from "@/components/ui/Container";

const items = [
  { label: "Professional stylists", icon: UserRoundCheck },
  { label: "Premium products", icon: ShieldCheck },
  { label: "Personalised consultations", icon: MessagesSquare },
  { label: "Convenient HSR location", icon: MapPinned },
  { label: "Transparent service menu", icon: ReceiptText },
];

export function TrustStrip() {
  return (
    <section className="border-b hairline bg-ivory-50">
      <Container className="py-8 sm:py-10">
        <ul className="grid grid-cols-2 sm:grid-cols-5 gap-6 sm:gap-4">
          {items.map(({ label, icon: Icon }) => (
            <li key={label} className="flex flex-col items-center text-center gap-2.5">
              <Icon className="h-5 w-5 text-gold-600" strokeWidth={1.75} />
              <span className="text-xs sm:text-sm font-medium text-charcoal-700 leading-snug">
                {label}
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
