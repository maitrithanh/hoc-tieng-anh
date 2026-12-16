<?php

namespace App\Http\Controllers;

use App\Services\GeminiTutor;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\RateLimiter;
use Throwable;

/**
 * Hỏi AI về một câu trong bài. Câu trả lời được lưu theo ngữ cảnh đã chuẩn hóa để người học sau có cùng câu hỏi
 * nhận lại ngay, không tốn thêm lượt gọi Gemini. Chỉ lượt gọi thật mới tính vào hạn mức ngày của người dùng.
 */
final class AskAiController extends ApiController
{
    private const DAILY_LIMIT = 30;

    public function __invoke(Request $request, GeminiTutor $tutor): JsonResponse
    {
        $input = $request->validate([
            'language' => ['required', 'string', 'exists:languages,code'],
            'context' => ['required', 'array'],
            'context.question' => ['required', 'string', 'max:400'],
            'context.options' => ['nullable', 'array', 'max:6'],
            'context.options.*' => ['string', 'max:200'],
            'context.right' => ['nullable', 'string', 'max:200'],
            'context.picked' => ['nullable', 'string', 'max:200'],
            'context.why' => ['nullable', 'string', 'max:600'],
            'context.level' => ['nullable', 'string', 'max:16'],
            'question' => ['nullable', 'string', 'max:300'],
        ]);

        $context = collect($input['context'])->only(['question', 'options', 'right', 'picked', 'why', 'level'])->filter(fn ($v) => $v !== null && $v !== '')->all();
        $question = $this->normalize($input['question'] ?? '');
        $key = hash('sha256', json_encode([$input['language'], array_map(fn ($v) => is_array($v) ? array_map($this->normalize(...), $v) : $this->normalize($v), $context), $question], JSON_UNESCAPED_UNICODE));

        $cached = DB::table('ai_answers')->where('cache_key', $key)->first();
        if ($cached) {
            DB::table('ai_answers')->where('id', $cached->id)->increment('hits');

            return $this->success(['answer' => $cached->answer, 'cached' => true]);
        }

        if (! $tutor->available()) {
            return response()->json(['success' => false, 'code' => 'AI_UNAVAILABLE', 'message' => 'Tính năng hỏi AI chưa được bật.'], 503);
        }

        $quota = 'ai-daily:'.$request->user()->id;
        if (RateLimiter::tooManyAttempts($quota, self::DAILY_LIMIT)) {
            return response()->json(['success' => false, 'code' => 'AI_QUOTA', 'message' => 'Hôm nay bạn đã dùng hết lượt hỏi AI. Mai quay lại nhé.'], 429);
        }

        try {
            $answer = $tutor->explain((string) DB::table('languages')->where('code', $input['language'])->value('name'), $context, $input['question'] ?? '');
        } catch (Throwable $e) {
            report($e);

            return response()->json(['success' => false, 'code' => 'AI_FAILED', 'message' => 'AI chưa trả lời được, bạn thử lại sau ít phút.'], 502);
        }

        RateLimiter::hit($quota, 86400);
        DB::table('ai_answers')->insertOrIgnore([
            'cache_key' => $key, 'language' => $input['language'], 'context' => json_encode($context + ['asked' => $question], JSON_UNESCAPED_UNICODE),
            'answer' => $answer, 'model' => $tutor->model(), 'created_at' => now(), 'updated_at' => now(),
        ]);

        return $this->success(['answer' => $answer, 'cached' => false]);
    }

    private function normalize(string $text): string
    {
        return trim(preg_replace('/\s+/u', ' ', mb_strtolower($text)), " \t\n.,;:!?\"'“”‘’");
    }
}
