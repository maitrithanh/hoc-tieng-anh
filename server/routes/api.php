<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\CourseContentController;
use App\Http\Controllers\ListCoursesController;
use App\Http\Controllers\ListSiteEffectsController;
use App\Http\Controllers\ListUsersController;
use App\Http\Controllers\ShowAvatarController;
use App\Http\Controllers\StoreFeedbackController;
use App\Models\User;
use Illuminate\Support\Facades\Route;
use Laravel\Sanctum\Http\Middleware\EnsureFrontendRequestsAreStateful;

// Nội dung công khai, giống nhau cho mọi người: cho trình duyệt/CDN giữ bản sao và kiểm tra lại bằng ETag.
// Không dùng phiên để phản hồi không kèm Set-Cookie, nếu không CDN không được phép lưu.
Route::withoutMiddleware(EnsureFrontendRequestsAreStateful::class)
    ->middleware('cache.headers:public;max_age=60;s_maxage=600;stale_while_revalidate=86400;etag')
    ->group(function (): void {
        Route::get('courses', ListCoursesController::class);
        Route::get('courses/{course}/outline', [CourseContentController::class, 'outline'])->middleware('throttle:course-content');
    });
// Hiệu ứng theo mùa: cache ngắn để bật/tắt có hiệu lực trong khoảng một phút.
Route::withoutMiddleware(EnsureFrontendRequestsAreStateful::class)
    ->middleware('cache.headers:public;max_age=60;s_maxage=60;etag')
    ->get('site-effects', ListSiteEffectsController::class);
Route::prefix('courses/{course}')->controller(CourseContentController::class)->middleware('throttle:course-content')->group(function (): void {
    Route::middleware('cache.headers:no_store;private')->group(function (): void {
        Route::get('daily-word', 'dailyWord');
        Route::get('lessons/{level}/{lesson}', 'lesson')->where('lesson', '[1-9][0-9]{0,4}');
        Route::middleware('auth:web')->group(function (): void {
            Route::get('words', 'words');
            Route::get('ipa', 'ipa');
        });
    });
});
Route::post('feedback', StoreFeedbackController::class)->middleware('throttle:feedback');
Route::get('avatars/{file}', ShowAvatarController::class)
    ->withoutMiddleware(EnsureFrontendRequestsAreStateful::class)
    ->where('file', '[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}\.webp');

Route::middleware(['auth:web', 'cache.headers:no_store;private'])->group(function (): void {
    Route::get('auth/me', [AuthController::class, 'me']);
    Route::get('progress/{language}', [App\Http\Controllers\ProgressController::class, 'show']);
    Route::get('admin/users', ListUsersController::class)->can('viewAny', User::class);
});
