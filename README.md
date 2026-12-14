# LênTrình – học tiếng Anh A1 → C2

| Thư mục | Nội dung |
| --- | --- |
| `client/` | Frontend Next.js (App Router) và TypeScript |
| `server/` | Backend Laravel 13 và PHP |

Frontend hiện đọc bài học từ `client/data/` và lưu hồ sơ, tiến độ trong `localStorage`. Hai dự án chạy độc lập.

## Frontend

Cần Node.js 22.18 trở lên. Chạy từ thư mục gốc của repo.

```sh
cd client
npm ci
npm run dev      # http://localhost:3000
```

Trong `client/`, chạy các lệnh sau để kiểm tra và chạy bản production.

```sh
npm test         # kiểm tra nội dung bài học và logic chấm
npm run lint
npm run build && npm start
```

Khi thêm bài học, thêm một mục vào `lessons` trong `client/data/<cấp>.ts` theo kiểu dữ liệu ở `client/lib/types.ts`, rồi chạy `npm test` trong `client/`.

## Backend

Cần PHP 8.3 trở lên và Composer. Mở terminal khác tại thư mục gốc của repo. Thiết lập lần đầu bằng các lệnh sau.

```sh
cd server
composer install
cp -n .env.example .env
php artisan key:generate
```

Chạy `php artisan serve` trong `server/`, rồi mở [trang kiểm tra Laravel](http://localhost:8000/up). Khi triển khai Laravel, đặt document root tại `server/public/`.
