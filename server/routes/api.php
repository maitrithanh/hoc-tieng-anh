<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\CourseContentController;
use App\Http\Controllers\ListCoursesController;
use App\Http\Controllers\ListUsersController;
use App\Http\Controllers\ShowAvatarController;
use App\Models\User;
use Illuminate\Support\Facades\Route;
use Laravel\Sanctum\Http\Middleware\EnsureFrontendRequestsAreStateful;

Route::get('courses', ListCoursesController::class);
Route::prefix('courses/{course}')->controller(CourseContentController::class)->middleware('throttle:course-content')->group(function (): void {
    Route::get('outline', 'outline');
    Route::middleware('cache.headers:no_store;private')->group(function (): void {
        Route::get('daily-word', 'dailyWord');
        Route::get('lessons/{level}/{lesson}', 'lesson')->where('lesson', '[1-9][0-9]{0,4}');
        Route::middleware('auth:web')->group(function (): void {
            Route::get('words', 'words');
            Route::get('ipa', 'ipa');
        });
    });
});
Route::get('avatars/{file}', ShowAvatarController::class)
    ->withoutMiddleware(EnsureFrontendRequestsAreStateful::class)
    ->where('file', '[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}\.webp');

Route::middleware(['auth:web', 'cache.headers:no_store;private'])->group(function (): void {
    Route::get('auth/me', [AuthController::class, 'me']);
    Route::get('progress/{language}', [App\Http\Controllers\ProgressController::class, 'show']);
    Route::get('admin/users', ListUsersController::class)->can('viewAny', User::class);
});
