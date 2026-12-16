"use client";

import { useReducedMotion } from "motion/react";
import PaperIcon from "./PaperIcon";
import * as m from "motion/react-m";
import Link from "next/link";
import Mascot, { type MascotPose } from "./Mascot";

type Props = {
  tone: "vocab" | "listen" | "test";
  pose: MascotPose;
  title: string;
  text: string;
  action: string;
  href: string;
};

const MotionLink = m.create(Link);
const cardVariants = {
  rest: { y: 0, scale: 1 },
  active: { y: -5, scale: 1.015 },
  pressed: { y: -1, scale: 0.99 },
};
const arrowVariants = {
  rest: { x: 0 },
  active: { x: 5 },
  pressed: { x: 2 },
};

export default function PracticeCard({ tone, pose, title, text, action, href }: Props) {
  const reduceMotion = useReducedMotion();

  return (
    <MotionLink
      className="card practice-card"
      data-tone={tone}
      href={href}
      initial={false}
      animate="rest"
      whileHover={reduceMotion ? undefined : "active"}
      whileFocus={reduceMotion ? undefined : "active"}
      whileTap={reduceMotion ? undefined : "pressed"}
      variants={cardVariants}
    >
      <div className="practice-copy"><h3>{title}</h3><p>{text}</p></div>
      <Mascot pose={pose} />
      <span className="practice-action">
        {action} <m.span variants={arrowVariants}><PaperIcon name="arrow-right" size={16} /></m.span>
      </span>
    </MotionLink>
  );
}
