<?php

namespace App\Services;

use Illuminate\Database\Query\Builder;
use Illuminate\Support\Facades\DB;

final class CourseContent
{
    public const PLACEMENT_PER_LEVEL = 4;

    public function course(string $slug): object
    {
        $course = DB::table('courses')->where('slug', $slug)->first();
        abort_if($course === null || ! $course->is_enabled, 404);

        return $course;
    }

    public function outline(object $course): array
    {
        $levels = $this->levels($course);
        $preview = $this->lessons($course)->first()?->id;
        $byLevel = $this->lessons($course)->get()->groupBy('course_level_id');

        return $levels->map(function (object $level) use ($byLevel, $preview): array {
            $examCount = 0;
            $lessons = $byLevel->get($level->id, collect())->map(function (object $lesson) use (&$examCount, $level, $preview): array {
                $content = $this->decode($lesson->content);
                $examCount += count($content['q'] ?? []) + count($content['rq'] ?? []);

                return [
                    'id' => $this->lessonNumber($level->code, $lesson->slug),
                    't' => $lesson->title,
                    'topic' => $content['g']['h'] ?? '',
                    'practice' => isset($content['scenario']),
                    'preview' => $lesson->id === $preview,
                ];
            })->all();

            return [
                'id' => $level->code, 'band' => $level->band, 'name' => $level->title, 'goal' => $level->goal,
                'examCount' => min(20, $examCount), 'lessons' => $lessons,
            ];
        })->all();
    }

    public function lesson(object $course, string $level, int $number, bool $authenticated): array
    {
        $lesson = $this->lessons($course)
            ->where('course_levels.code', $level)
            ->where('lessons.slug', $level.'-'.($number - 1))
            ->first();
        abort_if($lesson === null, 404);
        abort_unless($authenticated || $lesson->id === $this->lessons($course)->first()?->id, 401);

        return $this->decode($lesson->content);
    }

    public function words(object $course, bool $previewOnly = false): array
    {
        $query = $this->lessons($course);
        if ($previewOnly) {
            $query->limit(1);
        }

        return $query->get()->flatMap(function (object $lesson): array {
            return array_map(function (string $raw) use ($lesson): array {
                [$word, $ipa, $vi, $ex] = explode('|', $raw, 4);

                return ['word' => $word, 'ipa' => $ipa, 'vi' => $vi, 'ex' => $ex, 'level' => $lesson->level_code, 'topic' => $lesson->title];
            }, $this->decode($lesson->content)['v'] ?? []);
        })->all();
    }

    public function ipa(object $course): array
    {
        abort_if($course->ipa === null, 404);

        return $this->decode($course->ipa);
    }

    public function examQuestions(object $course, ?string $level): array
    {
        if ($level === null) {
            abort_unless($course->has_placement, 404);

            return $this->lessons($course)->get()->groupBy('course_level_id')->flatMap(function ($lessons): array {
                $pool = $lessons->flatMap(fn (object $lesson): array => $this->decode($lesson->content)['q'] ?? [])->all();
                shuffle($pool);

                return array_slice($pool, 0, self::PLACEMENT_PER_LEVEL);
            })->all();
        }

        $lessons = $this->lessons($course)->where('course_levels.code', $level)->get();
        abort_if($lessons->isEmpty(), 404);
        $pool = $lessons->flatMap(function (object $lesson): array {
            $content = $this->decode($lesson->content);
            $reading = array_map(function (array $question) use ($content): array {
                $question[0] = 'Đọc: “'.$content['r'].'” — '.$question[0];

                return $question;
            }, $content['rq'] ?? []);

            return array_merge($content['q'] ?? [], $reading);
        })->all();
        shuffle($pool);

        return array_slice($pool, 0, 20);
    }

    private function levels(object $course)
    {
        return DB::table('course_levels')->where('course_id', $course->id)->orderBy('position')->orderBy('id')->get();
    }

    private function lessons(object $course): Builder
    {
        return DB::table('lessons')
            ->join('course_levels', 'course_levels.id', '=', 'lessons.course_level_id')
            ->where('lessons.course_id', $course->id)
            ->select('lessons.id', 'lessons.course_level_id', 'lessons.slug', 'lessons.title', 'lessons.content', 'course_levels.code as level_code')
            ->orderBy('course_levels.position')->orderBy('course_levels.id')->orderBy('lessons.position')->orderBy('lessons.id');
    }

    private function lessonNumber(string $level, string $slug): int
    {
        return (int) substr($slug, strlen($level) + 1) + 1;
    }

    private function decode(string $json): array
    {
        return json_decode($json, true, flags: JSON_THROW_ON_ERROR);
    }
}
