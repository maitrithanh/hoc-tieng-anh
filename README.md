<h1 align="center">
  <img src="client/public/brand/lentrinh-logo-transparent.webp" width="540" alt="LênTrình với mascot chim én có đôi cánh hình trang sách" />
</h1>

<p align="center"><strong>Học ngoại ngữ, vững từng bước.</strong></p>

<p align="center">
  <img src="client/public/art/journey.webp" width="480" alt="Bạn nhỏ mang sách bước lên những bậc thang từ một cuốn sách mở" />
</p>

<p align="center">
  <strong>Tiếng Anh A1–C2</strong> · <strong>Tiếng Nhật nhập môn</strong> · <strong>Tiếng Hàn nhập môn</strong>
</p>

<p align="center">
  <a href="#tính-năng">Tính năng</a> ·
  <a href="#lộ-trình-a1c2">Lộ trình</a> ·
  <a href="#chạy-trên-máy">Chạy trên máy</a> ·
  <a href="RELEASE_NOTES.md">Ghi chú phát hành</a> ·
  <a href="#cấu-trúc-dự-án">Mã nguồn</a>
</p>

LênTrình là ứng dụng tự học ngoại ngữ có giải thích bằng tiếng Việt. Chọn khóa Anh, Nhật hoặc Hàn ở trang đầu để mở lộ trình, bài luyện và giao diện riêng của khóa đó. Khóa Anh có 24 bài từ A1 đến C2. Khóa Nhật và Hàn có 4 bài nhập môn mỗi khóa. Cả ba khóa có bài thực hành theo tình huống và phần luyện nhanh ở đầu mỗi bài.

## Tính năng

| | Bạn có thể làm gì? |
| :--- | :--- |
| <img src="client/public/icons/roadmap.webp" width="32" alt="" /> **Học hôm nay** | Xem gợi ý bài học hoặc bài thi tiếp theo, học một từ mới và theo dõi nhịp học trong 7 ngày gần nhất. |
| <img src="client/public/icons/listen.webp" width="32" alt="" /> **Luyện bốn kỹ năng** | Nghe hội thoại và chép chính tả, đọc theo mẫu qua micro, làm bài đọc hiểu, dịch câu và viết đoạn văn có bài mẫu. |
| <img src="client/public/icons/vocab.webp" width="32" alt="" /> **Ôn từ vựng và ngữ pháp** | Tra phiên âm hoặc cách đọc Latin, nghe phát âm, lật flashcard và đánh dấu từ đã thuộc. |
| <img src="client/public/icons/test.webp" width="32" alt="" /> **Kiểm tra trình độ** | Làm bài kiểm tra cuối bài và cuối cấp độ. Tiếng Anh có thêm bài xếp lớp **24 câu / 12 phút**. |
| <img src="client/public/icons/speak.webp" width="32" alt="" /> **Luyện IPA tiếng Anh** | Tra bảng âm Anh-Anh, nghe và phân biệt cặp âm dễ nhầm, rồi làm bài đọc phiên âm. |
| <img src="client/public/icons/streak.webp" width="32" alt="" /> **Mục tiêu và chuỗi ngày học** | Chọn số ngày học mỗi tuần, theo dõi chuỗi hiện tại và mở huy hiệu ở mốc 3, 7, 14 và 30 ngày liên tiếp. |
| <img src="client/public/icons/progress.webp" width="32" alt="" /> **Theo dõi tiến độ** | Xem bài đã hoàn thành, điểm thi cao nhất và huy hiệu theo từng hồ sơ và ngôn ngữ trên trình duyệt. |

> Luyện nói cần quyền dùng micro và trình duyệt hỗ trợ nhận dạng giọng nói cho ngôn ngữ đang học. Hồ sơ, bài viết và tiến độ từng khóa được lưu trong `localStorage` của trình duyệt bạn đang dùng.

## Lộ trình A1–C2

| Cấp độ | Chủ đề tiêu biểu |
| :--- | :--- |
| **A1** · Người mới bắt đầu | Chào hỏi, giới thiệu bản thân, gia đình và sinh hoạt hằng ngày |
| **A2** · Sơ cấp | Kể chuyện cuối tuần, mua sắm và nói về dự định |
| **B1** · Trung cấp | Kể về trải nghiệm, dùng câu điều kiện và nói về công việc |
| **B2** · Trung cao cấp | Thuật lại lời nói, diễn đạt sự tiếc nuối và lập luận |
| **C1** · Cao cấp | Đảo ngữ, phỏng đoán và nhấn mạnh thông tin bằng câu chẻ |
| **C2** · Thành thạo | Hàm ý, thành ngữ, kết hợp từ và văn phong trang trọng |

## Chạy trên máy

```bash
git clone https://github.com/maitrithanh/hoc-tieng-anh.git
cd hoc-tieng-anh
```

### Web học ngoại ngữ

Cần **Node.js 22.18 trở lên** và npm. Khởi động Laravel và nhập kho nội dung trước khi mở khóa học. Next.js đọc lộ trình công khai từ `API_INTERNAL_URL`, mặc định là `http://127.0.0.1:8000`. Trình duyệt dùng `NEXT_PUBLIC_API_URL` để gọi các API học và tài khoản.

```bash
cd client
npm ci
npm run dev
```

Mở trang chọn ngôn ngữ hoặc truy cập thẳng một khóa. [Trang chọn](http://localhost:3000) · [Tiếng Anh](http://localhost:3000/hoc/en) · [Tiếng Nhật](http://localhost:3000/hoc/ja) · [Tiếng Hàn](http://localhost:3000/hoc/ko)

| Lệnh trong `client/` | Công dụng |
| :--- | :--- |
| `npm test` | Kiểm tra nội dung bài học, logic chấm điểm, hồ sơ và tiến độ |
| `npm run lint` | Kiểm tra mã nguồn bằng ESLint |
| `npm run build && npm start` | Tạo và chạy bản production của Next.js |

### Backend Laravel

Cần **PHP 8.3 trở lên**, extension **PDO MySQL**, **Composer 2** và MySQL đang chạy trên máy. Tạo database `lentrinh` và điền thông tin tài khoản có quyền trên database này vào nhóm `DB_*` trong `server/.env` trước khi chạy migration. Cấu hình mẫu dùng `127.0.0.1:3306`. [Cấu hình MySQL trong Laravel](https://laravel.com/docs/13.x/installation#databases-and-migrations)

```bash
cd server
composer install
[ -f .env ] || cp .env.example .env
if grep -qx 'APP_KEY=' .env; then
  php artisan key:generate
fi
```

Sau khi cập nhật thông tin kết nối trong `.env`, chạy các lệnh sau trong thư mục `server/`.

```bash
php artisan migrate
php artisan serve
```

Kiểm tra Laravel tại [localhost:8000/up](http://localhost:8000/up). Khi triển khai qua HTTPS, đặt thư mục gốc của máy chủ web tại `server/public/` và bật `SESSION_SECURE_COOKIE=true`. [Thư mục public](server/public/)

#### Seed danh mục khóa học

Tệp `server/storage/app/private/course-catalog.json` trong workspace chứa đủ 32 bài Anh, Nhật, Hàn và bộ IPA. Khi triển khai, chuyển tệp này qua kênh riêng vào `server/storage/app/private/` của máy chủ, hoặc trỏ `COURSE_CATALOG_PATH` tới đường dẫn tuyệt đối của tệp được mount riêng. Cấp quyền đọc cho người dùng chạy Artisan. Kho dữ liệu được Git bỏ qua để giữ nội dung khóa học riêng.

Chạy từ thư mục `server/` trên môi trường đã cấu hình MySQL. `--force` dùng cho lệnh triển khai không có lời nhắc xác nhận. [Laravel Database Seeding](https://laravel.com/docs/13.x/seeding#running-seeders)

```bash
php artisan migrate --force
php artisan db:seed --class=CourseCatalogSeeder --force
```

`php artisan db:seed` cũng gọi cùng seeder. Khi chạy lại, seeder cập nhật nội dung theo mã khóa, cấp độ và bài học trong cùng một transaction. Mã bản ghi, đăng ký khóa và tiến độ đã lưu được giữ lại. Dùng `php artisan courses:import /duong-dan/rieng/course-catalog.json` để nhập từ một bản JSON cụ thể.

`GET /api/courses` trả danh sách khóa. `GET /api/courses/{course}/outline` trả lộ trình và đánh dấu bài học thử. Khách có thể mở bài đầu tiên của mỗi khóa. Các bài còn lại, kho từ vựng, IPA và đề thi yêu cầu phiên đăng nhập. Các bộ đề trắc nghiệm chỉ trả câu hỏi cùng các lựa chọn khi bắt đầu, Laravel chấm và trả lời giải sau khi nộp. [Migration khóa học](server/database/migrations/2026_12_15_010000_create_language_courses.php)

Giữ nguyên `slug` của bài khi đổi tiêu đề hoặc sắp xếp lộ trình. `position` quyết định thứ tự hiển thị, còn `slug` giữ URL và khóa tiến độ ổn định. Tiến độ học hiện lưu trong trình duyệt.

#### API tài khoản

| Endpoint | Kết quả |
| :--- | :--- |
| `GET /sanctum/csrf-cookie` | Khởi tạo cookie CSRF |
| `POST /api/auth/register` | Tạo tài khoản và đăng nhập. Gửi `name`, `email`, `password` và `password_confirmation`. Dùng `multipart/form-data` nếu gửi thêm ảnh `avatar` |
| `POST /api/auth/login` | Đăng nhập bằng `email` và `password` |
| `GET /api/auth/me` | Lấy thông tin tài khoản đang đăng nhập |
| `POST /api/auth/logout` | Kết thúc phiên đăng nhập |
| `GET /api/admin/users` | Lấy danh sách tài khoản có phân trang. Yêu cầu quyền `admin` |

Khi gọi từ frontend, gửi `Accept: application/json` và dùng `credentials: "include"`. Gọi endpoint CSRF trước khi đăng nhập hoặc đăng ký. Với mỗi request `POST`, đọc cookie `XSRF-TOKEN`, giải mã URL rồi gửi giá trị đó trong header `X-XSRF-TOKEN`. Dùng cùng hostname cho frontend và backend khi chạy local. Cập nhật `FRONTEND_URL` và `SANCTUM_STATEFUL_DOMAINS` trong `.env` khi đổi địa chỉ. [Laravel Sanctum](https://laravel.com/docs/13.x/sanctum)

Mục **Tài khoản** trong khóa học có nút đăng ký và đăng nhập. Frontend gọi Laravel ở cổng 8000 khi chạy trên `localhost` hoặc `127.0.0.1`. Khi triển khai cùng tên miền, định tuyến `/api/` và `/sanctum/` sang Laravel. Có thể cấu hình `NEXT_PUBLIC_API_URL` theo môi trường trước khi build.

API tài khoản trả `avatar_url`. Đường dẫn `/avatars/` dùng ảnh thú chăm học của frontend, còn `/api/avatars/` dùng ảnh tải lên từ Laravel. Nếu bỏ trống, hệ thống chọn một avatar ngẫu nhiên và lưu vào tài khoản. Ảnh tải lên chấp nhận JPG, PNG và WebP, tối đa 2 MB và 2048 × 2048 pixel. Laravel dùng PHP GD có hỗ trợ WebP để cắt và lưu ảnh đại diện 256 × 256 pixel.

Tài khoản mới nhận quyền `learner`. Trong thư mục `server/`, chạy `php artisan user:role email@example.com admin` để cấp quyền hoặc thay `admin` bằng `learner` để thu hồi. Lệnh `composer test` cần extension PDO SQLite để chạy kiểm thử API trên database trong bộ nhớ.

#### Quy chuẩn response API

Response thành công có `success: true` và `data`. Danh sách phân trang có thêm `links` và `meta`. Các endpoint trả `204 No Content` dùng body rỗng.

Response lỗi có `success: false`, `code` và `message`. Lỗi theo từng trường gửi thêm `errors`. Frontend có thể dùng `code` để xử lý lỗi và `message` để hiển thị.

```json
{
  "success": false,
  "code": "VALIDATION_FAILED",
  "message": "Dữ liệu gửi lên không hợp lệ.",
  "errors": {
    "email": ["The email field is required."]
  }
}
```

Controller API kế thừa `ApiController` và gọi `$this->success($data)` hoặc `$this->noContent()`. Lỗi nghiệp vụ dùng `ApiException` với một `ApiErrorCode`. Laravel tự chuyển lỗi validation, xác thực, phân quyền và các HTTP exception sang định dạng chung. Chỉnh cấu trúc trong [ApiResponse.php](server/app/Http/Responses/ApiResponse.php) và mã lỗi, thông báo mặc định trong [ApiErrorCode.php](server/app/Http/Responses/ApiErrorCode.php).

## Cấu trúc dự án

| Thư mục | Nội dung |
| :--- | :--- |
| [`client/app/`](client/app/) | Trang học và điều hướng với Next.js 16 App Router |
| [`client/components/`](client/components/) | Giao diện bài học, flashcard, bài thi và tiến độ với React 19 |
| [`client/lib/`](client/lib/) | Kiểu dữ liệu, luyện phát âm, hồ sơ và tiến độ học |
| [`server/`](server/) | Ứng dụng Laravel 13 với PHP |

### Thêm bài học

Thêm bài vào khóa và cấp độ tương ứng trong JSON riêng. Dùng `slug` theo mẫu `mã-cấp-độ-chỉ-số`, trong đó chỉ số bắt đầu từ `0`. Bài có `scenario` hiển thị nhãn Thực hành. Nhập lại danh mục để cập nhật MySQL. Các kiểm tra nội dung đầy đủ chạy khi có tệp JSON riêng trong workspace.
