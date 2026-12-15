<?php

namespace App\Services;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\ValidationException;
use InvalidArgumentException;
use JsonException;

final class CourseCatalogImporter
{
    public function importFile(string $file): int
    {
        $source = is_file($file) && is_readable($file) ? file_get_contents($file) : false;
        if ($source === false) {
            throw new InvalidArgumentException("Could not read the private course catalog: {$file}");
        }

        return $this->importJson($source);
    }

    public function importJson(string $source): int
    {
        try {
            $catalog = json_decode($source, true, flags: JSON_THROW_ON_ERROR);
        } catch (JsonException $exception) {
            throw new InvalidArgumentException('The course catalog is not valid JSON.', previous: $exception);
        }

        if (! is_array($catalog)) {
            throw new InvalidArgumentException('Expected a JSON catalog with languages and courses.');
        }

        $catalog = Validator::make($catalog, [
            'languages' => 'required|array|list',
            'languages.*' => 'array:code,locale,name,native_name',
            'languages.*.code' => 'required|string|max:16|distinct',
            'languages.*.locale' => 'required|string|max:35',
            'languages.*.name' => 'required|string|max:100',
            'languages.*.native_name' => 'required|string|max:100',
            'courses' => 'required|array|list',
            'courses.*.slug' => 'required|alpha_dash:ascii|max:80|distinct',
            'courses.*.language' => 'required|string',
            'courses.*.instruction_language' => 'required|string|different:courses.*.language',
            'courses.*.title' => 'required|string|max:150',
            'courses.*.description' => 'required|string|max:4000',
            'courses.*.theme' => 'required|string|max:100',
            'courses.*.has_placement' => 'required|boolean',
            'courses.*.ipa' => 'sometimes|array:groups,pairs',
            'courses.*.levels' => 'required|array|list',
            'courses.*.levels.*.code' => 'required|alpha_dash:ascii|max:32',
            'courses.*.levels.*.band' => 'required|string|max:80',
            'courses.*.levels.*.title' => 'required|string|max:150',
            'courses.*.levels.*.goal' => 'required|string|max:4000',
            'courses.*.levels.*.position' => 'required|integer|min:1|max:65535',
            'courses.*.levels.*.lessons' => 'required|array|list',
            'courses.*.levels.*.lessons.*.slug' => 'required|alpha_dash:ascii|max:48',
            'courses.*.levels.*.lessons.*.title' => 'required|string|max:180',
            'courses.*.levels.*.lessons.*.position' => 'required|integer|min:1|max:65535',
            'courses.*.levels.*.lessons.*.content' => 'required|array:g,v,d,lq,r,rq,w,p,q,scenario',
            'courses.*.levels.*.lessons.*.content.scenario' => 'sometimes|string|max:500',
        ])->validate();

        DB::transaction(fn () => $this->store($catalog));

        return count($catalog['courses']);
    }

    private function store(array $catalog): void
    {
        $languages = [];

        foreach ($catalog['languages'] as ['code' => $code, 'locale' => $locale, 'name' => $name, 'native_name' => $nativeName]) {
            $languages[$code] = $this->upsert('languages', ['code' => $code], [
                'locale' => $locale, 'name' => $name, 'native_name' => $nativeName,
            ]);
        }

        foreach ($catalog['courses'] as $course) {
            $language = $languages[$course['language']] ?? null;
            $instruction = $languages[$course['instruction_language']] ?? null;
            if ($language === null || $instruction === null) {
                throw ValidationException::withMessages(['courses' => 'Each course must reference two catalog languages.']);
            }

            $values = [
                'language_id' => $language, 'instruction_language_id' => $instruction,
                'title' => $course['title'], 'description' => $course['description'],
                'theme' => $course['theme'], 'has_placement' => $course['has_placement'],
            ];
            if (isset($course['ipa'])) {
                $values['ipa'] = json_encode($course['ipa'], JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
            }
            $courseId = $this->upsert('courses', ['slug' => $course['slug']], $values);

            $this->importLevels($courseId, $course['levels']);
        }
    }

    private function importLevels(int $courseId, array $levels): void
    {
        foreach ($levels as $level) {
            $levelId = $this->upsert('course_levels', ['course_id' => $courseId, 'code' => $level['code']], [
                'band' => $level['band'], 'title' => $level['title'], 'goal' => $level['goal'], 'position' => $level['position'],
            ]);

            foreach ($level['lessons'] as $lesson) {
                $this->upsert('lessons', ['course_level_id' => $levelId, 'slug' => $lesson['slug']], [
                    'course_id' => $courseId, 'title' => $lesson['title'], 'position' => $lesson['position'],
                    'content' => json_encode($lesson['content'], JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR),
                ]);
            }
        }
    }

    private function upsert(string $table, array $key, array $values): int
    {
        $now = now();
        $values['updated_at'] = $now;
        DB::table($table)->upsert([$key + $values + ['created_at' => $now]], array_keys($key), array_keys($values));

        return (int) DB::table($table)->where($key)->value('id');
    }
}
