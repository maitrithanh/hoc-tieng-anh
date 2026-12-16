"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import type { CSSProperties } from "react";
import { shimmer } from "@/lib/motion";

/** Khối giữ chỗ nhấp nháy nhẹ; chỉ để trang trí nên ẩn với trình đọc màn hình. */
export function Skeleton({ className = "", style }: { className?: string; style?: CSSProperties }) {
  const still = useReducedMotion();
  return <m.span className={`skeleton ${className}`} style={style} aria-hidden="true" {...(still ? {} : shimmer)} />;
}
