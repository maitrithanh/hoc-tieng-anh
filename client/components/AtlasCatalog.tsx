"use client";

import { useLinkStatus } from "next/link";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import { ScreenSkeleton } from "./CourseSkeleton";
import { MotionH2 } from "./motion";

export function CourseLinkLoading() {
  const { pending } = useLinkStatus();
  return pending ? createPortal(<ScreenSkeleton />, document.body) : null;
}

export default function AtlasCatalog({ children }: { children: ReactNode }) {
  return (
    <section className="atlas-catalog" id="chon-ngon-ngu" aria-labelledby="atlas-catalog-title">
      <MotionH2 id="atlas-catalog-title" initial={{ opacity: 0.52, y: 13 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.38, ease: [0.2, 0.65, 0.25, 1] }}>Chọn ngôn ngữ</MotionH2>
      <ul className="atlas-grid" role="list">{children}</ul>
    </section>
  );
}
