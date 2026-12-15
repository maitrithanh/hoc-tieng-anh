<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('languages', function (Blueprint $table): void {
            $table->id();
            $table->string('code', 16)->unique();
            $table->string('locale', 35);
            $table->string('name', 100);
            $table->string('native_name', 100);
            $table->timestamps();
        });

        Schema::create('courses', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('language_id')->constrained('languages');
            $table->foreignId('instruction_language_id')->constrained('languages');
            $table->string('slug', 80)->unique();
            $table->string('title', 150);
            $table->text('description');
            $table->string('theme', 100);
            $table->boolean('has_placement')->default(false);
            $table->timestamps();
        });

        Schema::create('course_levels', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('course_id')->constrained()->cascadeOnDelete();
            $table->string('code', 32);
            $table->string('band', 80);
            $table->string('title', 150);
            $table->text('goal');
            $table->unsignedSmallInteger('position');
            $table->timestamps();
            $table->unique(['course_id', 'code']);
            $table->unique(['id', 'course_id']);
        });

        Schema::create('lessons', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('course_level_id');
            $table->foreignId('course_id');
            $table->string('slug', 48);
            $table->string('title', 180);
            $table->unsignedSmallInteger('position');
            $table->json('content');
            $table->timestamps();
            $table->unique(['course_level_id', 'slug']);
            $table->unique(['id', 'course_id']);
            $table->foreign(['course_level_id', 'course_id'], 'lesson_level_course_fk')
                ->references(['id', 'course_id'])->on('course_levels')->cascadeOnDelete();
        });

        Schema::create('course_enrollments', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('course_id')->constrained()->cascadeOnDelete();
            $table->timestamp('last_studied_at')->nullable();
            $table->timestamps();
            $table->unique(['user_id', 'course_id']);
            $table->unique(['id', 'course_id']);
        });

        Schema::create('lesson_progress', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('enrollment_id');
            $table->foreignId('lesson_id');
            $table->foreignId('course_id');
            $table->unsignedTinyInteger('best_score')->nullable();
            $table->text('writing')->nullable();
            $table->timestamp('completed_at')->nullable();
            $table->timestamps();
            $table->unique(['enrollment_id', 'lesson_id']);
            $table->foreign(['enrollment_id', 'course_id'], 'progress_enrollment_course_fk')
                ->references(['id', 'course_id'])->on('course_enrollments')->cascadeOnDelete();
            $table->foreign(['lesson_id', 'course_id'], 'progress_lesson_course_fk')
                ->references(['id', 'course_id'])->on('lessons')->cascadeOnDelete();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('lesson_progress');
        Schema::dropIfExists('course_enrollments');
        Schema::dropIfExists('lessons');
        Schema::dropIfExists('course_levels');
        Schema::dropIfExists('courses');
        Schema::dropIfExists('languages');
    }
};
