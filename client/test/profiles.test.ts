import assert from "node:assert/strict";
import { test } from "node:test";
import { createProfile, currentProgressKey, listProfiles, loadProgress, saveProgress, selectProfile } from "../lib/profiles.ts";
import type { Progress } from "../lib/store.ts";

function memoryStorage() {
  const entries = new Map<string, string>();
  return {
    get length() { return entries.size; },
    key: (index: number) => [...entries.keys()][index] ?? null,
    getItem: (key: string) => entries.get(key) ?? null,
    setItem: (key: string, value: string) => entries.set(key, value),
    removeItem: (key: string) => entries.delete(key),
  };
}

test("hồ sơ đầu tiên kế thừa tiến độ khách và mỗi hồ sơ lưu riêng", (t) => {
  for (const key of ["localStorage", "sessionStorage"]) {
    const original = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, { configurable: true, value: memoryStorage() });
    t.after(() => {
      if (original) Object.defineProperty(globalThis, key, original);
      else Reflect.deleteProperty(globalThis, key);
    });
  }

  const guest = currentProgressKey();
  const original: Progress = { done: { "a1-0": true }, tests: {}, known: {}, writing: {}, days: [] };
  saveProgress(guest, original);

  const first = createProfile("  Mai  ");
  selectProfile(first);
  assert.equal(currentProgressKey(), first);
  assert.deepEqual(loadProgress(first), original);
  assert.throws(() => createProfile("mai"), /Tên này đã có/);

  const second = createProfile("An");
  selectProfile(second);
  assert.deepEqual(loadProgress(second), {});
  saveProgress(second, { ...original, done: { "b1-0": true } });
  assert.deepEqual(loadProgress(first), original);
  assert.deepEqual(listProfiles().map((profile) => profile.name), ["An", "Mai"]);

  selectProfile(null);
  assert.equal(currentProgressKey(), guest);
  assert.deepEqual(loadProgress(guest), original);
  selectProfile(second);
  assert.deepEqual(loadProgress(currentProgressKey()).done, { "b1-0": true });
});
