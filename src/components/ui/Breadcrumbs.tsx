import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs">
      <ol className="flex flex-wrap items-center gap-1.5 text-charcoal-400">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-1.5">
              {isLast ? (
                <span aria-current="page" className="text-charcoal-600 font-medium">
                  {item.name}
                </span>
              ) : (
                <Link href={item.path} className="hover:text-aubergine-800">
                  {item.name}
                </Link>
              )}
              {!isLast && <ChevronRight className="h-3 w-3" strokeWidth={2} />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
