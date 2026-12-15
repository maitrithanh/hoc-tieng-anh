<?php

namespace App\Http\Controllers;

use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Http\JsonResponse;

final class ListUsersController extends ApiController
{
    public function __invoke(): JsonResponse
    {
        return $this->success(UserResource::collection(User::query()->orderBy('id')->paginate(20)));
    }
}
