"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { mainNav, secondaryNav, servicesMegaMenu, bookHref } from "@/data/navigation";
import { site } from "@/data/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [openSub, setOpenSub] = useState<string | null>(null);
  const [mobileSection, setMobileSection] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 bg-charcoal-900">
      <Container className="flex items-center justify-between py-2.5 gap-4">
        <Link href="/" className="shrink-0" aria-label={site.name}>
          <Image src="/logo.png" alt={site.name} width={602} height={424} className="h-14 sm:h-16 w-auto" priority />
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
          {mainNav.map((item) => (
            <div
              key={item.href}
              className="relative"
              onMouseEnter={() => setOpenSub(item.label)}
              onMouseLeave={() => setOpenSub(null)}
            >
              <Link
                href={item.href}
                className="flex items-center gap-1 px-3.5 py-2 text-sm font-medium text-ivory-100/80 hover:text-ivory-50 transition-colors"
              >
                {item.label}
                {item.menu && <ChevronDown className="h-3.5 w-3.5" strokeWidth={2} />}
              </Link>

              {item.menu === "mega" && openSub === item.label && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[720px]">
                  <div className="rounded-md border hairline bg-ivory-50 shadow-lg p-6 grid grid-cols-4 gap-6">
                    {servicesMegaMenu.map((col) => (
                      <div key={col.href}>
                        <Link
                          href={col.href}
                          className="text-xs font-semibold uppercase tracking-[0.12em] text-charcoal-900 hover:text-charcoal-600"
                        >
                          {col.label}
                        </Link>
                        <ul className="mt-3 space-y-2">
                          {col.items.map((sub) => (
                            <li key={sub.href}>
                              <Link href={sub.href} className="text-sm text-charcoal-500 hover:text-charcoal-900">
                                {sub.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <Link
                          href={col.href}
                          className="mt-3 inline-block text-xs font-medium text-charcoal-900 underline underline-offset-4 decoration-charcoal-300"
                        >
                          View all {col.label}
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {Array.isArray(item.menu) && openSub === item.label && (
                <div className="absolute left-0 top-full pt-2 w-64">
                  <div className="rounded-md border hairline bg-ivory-50 shadow-lg py-2">
                    {item.menu.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className="block px-4 py-2 text-sm text-charcoal-700 hover:bg-charcoal-900/5 hover:text-charcoal-900"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-5 shrink-0">
          <nav aria-label="Secondary" className="flex items-center gap-4">
            {secondaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-ivory-100/70 hover:text-ivory-50 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Button href={bookHref} variant="invert" size="md">
            Book Appointment
          </Button>
        </div>

        <button
          className="lg:hidden p-2 text-ivory-50"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>

      {open && (
        <div className="lg:hidden border-t hairline bg-ivory-50 max-h-[calc(100vh-5.5rem)] overflow-y-auto">
          <Container className="py-4 flex flex-col gap-1">
            {mainNav.map((item) => (
              <div key={item.href} className="border-b hairline last:border-b-0">
                <button
                  className="w-full flex items-center justify-between py-3 text-base font-medium text-charcoal-800"
                  onClick={() => setMobileSection((v) => (v === item.label ? null : item.label))}
                >
                  <Link href={item.href} onClick={(e) => item.menu && e.preventDefault()}>
                    {item.label}
                  </Link>
                  {item.menu && (
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${mobileSection === item.label ? "rotate-180" : ""}`}
                    />
                  )}
                </button>

                {item.menu === "mega" && mobileSection === item.label && (
                  <div className="pb-3 flex flex-col gap-4">
                    {servicesMegaMenu.map((col) => (
                      <div key={col.href} className="pl-3">
                        <Link
                          href={col.href}
                          onClick={() => setOpen(false)}
                          className="text-xs font-semibold uppercase tracking-[0.12em] text-charcoal-900"
                        >
                          {col.label}
                        </Link>
                        <div className="mt-2 flex flex-col gap-2">
                          {col.items.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              onClick={() => setOpen(false)}
                              className="text-sm text-charcoal-500"
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {Array.isArray(item.menu) && mobileSection === item.label && (
                  <div className="pb-3 pl-3 flex flex-col gap-2">
                    {item.menu.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={() => setOpen(false)}
                        className="text-sm text-charcoal-500 hover:text-charcoal-900"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {secondaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-3 text-base font-medium text-charcoal-800 border-b hairline last:border-b-0"
              >
                {item.label}
              </Link>
            ))}

            <Button href={bookHref} className="mt-4 w-full">
              Book Appointment
            </Button>
          </Container>
        </div>
      )}
    </header>
  );
}
