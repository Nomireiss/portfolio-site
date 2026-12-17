"use client";

import { useEffect, useRef } from "react";

type Props = {
  as?: "section" | "div" | "header" | "figure";
  className?: string;
  style?: React.CSSProperties;
  id?: string;
  children: React.ReactNode;
};

/** Fades and lifts 8px the first time it scrolls into view. Once only. Off under reduced motion (CSS). */
export default function Reveal({ as: Tag = "section", className = "", style, id, children }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} id={id} className={`reveal ${className}`} style={style}>
      {children}
    </Tag>
  );
}
