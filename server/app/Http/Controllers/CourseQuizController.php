<?php

namespace App\Http\Controllers;

use App\Services\CourseContent;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

final class CourseQuizController extends ApiController
{
    private const SESSION_KEY = 'course_quiz_attempts';

    public function __construct(private readonly CourseContent $content) {}

    public function start(Request $request, string $course): JsonResponse
    {
        $input = $request->validate([
            'kind' => 'required|in:listen,read,lesson,sample,exam,placement,ipa',
            'level' => 'required_if:kind,listen,read,lesson,sample,exam|string|alpha_dash:ascii|max:32',
            'lesson' => 'required_if:kind,listen,read,lesson,sample|integer|min:1|max:65535',
        ]);
        $catalog = $this->content->course($course);
        $owner = $request->user()?->id;
        $seconds = match ($input['kind']) {
            'exam' => 900,
            'placement' => 720,
            default => null,
        };

        if ($seconds !== null || $input['kind'] === 'ipa') {
            abort_if($owner === null, 401);
        }

        $pool = match ($input['kind']) {
            'exam' => $this->content->examQuestions($catalog, $input['level']),
            'placement' => $this->content->examQuestions($catalog, null),
            'ipa' => $this->ipaQuestions($catalog),
            default => $this->lessonQuestions($catalog, $input, $owner !== null),
        };
        abort_if($pool === [], 404);
        $questions = array_map(static function (array $question): array {
            $choices = explode('|', $question[1]);
            $right = $choices[0];
            shuffle($choices);

            return ['q' => $question[0], 'options' => $choices, 'right' => $right, 'why' => $question[2] ?? null];
        }, $pool);

        $now = now()->timestamp;
        $attempts = array_filter($request->session()->get(self::SESSION_KEY, []), fn (array $attempt): bool => $attempt['expires'] >= $now);
        $id = (string) Str::uuid();
        $attempts = array_slice($attempts, -19, preserve_keys: true);
        $attempts[$id] = [
            'course' => $catalog->id, 'owner' => $owner, 'questions' => $questions,
            'expires' => $now + ($seconds === null ? 3600 : $seconds + 20),
        ];
        $request->session()->put(self::SESSION_KEY, $attempts);

        return $this->success([
            'id' => $id, 'seconds' => $seconds,
            'questions' => array_map(fn (array $item): array => ['q' => $item['q'], 'options' => $item['options']], $questions),
        ], 201);
    }

    public function submit(Request $request, string $course, string $attempt): JsonResponse
    {
        $catalog = $this->content->course($course);
        $attempts = $request->session()->get(self::SESSION_KEY, []);
        $stored = $attempts[$attempt] ?? null;
        abort_unless($stored && $stored['course'] === $catalog->id && $stored['owner'] === $request->user()?->id, 404);

        if (isset($stored['result'])) {
            return $this->success($stored['result']);
        }

        abort_if($stored['expires'] < now()->timestamp, 409);
        $count = count($stored['questions']);
        $input = $request->validate(['answers' => "required|array|list|size:$count", 'answers.*' => 'nullable|string|max:4000']);
        $marks = [];
        $feedback = [];
        foreach ($stored['questions'] as $i => $question) {
            $correct = $question['right'] === $input['answers'][$i];
            $marks[] = $correct;
            $feedback[] = ['right' => $question['right'], 'why' => $question['why']];
        }

        $result = ['score' => count(array_filter($marks)), 'marks' => $marks, 'feedback' => $feedback];
        $attempts[$attempt]['result'] = $result;
        $request->session()->put(self::SESSION_KEY, $attempts);

        return $this->success($result);
    }

    private function lessonQuestions(object $course, array $input, bool $authenticated): array
    {
        $lesson = $this->content->lesson($course, $input['level'], (int) $input['lesson'], $authenticated);

        return match ($input['kind']) {
            'listen' => $lesson['lq'] ?? [],
            'read' => $lesson['rq'] ?? [],
            'sample' => array_slice($lesson['q'] ?? [], 0, 1),
            default => $lesson['q'] ?? [],
        };
    }

    private function ipaQuestions(object $course): array
    {
        return array_map(static function (array $pair): array {
            [$word, $transcription] = $pair['words'][$pair['answer']];
            [$other] = $pair['words'][1 - $pair['answer']];

            return ["Từ nào có phiên âm /$transcription/?", "$word|$other"];
        }, $this->content->ipa($course)['pairs']);
    }
}
