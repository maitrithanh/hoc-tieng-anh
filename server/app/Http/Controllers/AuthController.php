<?php

namespace App\Http\Controllers;

use App\Http\Requests\LoginRequest;
use App\Http\Requests\RegisterRequest;
use App\Http\Resources\UserResource;
use App\Services\SessionAuthService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

final class AuthController extends ApiController
{
    public function __construct(private readonly SessionAuthService $auth) {}

    public function register(RegisterRequest $request): JsonResponse
    {
        $user = $this->auth->register(
            $request->validated('name'),
            $request->validated('email'),
            $request->validated('password'),
            $request->file('avatar'),
        );
        $request->session()->regenerate();

        return $this->success(new UserResource($user), Response::HTTP_CREATED);
    }

    public function login(LoginRequest $request): JsonResponse
    {
        $user = $this->auth->login($request->validated('email'), $request->validated('password'));
        $request->session()->regenerate();

        return $this->success(new UserResource($user));
    }

    public function me(Request $request): JsonResponse
    {
        return $this->success(new UserResource($request->user()));
    }

    public function language(Request $request): JsonResponse
    {
        // Chỉ nhận ngôn ngữ đang có khóa học (không nhận ngôn ngữ dùng để giảng giải như `vi`).
        $input = $request->validate(['language' => ['required', 'string', Rule::exists('languages', 'code')
            ->whereIn('id', DB::table('courses')->select('language_id'))]]);
        $request->user()->update(['language' => $input['language']]);

        return $this->success(new UserResource($request->user()));
    }

    public function logout(Request $request): Response
    {
        $this->auth->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return $this->noContent();
    }
}
