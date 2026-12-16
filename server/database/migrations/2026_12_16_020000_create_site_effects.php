<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Mỗi dòng là một chủ đề hiệu ứng toàn site. Bật/tắt bằng cột enabled (sau này superadmin chỉnh qua giao diện);
        // starts_at/ends_at tùy chọn: chỉ chạy trong khoảng ngày đó.
        Schema::create('site_effects', function (Blueprint $table): void {
            $table->id();
            $table->string('key', 32)->unique();
            $table->string('name', 100);
            $table->boolean('enabled')->default(false);
            $table->date('starts_at')->nullable();
            $table->date('ends_at')->nullable();
            $table->timestamps();
        });

        $now = now();
        DB::table('site_effects')->insert([
            ['key' => 'christmas', 'name' => 'Giáng sinh', 'enabled' => true, 'starts_at' => null, 'ends_at' => null, 'created_at' => $now, 'updated_at' => $now],
            ['key' => 'tet', 'name' => 'Tết', 'enabled' => false, 'starts_at' => null, 'ends_at' => null, 'created_at' => $now, 'updated_at' => $now],
        ]);
    }

    public function down(): void
    {
        Schema::dropIfExists('site_effects');
    }
};
