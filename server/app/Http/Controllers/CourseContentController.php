<?php

namespace App\Http\Controllers;

use App\Services\CourseContent;
use Carbon\CarbonImmutable;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

final class CourseContentController extends ApiController
{
    public function __construct(private readonly CourseContent $content) {}

    public function outline(string $course): JsonResponse
    {
        // ponytail: TTL 10 phút, đổi nội dung bài thì chờ hết hạn hoặc chạy `artisan cache:clear`.
        return $this->success(Cache::remember("outline.$course", 600, fn () => $this->content->outline($this->content->course($course))));
    }

    public function lesson(Request $request, string $course, string $level, int $lesson): JsonResponse
    {
        $content = $this->content->lesson($this->content->course($course), $level, $lesson, $request->user() !== null);
        unset($content['q'], $content['rq'], $content['lq']);

        return $this->success($content);
    }

    public function words(string $course): JsonResponse
    {
        return $this->success($this->content->words($this->content->course($course)));
    }

    public function dailyWord(Request $request, string $course): JsonResponse
    {
        $input = $request->validate(['day' => 'required|date_format:Y-m-d']);
        $words = $this->content->words($this->content->course($course), previewOnly: $request->user() === null);
        $day = intdiv(CarbonImmutable::parse($input['day'], 'UTC')->timestamp, 86400);
        $size = count($words);

        return $this->success($size === 0 ? null : $words[(($day % $size) + $size) % $size]);
    }

    public function ipa(string $course): JsonResponse
    {
        return $this->success($this->content->ipa($this->content->course($course)));
    }
}
