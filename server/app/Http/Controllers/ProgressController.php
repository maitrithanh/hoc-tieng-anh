<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

/** Tiến độ học của tài khoản, mỗi ngôn ngữ một bản JSON. */
final class ProgressController extends ApiController
{
    public function show(Request $request, string $language): JsonResponse
    {
        $row = DB::table('user_progress')->where('user_id', $request->user()->id)->where('language', $language)->first();

        return $this->success($row ? json_decode($row->data, true) : null);
    }

    public function update(Request $request, string $language): JsonResponse
    {
        $input = $request->validate([
            'language' => ['prohibited'],
            'done' => ['present', 'array', 'max:2000'],
            'done.*' => ['boolean'],
            'tests' => ['present', 'array', 'max:500'],
            'tests.*' => ['integer', 'between:0,100'],
            'known' => ['present', 'array', 'max:5000'],
            'known.*' => ['boolean'],
            'writing' => ['present', 'array', 'max:500'],
            'writing.*' => ['string', 'max:5000'],
            'days' => ['present', 'array', 'max:3700'],
            'days.*' => ['date_format:Y-m-d'],
            'weeklyGoal' => ['nullable', 'integer', 'between:1,7'],
            'goalPromptDismissed' => ['boolean'],
            'placementPromptDismissed' => ['boolean'],
            'placed' => ['nullable', 'string', 'max:16'],
            'onboarded' => ['boolean'],
            'survey' => ['nullable', 'array'],
            'survey.experience' => ['required_with:survey', 'string', Rule::in(['never', 'few', 'basic', 'fluent'])],
            'survey.goal' => ['nullable', 'string', Rule::in(['travel', 'work', 'exam', 'fun'])], // bản cũ: một mục tiêu
            'survey.goals' => ['nullable', 'array', 'max:4'],
            'survey.goals.*' => ['string', Rule::in(['travel', 'work', 'exam', 'fun'])],
            'survey.minutes' => ['required_with:survey', 'integer', Rule::in([5, 10, 20, 30])],
        ]);
        validator(['language' => $language], ['language' => [Rule::exists('languages', 'code')]])->validate();

        DB::table('user_progress')->upsert(
            [['user_id' => $request->user()->id, 'language' => $language, 'data' => json_encode($input), 'created_at' => now(), 'updated_at' => now()]],
            ['user_id', 'language'],
            ['data', 'updated_at'],
        );

        return $this->success($input);
    }
}
