"use client";

import { domAnimation, LazyMotion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import DialogMotion from "./DialogMotion";
import GestureMotion from "./GestureMotion";

export default function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ type: "spring", stiffness: 340, damping: 28 }}>
      <LazyMotion features={domAnimation} strict>
        {children}
        <DialogMotion />
        <GestureMotion />
      </LazyMotion>
    </MotionConfig>
  );
}
