<?php

namespace App\Http\Controllers;

use App\Models\Feedback;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

final class StoreFeedbackController extends ApiController
{
    public function __invoke(Request $request): JsonResponse
    {
        $input = $request->validate([
            'comment' => ['required', 'string', 'min:3', 'max:500'],
            'page' => ['nullable', 'string', 'max:200'],
        ]);

        Feedback::create($input + ['user_id' => $request->user('web')?->id]);

        return $this->success(['ok' => true], 201);
    }
}
