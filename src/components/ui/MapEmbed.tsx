import clsx from "clsx";

/**
 * No-API-key Google Maps embed for the salon's real address (19th Main Rd,
 * Sector 3, HSR Layout, Bengaluru, Karnataka 560102).
 */
export function MapEmbed({ className }: { className?: string }) {
  return (
    <iframe
      src="https://www.google.com/maps?q=19th+Main+Rd,+Sector+3,+HSR+Layout,+Bengaluru,+Karnataka+560102&output=embed"
      className={clsx("h-full w-full", className)}
      style={{ border: 0 }}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      title="Velvet Chair Salon location — 19th Main Road, HSR Layout, Bengaluru"
    />
  );
}
