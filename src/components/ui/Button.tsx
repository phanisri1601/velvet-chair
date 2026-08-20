import Link from "next/link";
import { ReactNode } from "react";
import clsx from "clsx";

type Variant = "primary" | "secondary" | "ghost" | "whatsapp" | "invert";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-sans font-medium tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none rounded-full";

// Each variant sets its own bg/text/border together so Tailwind's CSS
// source order can never leave a later className fighting an earlier one
// (a plain string-concat override does NOT reliably win against a variant
// class here, since precedence follows generated CSS order, not class
// order in the DOM attribute).
const variants: Record<Variant, string> = {
  primary:
    "bg-aubergine-800 text-ivory-50 hover:bg-aubergine-700 border border-aubergine-800",
  secondary:
    "bg-transparent text-aubergine-900 border border-aubergine-900/30 hover:border-aubergine-900 hover:bg-aubergine-900/5",
  ghost:
    "bg-transparent text-ivory-50 border border-ivory-50/40 hover:bg-ivory-50/10",
  whatsapp:
    "bg-[#25D366] text-charcoal-900 hover:brightness-95 border border-[#25D366]",
  /** Solid light pill for use on dark sections, e.g. beside a `ghost` button. */
  invert:
    "bg-ivory-50 text-charcoal-900 hover:bg-ivory-100 border border-ivory-50",
};

const sizes: Record<Size, string> = {
  md: "text-sm px-5 py-2.5",
  lg: "text-base px-7 py-3.5",
};

export function Button({
  children,
  href,
  onClick,
  type = "button",
  variant = "primary",
  size = "md",
  className,
  ariaLabel,
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: Variant;
  size?: Size;
  className?: string;
  ariaLabel?: string;
}) {
  const classes = clsx(base, variants[variant], sizes[size], className);

  if (href) {
    const isExternal = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("https://wa.me");
    return (
      <Link
        href={href}
        className={classes}
        aria-label={ariaLabel}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
      >
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} aria-label={ariaLabel}>
      {children}
    </button>
  );
}
