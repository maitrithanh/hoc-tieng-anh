<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

/** Các chủ đề hiệu ứng đang chạy: đã bật và (nếu có) nằm trong khoảng ngày cấu hình. */
final class ListSiteEffectsController extends ApiController
{
    public function __invoke(): JsonResponse
    {
        $today = now()->toDateString();

        return $this->success(DB::table('site_effects')
            ->where('enabled', true)
            ->where(fn ($query) => $query->whereNull('starts_at')->orWhere('starts_at', '<=', $today))
            ->where(fn ($query) => $query->whereNull('ends_at')->orWhere('ends_at', '>=', $today))
            ->orderBy('id')
            ->pluck('key')
            ->all());
    }
}
