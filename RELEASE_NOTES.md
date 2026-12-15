# Ghi chú phát hành LênTrình

## Chưa phát hành

### Triển khai dữ liệu khóa học lên production

Bộ seed gồm 24 bài tiếng Anh, 4 bài tiếng Nhật, 4 bài tiếng Hàn và bảng IPA tiếng Anh.

1. Chuyển `course-catalog.json` qua kênh riêng vào `server/storage/app/private/` trên máy chủ. Tệp được Git bỏ qua. Nếu đặt ở vị trí khác, cấu hình `COURSE_CATALOG_PATH` bằng đường dẫn tuyệt đối và cấp quyền đọc cho tài khoản chạy Artisan. Nếu production dùng cache cấu hình và vừa đổi đường dẫn, chạy `php artisan config:cache` trong `server/`.
2. Từ thư mục gốc của bản triển khai, chạy migration và seed trên MySQL production.

   ```bash
   cd server
   php artisan migrate --force && php artisan db:seed --class=CourseCatalogSeeder --force
   ```

3. Kiểm tra Artisan báo `Imported 3 courses.`. Có thể chạy lại seeder khi cập nhật nội dung. Seeder giữ nguyên ID bài, đăng ký khóa và tiến độ đã lưu.
