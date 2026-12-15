"use client";

import { useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import Link, { useLinkStatus } from "next/link";
import type { PointerEvent } from "react";
import { createPortal } from "react-dom";
import { coursePath, type Language } from "@/lib/languages";
import Mascot from "./Mascot";
import PaperLoading from "./PaperLoading";

const MotionLink = m.create(Link);
const follow = { stiffness: 130, damping: 23, mass: 0.55 };

function CourseLinkLoading() {
  const { pending } = useLinkStatus();
  return pending ? createPortal(<PaperLoading fullScreen />, document.body) : null;
}

function usePaperPointer() {
  const reduceMotion = useReducedMotion();
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const x = useSpring(targetX, follow);
  const y = useSpring(targetY, follow);

  function move(event: PointerEvent<HTMLElement>) {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    targetX.set((event.clientX - left) / width - 0.5);
    targetY.set((event.clientY - top) / height - 0.5);
  }

  function reset() {
    targetX.set(0);
    targetY.set(0);
  }

  return { x, y, reduceMotion, pointerHandlers: { onPointerMove: move, onPointerLeave: reset, onPointerCancel: reset } };
}

export function AtlasHero() {
  const { x, y, reduceMotion, pointerHandlers } = usePaperPointer();
  const artX = useTransform(x, (value) => value * 30);
  const artY = useTransform(y, (value) => value * 20);
  const haloX = useTransform(x, (value) => value * -18);
  const haloY = useTransform(y, (value) => value * -12);
  const artRotation = useTransform(x, (value) => value * 2);

  return (
    <div className="atlas-hero" {...pointerHandlers}>
      <div className="atlas-copy">
        <h1>Mỗi ngôn ngữ, <em>một thế giới</em></h1>
        <p>Chọn một khóa học và bắt đầu theo nhịp của bạn.</p>
        <a className="btn atlas-cta" href="#chon-ngon-ngu">
          Xem các khóa học <span aria-hidden="true">↓</span>
        </a>
      </div>
      <div className="atlas-scene" aria-hidden="true">
        <m.div className="atlas-contours" style={{ x: haloX, y: haloY }} />
        <m.div className="atlas-scene-art" style={{ x: artX, y: artY, rotate: artRotation }}>
          <m.div
            initial={reduceMotion ? false : { y: 20, scale: 0.96 }}
            animate={{ y: 0, scale: 1 }}
            transition={{ ...follow, delay: 0.06 }}
          >
            <Image src="/atlas/atlas-papercraft.webp" alt="" width={1281} height={854} preload unoptimized />
          </m.div>
        </m.div>
      </div>
    </div>
  );
}

export function LanguageCard({ language, index }: { language: Language; index: number }) {
  const { x, y, reduceMotion, pointerHandlers } = usePaperPointer();
  const rotateX = useTransform(y, (value) => value * -10);
  const rotateY = useTransform(x, (value) => value * 13);
  const artX = useTransform(x, (value) => value * 15);
  const artY = useTransform(y, (value) => value * 10);

  return (
    <m.li
      className="atlas-slot"
      {...pointerHandlers}
      initial={reduceMotion ? false : { y: 14 }}
      animate={{ y: 0 }}
      transition={{ ...follow, delay: 0.08 + index * 0.07 }}
    >
      <MotionLink
        className="language-card"
        data-course={language.code}
        href={coursePath(language.code)}
        aria-labelledby={`atlas-course-${language.code}`}
        aria-describedby={`atlas-level-${language.code} atlas-description-${language.code}`}
        style={{ rotateX, rotateY }}
        whileHover={reduceMotion ? undefined : { y: -7 }}
        whileFocus={reduceMotion ? undefined : { y: -5 }}
        whileTap={reduceMotion ? undefined : { scale: 0.985 }}
        transition={follow}
      >
        <div className="atlas-card-art" aria-hidden="true">
          <m.div style={{ x: artX, y: artY }}>
            <Image src={`/atlas/${language.code}-papercraft.webp`} alt="" width={720} height={480} unoptimized />
          </m.div>
          <Mascot className="atlas-card-mascot" pose="celebrating" variant={language.code} />
        </div>
        <div className="atlas-card-copy">
          <div className="atlas-card-heading">
            <h3 id={`atlas-course-${language.code}`}>{language.name}</h3>
            <span className="tag" id={`atlas-level-${language.code}`}>{language.range}</span>
          </div>
          <p className="language-native" lang={language.locale}>{language.nativeName}</p>
          <p className="atlas-card-description" id={`atlas-description-${language.code}`}>{language.description}</p>
          <span className="atlas-card-action">
            Vào học <span aria-hidden="true">↗</span>
          </span>
        </div>
        <CourseLinkLoading />
      </MotionLink>
    </m.li>
  );
}
