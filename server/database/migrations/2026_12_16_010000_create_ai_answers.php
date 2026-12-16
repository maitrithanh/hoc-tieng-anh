<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Câu trả lời AI dùng chung cho mọi người học: khóa là mã băm của ngữ cảnh đã chuẩn hóa, không lưu gì về người hỏi.
        Schema::create('ai_answers', function (Blueprint $table): void {
            $table->id();
            $table->char('cache_key', 64)->unique();
            $table->string('language', 16);
            $table->text('context');
            $table->text('answer');
            $table->string('model', 60);
            $table->unsignedInteger('hits')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('ai_answers');
    }
};
