<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\TestCase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;

final class AiExplainTest extends TestCase
{
    use RefreshDatabase;

    private function learner(string $email): User
    {
        return User::query()->create(['name' => 'Người học', 'email' => $email, 'password' => password_hash('learner-password', PASSWORD_BCRYPT)]);
    }

    private function body(string $question = 'Tại sao dùng am?'): array
    {
        return ['language' => 'en', 'question' => $question, 'context' => ['question' => 'I ___ a student.', 'options' => ['am', 'is'], 'right' => 'am', 'picked' => 'is']];
    }

    protected function setUp(): void
    {
        parent::setUp();
        DB::table('languages')->insert(['code' => 'en', 'locale' => 'en-US', 'name' => 'English', 'native_name' => 'English', 'created_at' => now(), 'updated_at' => now()]);
        config(['services.gemini.key' => 'test-key']);
        Http::fake(['generativelanguage.googleapis.com/*' => Http::response(['candidates' => [['content' => ['parts' => [['text' => 'Vì chủ ngữ là I nên dùng am.']]]]]])]);
    }

    public function test_a_similar_question_from_another_learner_reuses_the_stored_answer(): void
    {
        $this->actingAs($this->learner('a@example.test'), 'web');
        $this->postJson('/api/ai/explain', $this->body())->assertOk()->assertJsonPath('data.cached', false)->assertJsonPath('data.answer', 'Vì chủ ngữ là I nên dùng am.');

        $this->actingAs($this->learner('b@example.test'), 'web');
        $this->postJson('/api/ai/explain', $this->body('  TẠI SAO dùng AM?? '))->assertOk()->assertJsonPath('data.cached', true);

        Http::assertSentCount(1);
        $this->assertDatabaseCount('ai_answers', 1);
        $this->assertSame(1, (int) DB::table('ai_answers')->value('hits'));
    }

    public function test_a_different_context_asks_gemini_again(): void
    {
        $this->actingAs($this->learner('a@example.test'), 'web');
        $this->postJson('/api/ai/explain', $this->body())->assertOk();
        $other = $this->body();
        $other['context']['picked'] = 'are';
        $this->postJson('/api/ai/explain', $other)->assertOk()->assertJsonPath('data.cached', false);

        Http::assertSentCount(2);
    }

    public function test_it_reports_unavailable_without_a_key_and_blocks_guests(): void
    {
        $this->postJson('/api/ai/explain', $this->body())->assertUnauthorized();

        config(['services.gemini.key' => null]);
        $this->actingAs($this->learner('a@example.test'), 'web');
        $this->postJson('/api/ai/explain', $this->body())->assertStatus(503)->assertJsonPath('code', 'AI_UNAVAILABLE');
        Http::assertNothingSent();
    }

    public function test_the_daily_quota_only_counts_real_gemini_calls(): void
    {
        $user = $this->learner('a@example.test');
        $this->actingAs($user, 'web');
        for ($i = 0; $i < 30; $i++) {
            $this->postJson('/api/ai/explain', $this->body("câu hỏi số $i"))->assertOk();
        }
        $this->postJson('/api/ai/explain', $this->body('câu hỏi mới'))->assertStatus(429)->assertJsonPath('code', 'AI_QUOTA');
        $this->postJson('/api/ai/explain', $this->body('câu hỏi số 3'))->assertOk()->assertJsonPath('data.cached', true);
    }
}
