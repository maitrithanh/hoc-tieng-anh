"use client";

// Bản client của các phần tử Motion, để Server Component (trang chọn ngôn ngữ...) dùng được.
// Truyền thuộc tính từ lib/motion.ts (dữ liệu thuần, serialize được).
import Image from "next/image";
import Link from "next/link";
import * as m from "motion/react-m";

export const MotionDiv = m.div;
export const MotionH1 = m.h1;
export const MotionH2 = m.h2;
export const MotionP = m.p;
export const MotionA = m.a;
export const MotionLi = m.li;
export const MotionLink = m.create(Link);
export const MotionImage = m.create(Image);
