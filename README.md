# LênTrình – học tiếng Anh A1 → C2

Next.js (App Router) + TypeScript. Tiến độ lưu trong `localStorage`, không cần máy chủ dữ liệu.

```sh
npm install
npm run dev      # http://localhost:3000
npm test         # kiểm tra nội dung bài học và logic chấm
npm run lint
npm run build && npm start
```

| Thư mục | Nội dung |
| --- | --- |
| `app/` | Các trang (mỗi thư mục là một đường dẫn) |
| `components/` | Thành phần giao diện; phần tương tác có `"use client"` |
| `data/` | Bài học từng cấp độ |
| `lib/` | Kiểu dữ liệu, lưu tiến độ, hàm chấm |

Thêm bài: thêm một mục vào `lessons` trong `data/<cấp>.ts` (định dạng xem `lib/types.ts`), rồi chạy `npm test`.
