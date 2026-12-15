<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Database\QueryException;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\TestCase;
use Illuminate\Support\Facades\DB;

final class CourseCatalogTest extends TestCase
{
    use RefreshDatabase;

    public function test_reimport_updates_the_catalog_without_discarding_enrollments(): void
    {
        $catalog = $this->catalog();
        $this->import($catalog);
        $courseId = DB::table('courses')->where('slug', 'ja')->value('id');
        $enrollmentId = $this->enroll($courseId);

        $catalog['courses'][0]['title'] = 'Tiếng Nhật nhập môn';
        $scenario = 'Hỏi giá và chọn một món trong cửa hàng.';
        $catalog['courses'][0]['levels'][0]['lessons'][0]['content']['scenario'] = $scenario;
        $this->import($catalog);

        $this->assertDatabaseCount('courses', 2);
        $this->assertDatabaseCount('lessons', 2);
        $this->assertDatabaseHas('course_enrollments', ['id' => $enrollmentId, 'course_id' => $courseId]);
        $content = DB::table('lessons')->where('course_id', $courseId)->value('content');
        $this->assertSame($scenario, json_decode($content, true, flags: JSON_THROW_ON_ERROR)['scenario']);
        $this->getJson('/api/courses')->assertOk()
            ->assertJsonPath('data.0.language', 'ja')
            ->assertJsonPath('data.0.title', 'Tiếng Nhật nhập môn')
            ->assertJsonPath('data.0.instruction_language', 'vi')
            ->assertJsonPath('data.0.lesson_count', 1);
    }

    public function test_progress_cannot_use_a_lesson_from_another_course(): void
    {
        $this->import($this->catalog());
        $japanese = DB::table('courses')->where('slug', 'ja')->value('id');
        $korean = DB::table('courses')->where('slug', 'ko')->value('id');
        $enrollmentId = $this->enroll($japanese);

        DB::table('lesson_progress')->insert([
            'course_id' => $japanese,
            'enrollment_id' => $enrollmentId,
            'lesson_id' => DB::table('lessons')->where('course_id', $japanese)->value('id'),
            'best_score' => 80,
        ]);

        $this->expectException(QueryException::class);
        DB::table('lesson_progress')->insert([
            'course_id' => $japanese,
            'enrollment_id' => $enrollmentId,
            'lesson_id' => DB::table('lessons')->where('course_id', $korean)->value('id'),
            'best_score' => 90,
        ]);
    }

    private function enroll(int $courseId): int
    {
        $user = User::query()->create([
            'name' => 'Người học',
            'email' => 'courses@example.test',
            'password' => password_hash('course-test-password', PASSWORD_BCRYPT),
        ]);

        return DB::table('course_enrollments')->insertGetId(['course_id' => $courseId, 'user_id' => $user->id]);
    }

    private function import(array $catalog): void
    {
        $file = tempnam(sys_get_temp_dir(), 'lentrinh-catalog-');
        try {
            file_put_contents($file, json_encode($catalog, JSON_THROW_ON_ERROR));
            $this->artisan('courses:import', ['file' => $file])->assertSuccessful();
        } finally {
            unlink($file);
        }
    }

    private function catalog(): array
    {
        $course = [
            'instruction_language' => 'vi',
            'title' => 'Nhập môn',
            'description' => 'Khóa nhập môn',
            'theme' => 'Chủ đề',
            'has_placement' => false,
            'levels' => [[
                'code' => 'nhap-mon', 'band' => 'Nhập môn', 'title' => 'Bắt đầu',
                'goal' => 'Chào hỏi', 'position' => 1,
                'lessons' => [[
                    'slug' => 'nhap-mon-0', 'title' => 'Chào hỏi', 'position' => 1,
                    'content' => ['r' => 'Xin chào'],
                ]],
            ]],
        ];

        return [
            'languages' => [
                ['code' => 'vi', 'locale' => 'vi-VN', 'name' => 'Tiếng Việt', 'native_name' => 'Tiếng Việt'],
                ['code' => 'ja', 'locale' => 'ja-JP', 'name' => 'Tiếng Nhật', 'native_name' => '日本語'],
                ['code' => 'ko', 'locale' => 'ko-KR', 'name' => 'Tiếng Hàn', 'native_name' => '한국어'],
            ],
            'courses' => [
                $course + ['slug' => 'ja', 'language' => 'ja'],
                $course + ['slug' => 'ko', 'language' => 'ko'],
            ],
        ];
    }
}
