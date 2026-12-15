<?php

namespace Tests\Feature;

use App\Models\User;
use Database\Seeders\CourseCatalogSeeder;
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

    public function test_course_catalog_seed_can_run_again_without_losing_lesson_progress(): void
    {
        $file = tempnam(sys_get_temp_dir(), 'lentrinh-seeder-');
        try {
            config(['courses.catalog_path' => $file]);
            $catalog = $this->catalog();
            file_put_contents($file, json_encode($catalog, JSON_THROW_ON_ERROR));
            $this->artisan('db:seed', ['--force' => true])->assertSuccessful();

            $courseId = DB::table('courses')->where('slug', 'ja')->value('id');
            $lessonId = DB::table('lessons')->where('course_id', $courseId)->value('id');
            $progress = [
                'course_id' => $courseId,
                'enrollment_id' => $this->enroll($courseId),
                'lesson_id' => $lessonId,
                'best_score' => 80,
            ];
            DB::table('lesson_progress')->insert($progress);

            $catalog['courses'][0]['levels'][0]['lessons'][0]['title'] = 'Chào hỏi bằng tiếng Nhật';
            file_put_contents($file, json_encode($catalog, JSON_THROW_ON_ERROR));
            $this->artisan('db:seed', ['--class' => CourseCatalogSeeder::class, '--force' => true])->assertSuccessful();

            $this->assertDatabaseCount('courses', 2);
            $this->assertDatabaseCount('lessons', 2);
            $this->assertDatabaseHas('lessons', ['id' => $lessonId, 'title' => 'Chào hỏi bằng tiếng Nhật']);
            $this->assertDatabaseHas('lesson_progress', $progress);
        } finally {
            unlink($file);
        }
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

    public function test_guests_can_open_only_the_first_lesson_of_each_course(): void
    {
        $this->import($this->learningCatalog());

        $this->getJson('/api/courses/ja/outline')
            ->assertOk()
            ->assertJsonPath('data.0.lessons.0.preview', true)
            ->assertJsonPath('data.0.lessons.1.preview', false)
            ->assertJsonPath('data.1.lessons.0.preview', false)
            ->assertJsonMissingPath('data.0.lessons.0.content');
        foreach (['ja', 'ko'] as $course) {
            $preview = $this->getJson("/api/courses/$course/lessons/nhap-mon/1")
                ->assertOk()->assertJsonPath('data.r', 'Đoạn đọc thử')->assertJsonMissingPath('data.q');
            $this->assertTrue($preview->headers->hasCacheControlDirective('no-store'));
            $this->getJson("/api/courses/$course/lessons/nhap-mon/2")->assertUnauthorized();
            $this->getJson("/api/courses/$course/lessons/tiep-theo/1")->assertUnauthorized();
            $this->getJson("/api/courses/$course/words")->assertUnauthorized();
        }

        $this->actingAs(User::query()->create([
            'name' => 'Người học', 'email' => 'open@example.test', 'password' => password_hash('learner-password', PASSWORD_BCRYPT),
        ]), 'web');
        $this->getJson('/api/courses/ja/lessons/nhap-mon/2')
            ->assertOk()->assertJsonPath('data.r', 'Đoạn đọc riêng')->assertJsonMissingPath('data.q');
        $this->getJson('/api/courses/ja/words')->assertOk()->assertJsonFragment(['word' => 'private-word']);
    }

    public function test_guest_quiz_returns_no_answer_key_and_is_graded_in_its_own_session(): void
    {
        $this->import($this->learningCatalog());
        $path = '/api/courses/ja/quizzes';
        $input = ['kind' => 'lesson', 'level' => 'nhap-mon', 'lesson' => 1];
        $this->postJson($path, ['kind' => 'exam', 'level' => 'nhap-mon'])->assertUnauthorized();
        $this->postJson($path, array_replace($input, ['lesson' => 2]))->assertUnauthorized();

        $started = $this->postJson($path, $input)->assertCreated()
            ->assertJsonPath('data.questions.0.q', 'Câu thử')
            ->assertJsonMissingPath('data.questions.0.right')
            ->assertJsonMissingPath('data.questions.0.why');
        $id = $started->json('data.id');
        $this->postJson("/api/courses/ko/quizzes/$id/submit", ['answers' => ['Đúng']])->assertNotFound();
        $this->postJson("$path/$id/submit", ['answers' => ['Sai']])->assertOk()
            ->assertJsonPath('data.score', 0)->assertJsonPath('data.feedback.0.right', 'Đúng');
        $this->postJson("$path/$id/submit", ['answers' => ['Đúng']])->assertOk()->assertJsonPath('data.score', 0);
        $this->flushSession();
        $this->postJson("$path/$id/submit", ['answers' => ['Đúng']])->assertNotFound();
    }

    public function test_daily_word_uses_the_preview_vocabulary_for_guests(): void
    {
        $this->import($this->learningCatalog());
        $path = '/api/courses/ja/daily-word?day=1970-01-02';
        $this->getJson($path)->assertOk()->assertJsonPath('data.word', 'preview-word');

        $this->actingAs(User::query()->create([
            'name' => 'Người học', 'email' => 'daily@example.test', 'password' => password_hash('learner-password', PASSWORD_BCRYPT),
        ]), 'web');
        $this->getJson($path)->assertOk()->assertJsonPath('data.word', 'private-word');
    }

    private function learningCatalog(): array
    {
        $catalog = $this->catalog();
        foreach ($catalog['courses'] as &$course) {
            $first = &$course['levels'][0];
            $first['lessons'][0]['content'] = [
                'r' => 'Đoạn đọc thử',
                'g' => ['h' => 'Chào hỏi'],
                'q' => [['Câu thử', 'Đúng|Sai', 'Giải thích câu thử.']],
                'v' => ['preview-word|/pr/|học thử|Ví dụ thử'],
            ];
            $first['lessons'][] = [
                'slug' => 'nhap-mon-1', 'title' => 'Bài sau', 'position' => 2,
                'content' => ['r' => 'Đoạn đọc riêng', 'v' => ['private-word|/pv/|riêng|Ví dụ riêng']],
            ];
            $course['levels'][] = array_replace($first, ['code' => 'tiep-theo', 'position' => 2, 'lessons' => [[
                'slug' => 'tiep-theo-0', 'title' => 'Bài tiếp', 'position' => 1, 'content' => ['r' => 'Cấp độ sau'],
            ]]]);
            unset($first);
        }
        unset($course);

        return $catalog;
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
