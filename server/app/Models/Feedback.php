<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/** Góp ý của người học (đăng nhập hoặc ẩn danh). Superadmin xem và đổi trạng thái trong CMS. */
class Feedback extends Model
{
    protected $table = 'feedback';

    protected $fillable = ['user_id', 'comment', 'page', 'status'];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
