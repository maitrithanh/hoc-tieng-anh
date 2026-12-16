<?php

use App\Http\Controllers\AskAiController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CourseQuizController;
use App\Http\Controllers\ProgressController;
use Illuminate\Support\Facades\Route;

Route::prefix('api/auth')->controller(AuthController::class)->group(function (): void {
    Route::post('register', 'register')->middleware('throttle:register');
    Route::post('login', 'login')->middleware('throttle:login');
    Route::post('logout', 'logout')->middleware('auth:web');
    Route::post('language', 'language')->middleware('auth:web');
});

Route::prefix('api/courses/{course}/quizzes')->controller(CourseQuizController::class)
    ->middleware(['throttle:course-quiz', 'cache.headers:no_store;private'])->group(function (): void {
        Route::post('/', 'start')->block();
        Route::post('{attempt}/submit', 'submit')->whereUuid('attempt')->block();
    });

Route::post('api/progress/{language}', [ProgressController::class, 'update'])->middleware(['auth:web', 'throttle:60,1']);

Route::post('api/ai/explain', AskAiController::class)->middleware(['auth:web', 'throttle:ai', 'cache.headers:no_store;private']);
