"use client";

import * as m from "motion/react-m";
import Link from "next/link";
import type { ReactNode } from "react";

const MotionLink = m.create(Link);
const brush = { rest: { opacity: 0, scaleX: 0.55 }, hover: { opacity: 1, scaleX: 1 } };

/** Liên kết điều hướng máy tính: nét cọ cong dưới chữ hiện khi rê chuột/focus, giữ nguyên ở mục đang chọn. */
export default function NavLink({ href, current, children }: { href: string; current: boolean; children: ReactNode }) {
  return (
    <MotionLink href={href} aria-current={current ? "page" : undefined} initial={current ? "hover" : "rest"} animate={current ? "hover" : "rest"} whileHover="hover" whileFocus="hover">
      {children}
      <m.span className="nav-brush" aria-hidden="true" variants={brush} transition={{ duration: 0.2, ease: "easeOut" }} />
    </MotionLink>
  );
}
