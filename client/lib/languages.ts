export const LANGUAGES = [
  {
    code: "en", locale: "en-US", name: "Tiếng Anh", nativeName: "English",
    range: "A1–C2", description: "Từ giới thiệu bản thân đến viết và tranh luận.",
    theme: "Vườn đọc sách", placement: true,
  },
  {
    code: "ja", locale: "ja-JP", name: "Tiếng Nhật", nativeName: "日本語",
    range: "Nhập môn", description: "Chào hỏi, giới thiệu bản thân và gọi đồ uống.",
    theme: "Phố gỗ Kyoto", placement: false,
  },
  {
    code: "ko", locale: "ko-KR", name: "Tiếng Hàn", nativeName: "한국어",
    range: "Nhập môn", description: "Chào hỏi lịch sự và gọi món trong quán.",
    theme: "Sân nhà hanok", placement: false,
  },
] as const;

export type Language = (typeof LANGUAGES)[number];
export type LanguageCode = Language["code"];

export const findLanguage = (code: string) => LANGUAGES.find((language) => language.code === code);
export const coursePath = (code: LanguageCode, path = "") => `/hoc/${code}${path}`;
export const levelLabel = (id: string) => id === "nhap-mon" ? "Nhập môn" : id.toUpperCase();
export const languageNameInSentence = (name: Language["name"]) => name[0].toLowerCase() + name.slice(1);
