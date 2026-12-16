<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\TestCase;
use Illuminate\Support\Facades\DB;

final class ProgressTest extends TestCase
{
    use RefreshDatabase;

    private function progress(array $extra = []): array
    {
        return ['done' => [], 'tests' => [], 'known' => [], 'writing' => [], 'days' => [], ...$extra];
    }

    private function learner(): User
    {
        DB::table('languages')->insert(['code' => 'en', 'locale' => 'en-US', 'name' => 'English', 'native_name' => 'English', 'created_at' => now(), 'updated_at' => now()]);

        return tap(User::query()->create(['name' => 'Người học', 'email' => 'p@example.test', 'password' => password_hash('learner-password', PASSWORD_BCRYPT)]), fn ($user) => $this->actingAs($user, 'web'));
    }

    public function test_onboarding_result_is_saved_and_returned_on_the_next_visit(): void
    {
        $this->learner();
        $saved = $this->progress(['onboarded' => true, 'placed' => 'b1', 'weeklyGoal' => 5, 'survey' => ['experience' => 'basic', 'goal' => 'work', 'minutes' => 20]]);

        $this->postJson('/api/progress/en', $saved)->assertOk();
        $this->getJson('/api/progress/en')->assertOk()
            ->assertJsonPath('data.onboarded', true)
            ->assertJsonPath('data.placed', 'b1')
            ->assertJsonPath('data.survey.goal', 'work')
            ->assertJsonPath('data.survey.minutes', 20);
    }

    public function test_a_malformed_survey_is_rejected_instead_of_stored(): void
    {
        $this->learner();

        $this->postJson('/api/progress/en', $this->progress(['onboarded' => true, 'survey' => ['experience' => 'expert', 'goal' => 'work', 'minutes' => 20]]))
            ->assertUnprocessable();
        $this->getJson('/api/progress/en')->assertOk()->assertJsonPath('data', null);
    }

    public function test_guests_cannot_read_or_write_progress(): void
    {
        $this->getJson('/api/progress/en')->assertUnauthorized();
        $this->postJson('/api/progress/en', $this->progress())->assertUnauthorized();
    }
}
