"use client";

import { ReactNode, useEffect, useState } from "react";

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Subtle fade-up-on-scroll wrapper used across the site for a considered,
 * premium feel without pulling in an animation library. Fires once via
 * IntersectionObserver and honours prefers-reduced-motion (checked once at
 * mount, via lazy useState init — reduced-motion visitors simply start
 * visible and never touch the observer).
 *
 * Includes a 1.2s fallback timer that forces content visible regardless of
 * intersection state. Full-page screenshot/PDF tools and some crawlers
 * render the page at its natural height without ever moving the real
 * viewport, so IntersectionObserver's default root never intersects
 * far-below content — without this fallback, whole sections stay stuck at
 * opacity:0 for anything that doesn't scroll a live viewport.
 */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const [node, setNode] = useState<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(prefersReducedMotion);

  useEffect(() => {
    if (visible || !node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(node);
    const fallback = window.setTimeout(() => setVisible(true), 1200);
    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, [node, visible]);

  return (
    <div
      ref={setNode}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.75s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.75s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
        willChange: "opacity, transform",
      }}
    >
      {children}
    </div>
  );
}
