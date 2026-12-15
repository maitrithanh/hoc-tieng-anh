<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\ListCoursesController;
use App\Http\Controllers\ListUsersController;
use App\Http\Controllers\ShowAvatarController;
use App\Models\User;
use Illuminate\Support\Facades\Route;
use Laravel\Sanctum\Http\Middleware\EnsureFrontendRequestsAreStateful;

Route::get('courses', ListCoursesController::class);
Route::get('avatars/{file}', ShowAvatarController::class)
    ->withoutMiddleware(EnsureFrontendRequestsAreStateful::class)
    ->where('file', '[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}\.webp');

Route::middleware(['auth:web', 'cache.headers:no_store;private'])->group(function (): void {
    Route::get('auth/me', [AuthController::class, 'me']);
    Route::get('admin/users', ListUsersController::class)->can('viewAny', User::class);
});
