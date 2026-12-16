<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Cache;

/** Khóa học. Nội dung (cấp độ, bài) nhập từ catalog bằng `courses:import`; CMS chỉ quản lý ẩn/hiện và bật/tắt. */
class Course extends Model
{
    protected $fillable = ['is_visible', 'is_enabled'];

    protected function casts(): array
    {
        return ['is_visible' => 'boolean', 'is_enabled' => 'boolean'];
    }

    protected static function booted(): void
    {
        // Đổi trạng thái thì bỏ cache để có hiệu lực ngay phía server.
        static::saved(function (self $course): void {
            Cache::forget('courses.list');
            Cache::forget("outline.{$course->slug}");
        });
    }
}
