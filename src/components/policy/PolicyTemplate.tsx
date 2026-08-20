import { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export function PolicyTemplate({
  title,
  updated,
  path,
  children,
}: {
  title: string;
  updated: string;
  path: string;
  children: ReactNode;
}) {
  return (
    <>
      <section className="bg-charcoal-900">
        <Container className="py-10 sm:py-14">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: title, path }]} />
          <div className="mt-6 max-w-2xl">
            <h1 className="font-display text-3xl sm:text-4xl font-medium text-ivory-50 text-balance">{title}</h1>
            <p className="mt-3 text-xs text-ivory-100/50">Last updated {updated}</p>
          </div>
        </Container>
      </section>
      <Container className="py-14 sm:py-16 max-w-2xl prose-content">
        <div className="space-y-6 text-sm leading-relaxed text-charcoal-600">{children}</div>
      </Container>
    </>
  );
}
