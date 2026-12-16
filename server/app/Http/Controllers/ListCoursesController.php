<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;

final class ListCoursesController extends ApiController
{
    public function __invoke(): JsonResponse
    {
        $courses = Cache::remember('courses.list', 600, fn () => DB::table('courses')->where('courses.is_visible', true)
            ->join('languages as target', 'target.id', '=', 'courses.language_id')
            ->join('languages as instruction', 'instruction.id', '=', 'courses.instruction_language_id')
            ->select('courses.slug', 'courses.title', 'courses.description', 'courses.theme',
                'courses.is_enabled', 'target.code as language', 'target.locale', 'target.native_name', 'instruction.code as instruction_language')
            ->selectSub(DB::table('lessons')->whereColumn('lessons.course_id', 'courses.id')->selectRaw('count(*)'), 'lesson_count')
            ->orderBy('courses.id')
            ->get());

        return $this->success($courses);
    }
}
