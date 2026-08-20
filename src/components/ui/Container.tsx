import { ReactNode } from "react";
import clsx from "clsx";

export function Container({
  children,
  className,
  narrow = false,
}: {
  children: ReactNode;
  className?: string;
  narrow?: boolean;
}) {
  return (
    <div
      className={clsx(
        "mx-auto w-full px-5 sm:px-8 lg:px-12",
        narrow ? "max-w-3xl" : "max-w-8xl",
        className
      )}
    >
      {children}
    </div>
  );
}
