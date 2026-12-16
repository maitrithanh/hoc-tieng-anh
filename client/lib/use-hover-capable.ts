"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(hover: hover) and (pointer: fine)";

function subscribe(listener: () => void) {
  const media = matchMedia(QUERY);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

/** Thiết bị có chuột (rê chuột được). Server và lần hydrate đầu luôn false. */
export const useHoverCapable = () => useSyncExternalStore(subscribe, () => matchMedia(QUERY).matches, () => false);
