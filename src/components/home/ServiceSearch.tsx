"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { allServices } from "@/data/services";

export function ServiceSearch() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return allServices
      .filter((s) => s.name.toLowerCase().includes(q) || s.searchIntent.toLowerCase().includes(q))
      .slice(0, 6);
  }, [query]);

  return (
    <div className="relative w-full max-w-md">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (results[0]) router.push(`/services/${results[0].slug}`);
        }}
        className="flex items-center gap-2 rounded-full border border-ivory-50/25 bg-ivory-50/5 backdrop-blur px-4 py-2.5"
      >
        <Search className="h-4 w-4 shrink-0 text-ivory-100/60" strokeWidth={1.75} />
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          placeholder="How can we help you today?"
          aria-label="Search services"
          className="w-full bg-transparent text-sm text-ivory-50 placeholder:text-ivory-100/50 outline-none"
        />
      </form>

      {open && results.length > 0 && (
        <ul className="absolute z-20 mt-2 w-full rounded-md border hairline bg-ivory-50 py-2 shadow-lift">
          {results.map((r) => (
            <li key={r.slug}>
              <Link
                href={`/services/${r.slug}`}
                className="block px-4 py-2 text-sm text-charcoal-800 hover:bg-ivory-100"
              >
                {r.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
