import { mutate } from "swr";
import { ACCOUNT_SESSION_CHANGED } from "./account";

// Đăng nhập/đăng xuất đổi quyền xem nội dung: xóa cache SWR và tải lại mọi tài nguyên đang mở.
// Chỉ cần import tệp này một lần (đã có trong các hook dùng SWR).
if (typeof window !== "undefined") {
  window.addEventListener(ACCOUNT_SESSION_CHANGED, () => void mutate(() => true, undefined, { revalidate: true }));
}
