/**
 * Renders one or more JSON-LD graphs. Pass plain objects built from
 * src/lib/schema.ts — never hand-write schema that doesn't reflect what's
 * actually visible on the page (per the strategy doc §10).
 */
export function JsonLd({ data }: { data: object | object[] }) {
  const items = Array.isArray(data) ? data : [data];
  return (
    <>
      {items.map((item, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}
    </>
  );
}
