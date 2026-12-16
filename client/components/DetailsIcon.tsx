"use client";

import * as m from "motion/react-m";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** Biểu tượng xoay theo trạng thái mở/đóng của thẻ <details> chứa nó (dấu +, mũi tên chevron). */
export default function DetailsIcon({ rotate, className, children }: { rotate: number; className?: string; children?: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState<boolean>();

  useEffect(() => {
    const details = ref.current?.closest("details");
    if (!details) return;
    const sync = () => setOpen(details.open);
    sync();
    details.addEventListener("toggle", sync);
    return () => details.removeEventListener("toggle", sync);
  }, []);

  return (
    <m.span ref={ref} className={className} aria-hidden="true" initial={false} animate={{ rotate: open ? rotate : 0 }} transition={{ duration: 0.2, ease: "easeOut" }}>
      {children}
    </m.span>
  );
}
