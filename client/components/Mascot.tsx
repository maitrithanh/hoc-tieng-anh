"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import type { LanguageCode } from "@/lib/languages";
import { useCourse } from "./CourseContext";

export type MascotPose = "journey" | "reading" | "listening" | "exam" | "celebrating";

type Props = { pose: MascotPose; variant?: LanguageCode | "brand"; className?: string; eager?: boolean };

const MotionImage = m.create(Image);

export default function Mascot({ pose, variant, className, eager }: Props) {
  const { code } = useCourse();
  const mascot = variant ?? code;
  const localized = mascot === "ja" || mascot === "ko" || (mascot === "en" && pose === "journey");
  const assetDirectory = localized ? `/mascot/${mascot}` : "/mascot";
  const src = `${assetDirectory}/${pose}.webp`;
  const reduceMotion = useReducedMotion();
  const [width, height] = pose === "journey" ? [864, 576] : [480, 480];
  const lift = pose === "journey" ? 10 : 5;
  const movement = pose === "celebrating"
    ? { y: [0, -8, 0], rotate: [0, -4, 2, 0], scale: [1, 1.05, 1] }
    : { y: [0, -lift, 0], rotate: [0, -2, 0] };

  return (
    <MotionImage
      key={src}
      className={className}
      src={src}
      width={width}
      height={height}
      alt=""
      loading={eager ? "eager" : undefined}
      fetchPriority={eager ? "high" : undefined}
      initial={false}
      whileInView={reduceMotion ? undefined : movement}
      viewport={{ once: true, amount: 0.55 }}
      transition={{ type: "tween", duration: pose === "journey" ? 1.25 : 0.8, ease: "easeInOut" }}
      unoptimized
    />
  );
}
