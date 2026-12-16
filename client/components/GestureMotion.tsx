"use client";

import { animate } from "motion/react";
import { useEffect } from "react";

type Values = Record<string, number | string>;
type Child = { select: string; rest: Values; hover: Values };
type Rule = { select: string; rest?: Values; hover?: Values; press?: Values; children?: Child[] };

/**
 * Cử chỉ rê chuột / nhấn của các phần tử dùng class chung (.btn, thẻ, tab...) — một chỗ duy nhất thay cho `transition` trong CSS.
 * Quy tắc đầu tiên khớp phần tử gần nhất sẽ thắng. Nút 3D (.btn) dùng biến --toon-rise để bóng đổ co lại theo cú nhấn.
 */
const RULES: Rule[] = [
  { select: ".btn:not(:disabled)", rest: { y: 0, "--toon-rise": "3px" }, hover: { y: -1 }, press: { y: 2, "--toon-rise": "1px" } },
  { select: "a.exam-catalog-card", rest: { y: 0, scale: 1 }, hover: { y: -3 }, press: { scale: 0.975 }, children: [{ select: ".exam-catalog-go", rest: { x: 0 }, hover: { x: 2 } }] },
  { select: "a.card:not(.practice-card), button.card:not(.flash)", rest: { y: 0, scale: 1 }, hover: { y: -3 }, press: { scale: 0.975 } },
  { select: "a.practice-card, button.flash, .mobile-tabbar a, .atlas-card", rest: { scale: 1 }, press: { scale: 0.975 } },
  { select: ".ipa-sound-card", rest: { y: 0, rotate: 0, scale: 1 }, press: { y: 2, rotate: -2, scale: 0.98 } },
  { select: ".path-lesson", rest: { x: 0 }, hover: { x: 3 } },
  { select: ".info-back", rest: { x: 0 }, hover: { x: -2 } },
  { select: ".tabs a", children: [{ select: "img", rest: { y: 0 }, hover: { y: -2 } }] },
  { select: ".language-card", children: [{ select: ".atlas-card-action span svg", rest: { x: 0 }, hover: { x: 3 } }] },
];

const SELECTOR = RULES.map((rule) => rule.select).join(",");
const state = new WeakMap<Element, { hover: boolean; press: boolean }>();
const pressed = new Set<Element>();

const ruleOf = (element: Element) => RULES.find((rule) => element.matches(rule.select));

function apply(element: Element) {
  const rule = ruleOf(element);
  const now = state.get(element);
  if (!rule || !now) return;
  const own = { ...rule.rest, ...(now.hover ? rule.hover : {}), ...(now.press ? rule.press : {}) };
  if (Object.keys(own).length) animate(element, own, { duration: now.press ? 0.1 : 0.18, ease: "easeOut" });
  for (const child of rule.children ?? []) {
    const target = { ...child.rest, ...(now.hover ? child.hover : {}) };
    element.querySelectorAll(child.select).forEach((node) => animate(node, target, { duration: 0.18, ease: "easeOut" }));
  }
}

function update(element: Element, change: Partial<{ hover: boolean; press: boolean }>) {
  state.set(element, { hover: false, press: false, ...state.get(element), ...change });
  apply(element);
}

const target = (event: Event) => (event.target instanceof Element ? event.target.closest(SELECTOR) : null);
const stillInside = (element: Element, event: PointerEvent) => event.relatedTarget instanceof Node && element.contains(event.relatedTarget);

export default function GestureMotion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const over = (event: PointerEvent) => {
      const element = target(event);
      if (element && event.pointerType === "mouse" && !stillInside(element, event)) update(element, { hover: true });
    };
    const out = (event: PointerEvent) => {
      const element = target(event);
      if (!element || stillInside(element, event)) return;
      pressed.delete(element);
      update(element, { hover: false, press: false });
    };
    const down = (event: PointerEvent) => {
      const element = target(event);
      if (!element) return;
      pressed.add(element);
      update(element, { press: true });
    };
    const release = () => {
      pressed.forEach((element) => update(element, { press: false }));
      pressed.clear();
    };

    document.addEventListener("pointerover", over);
    document.addEventListener("pointerout", out);
    document.addEventListener("pointerdown", down);
    document.addEventListener("pointerup", release);
    document.addEventListener("pointercancel", release);
    return () => {
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerout", out);
      document.removeEventListener("pointerdown", down);
      document.removeEventListener("pointerup", release);
      document.removeEventListener("pointercancel", release);
    };
  }, []);

  return null;
}
