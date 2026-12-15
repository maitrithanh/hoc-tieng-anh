"use client";

import { useLinkStatus } from "next/link";
import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import PaperLoading from "./PaperLoading";

export function CourseLinkLoading() {
  const { pending } = useLinkStatus();
  return pending ? createPortal(<PaperLoading fullScreen />, document.body) : null;
}

export default function AtlasCatalog({ children }: { children: ReactNode }) {
  const catalog = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = catalog.current;
    if (!section || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      section.dataset.visible = "true";
      observer.disconnect();
    }, { threshold: 0.12 });

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="atlas-catalog" id="chon-ngon-ngu" aria-labelledby="atlas-catalog-title" ref={catalog}>
      <h2 id="atlas-catalog-title">Chọn ngôn ngữ</h2>
      <ul className="atlas-grid" role="list">{children}</ul>
    </section>
  );
}
