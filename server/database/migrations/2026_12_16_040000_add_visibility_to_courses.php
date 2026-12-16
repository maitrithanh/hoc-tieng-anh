<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('courses', function (Blueprint $table): void {
            $table->boolean('is_visible')->default(true); // false = ẩn khỏi danh sách, vẫn vào được bằng link
            $table->boolean('is_enabled')->default(true); // false = tắt: API nội dung trả 404
        });
    }

    public function down(): void
    {
        Schema::table('courses', function (Blueprint $table): void {
            $table->dropColumn(['is_visible', 'is_enabled']);
        });
    }
};
