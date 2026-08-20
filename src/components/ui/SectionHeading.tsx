import clsx from "clsx";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      className={clsx(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <p
          className={clsx(
            "eyebrow mb-3",
            tone === "light" && "text-gold-400"
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={clsx(
          "text-balance font-display text-3xl sm:text-4xl font-medium",
          tone === "dark" ? "text-charcoal-900" : "text-ivory-50"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={clsx(
            "mt-4 text-base sm:text-lg leading-relaxed",
            tone === "dark" ? "text-charcoal-500" : "text-ivory-100/80"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
