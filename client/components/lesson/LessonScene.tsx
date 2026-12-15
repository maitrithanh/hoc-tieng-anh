"use client";

import Image from "next/image";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import Mascot, { type MascotPose } from "@/components/Mascot";

export default function LessonScene({ src, pose }: { src: string; pose: MascotPose }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="lesson-scene" aria-hidden="true">
      <div className="lesson-scene-glow" />
      <span className="lesson-scene-star" />
      <span className="lesson-scene-star" />
      <m.div
        className="lesson-scene-picture"
        initial={false}
        animate={reduceMotion ? undefined : { y: [0, -7, 0], rotateY: [0, -11, 0], rotateZ: [0, -3, 0] }}
        transition={{ type: "tween", duration: 0.7, ease: "easeOut" }}
      >
        <Image src={src} alt="" width={640} height={480} loading="eager" unoptimized />
      </m.div>
      <Mascot className="lesson-scene-mascot" pose={pose} />
    </div>
  );
}
