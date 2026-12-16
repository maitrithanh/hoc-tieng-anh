import { getAccount } from "./account";
import { coursePath, type LanguageCode } from "./languages";
import { isFreshLearner } from "./onboarding";
import { readProgress, syncProgress } from "./store";

/** Máy này chưa có dấu vết học (chưa tính tài khoản). Chỉ gọi trong sự kiện/effect. */
export const looksFresh = (code: LanguageCode) => isFreshLearner(readProgress(code));

/** Đích khi vào khóa: người học mới thẳng tới /bat-dau, khỏi ghé trang chủ khóa rồi mới bị đẩy sang. Đã đăng nhập thì gộp tiến độ máy chủ trước. */
export async function entryPath(code: LanguageCode, signal?: AbortSignal) {
  if (looksFresh(code)) {
    try {
      if (await getAccount(signal)) await syncProgress(code, true);
    } catch {}
  }
  return coursePath(code, looksFresh(code) ? "/bat-dau" : "");
}
