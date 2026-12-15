import type { Progress } from "./store";
import { LANGUAGES, type LanguageCode } from "./languages.ts";

const GUEST_KEY = "lentrinh";
const PREFIX = "lentrinh:profile:";
const ACTIVE_KEY = "lentrinh:active-profile";
export const PROFILE_NAME_LIMIT = 36;

type Profile = { key: string; name: string };
type ProfileData = { name: string; progress: Partial<Progress> };

function readProfile(key: string): ProfileData | undefined {
  if (!key.startsWith(PREFIX)) return;
  try {
    const data: Partial<ProfileData> | null = JSON.parse(localStorage.getItem(key) ?? "null");
    if (typeof data?.name === "string" && data.name.trim()) {
      return { name: data.name, progress: data.progress ?? {} };
    }
  } catch {
    // Hồ sơ cục bộ có thể bị hỏng hoặc bộ nhớ bị chặn.
  }
}

export function listProfiles(): Profile[] {
  const profiles: Profile[] = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key) continue;
      const data = readProfile(key);
      if (data) profiles.push({ key, name: data.name });
    }
  } catch {
    return profiles;
  }
  return profiles.sort((a, b) => a.name.localeCompare(b.name, "vi"));
}

export function currentProgressKey() {
  try {
    const key = sessionStorage.getItem(ACTIVE_KEY);
    if (key?.startsWith(PREFIX)) return key;
  } catch {
    // Chế độ khách vẫn dùng được khi bộ nhớ phiên bị chặn.
  }
  return GUEST_KEY;
}

export const progressStorageKey = (key: string, language: LanguageCode) =>
  language === "en" ? key : `lentrinh:course:${language}:${key}`;

export function loadProgress(key: string, language: LanguageCode = "en"): Partial<Progress> {
  if (language === "en" && key !== GUEST_KEY) return readProfile(key)?.progress ?? {};
  try {
    return JSON.parse(localStorage.getItem(progressStorageKey(key, language)) ?? "{}") ?? {};
  } catch {
    return {};
  }
}

export function saveProgress(key: string, progress: Progress, language: LanguageCode = "en") {
  if (key === GUEST_KEY || language !== "en") {
    localStorage.setItem(progressStorageKey(key, language), JSON.stringify(progress));
    return;
  }
  const profile = readProfile(key);
  if (!profile) throw new Error("Không tìm thấy hồ sơ.");
  localStorage.setItem(key, JSON.stringify({ name: profile.name, progress }));
}

export function selectProfile(key: string | null) {
  if (key === null) {
    sessionStorage.removeItem(ACTIVE_KEY);
    return;
  }
  if (!readProfile(key)) throw new Error("Không tìm thấy hồ sơ.");
  sessionStorage.setItem(ACTIVE_KEY, key);
}

export function createProfile(name: string) {
  const cleaned = name.trim().normalize("NFC");
  if (!cleaned || cleaned.length > PROFILE_NAME_LIMIT) throw new Error(`Nhập tên từ 1 đến ${PROFILE_NAME_LIMIT} ký tự.`);
  const profiles = listProfiles();
  if (profiles.some((profile) => profile.name.toLocaleLowerCase("vi") === cleaned.toLocaleLowerCase("vi"))) {
    throw new Error("Tên này đã có. Hãy chọn hồ sơ trong danh sách.");
  }

  const id = Array.from(crypto.getRandomValues(new Uint8Array(12)), (byte) => byte.toString(16).padStart(2, "0")).join("");
  const key = `${PREFIX}${id}`;
  const progress = profiles.length === 0 ? loadProgress(GUEST_KEY) : {};
  if (profiles.length === 0) {
    const inherited = LANGUAGES.filter(({ code }) => code !== "en")
      .map(({ code }) => [progressStorageKey(key, code), loadProgress(GUEST_KEY, code)] as const);
    try {
      for (const [courseKey, courseProgress] of inherited) {
        if (Object.keys(courseProgress).length) localStorage.setItem(courseKey, JSON.stringify(courseProgress));
      }
      localStorage.setItem(key, JSON.stringify({ name: cleaned, progress }));
    } catch (error) {
      for (const [courseKey] of inherited) localStorage.removeItem(courseKey);
      throw error;
    }
    return key;
  }
  localStorage.setItem(key, JSON.stringify({ name: cleaned, progress }));
  return key;
}
