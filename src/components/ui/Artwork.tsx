import clsx from "clsx";
import { LucideIcon } from "lucide-react";

/**
 * Editorial "plate" used in place of real photography until the salon's
 * own interior, stylist and result photography is shot (see strategy doc,
 * §13 Required photography / §16 Phase 1 "Plan photography"). Rather than
 * fill the layout with generic stock imagery of someone else's salon, each
 * plate is an abstract, art-directed composition in the brand palette with
 * a line-art motif — honest about being a placeholder while still reading
 * as considered and premium.
 */

const tones = {
  aubergine: "from-aubergine-900 via-aubergine-700 to-aubergine-600",
  charcoal: "from-charcoal-900 via-charcoal-800 to-aubergine-900",
  ivory: "from-ivory-100 via-ivory-50 to-gold-100",
};

export function Artwork({
  icon: Icon,
  tone = "aubergine",
  ratio = "aspect-[4/5]",
  className,
  label,
}: {
  icon: LucideIcon;
  tone?: keyof typeof tones;
  ratio?: string;
  className?: string;
  label?: string;
}) {
  const isLight = tone === "ivory";
  return (
    <div
      className={clsx(
        "relative overflow-hidden rounded-[2px]",
        ratio,
        className
      )}
    >
      <div
        className={clsx(
          "absolute inset-0 bg-gradient-to-br",
          tones[tone]
        )}
      />
      <div
        className="absolute inset-0 opacity-[0.15] mix-blend-overlay"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, white 0%, transparent 45%), radial-gradient(circle at 80% 85%, white 0%, transparent 40%)",
        }}
      />
      <div className="absolute inset-3 border border-white/15" />
      <div className="absolute inset-0 flex items-center justify-center">
        <Icon
          strokeWidth={0.9}
          className={clsx(
            "h-16 w-16 sm:h-20 sm:w-20",
            isLight ? "text-aubergine-700/70" : "text-ivory-50/70"
          )}
        />
      </div>
      {label && (
        <span
          className={clsx(
            "absolute bottom-3 left-3 text-[10px] uppercase tracking-[0.18em]",
            isLight ? "text-aubergine-700/60" : "text-ivory-50/60"
          )}
        >
          {label}
        </span>
      )}
    </div>
  );
}
