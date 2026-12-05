"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type RevealProps = {
  children?: ReactNode;
  className?: string;
  /** Delay in ms, useful for staggering items in a list. */
  delay?: number;
  /** "fade-up"/"zoom-in" for content, "line-x"/"line-y" for decorative lines that draw in. */
  variant?: "fade-up" | "zoom-in" | "line-x" | "line-y";
};

/**
 * Animates its children into view the first time they scroll on screen.
 * The animation itself lives in globals.css and respects reduced-motion.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  variant = "fade-up",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal={variant}
      data-visible={visible ? "" : undefined}
      className={className}
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}
