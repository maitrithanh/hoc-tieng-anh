<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/** Chủ đề hiệu ứng theo mùa toàn site (Giáng sinh, Tết...). Superadmin bật/tắt trong CMS. */
class SiteEffect extends Model
{
    protected $fillable = ['key', 'name', 'enabled', 'starts_at', 'ends_at'];

    protected function casts(): array
    {
        return ['enabled' => 'boolean', 'starts_at' => 'date', 'ends_at' => 'date'];
    }
}
