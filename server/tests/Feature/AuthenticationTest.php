<?php

namespace Tests\Feature;

use App\Enums\UserRole;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\TestCase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;

final class AuthenticationTest extends TestCase
{
    use RefreshDatabase;

    private const ORIGIN = 'http://localhost:3000';

    private const PASSWORD = 'A study phrase 2026';

    public function test_guests_receive_json_even_without_an_accept_header(): void
    {
        $this->get('/api/auth/me')
            ->assertUnauthorized()
            ->assertHeader('Content-Type', 'application/json')
            ->assertJsonPath('success', false)
            ->assertJsonPath('code', 'UNAUTHENTICATED');

        $this->getJson('/api/admin/users')->assertUnauthorized();
        $this->postJson('/api/auth/logout')->assertUnauthorized();
    }

    public function test_registration_rejects_cross_origin_posts_without_a_csrf_token(): void
    {
        // Laravel skips CSRF validation when the application environment is testing.
        $this->app->instance('env', 'local');

        $this->postJson('/api/auth/register', [
            'name' => 'Lên Trình',
            'email' => 'learner@example.com',
            'password' => self::PASSWORD,
            'password_confirmation' => self::PASSWORD,
        ], ['Origin' => self::ORIGIN, 'Sec-Fetch-Site' => 'same-site'])
            ->assertStatus(419)
            ->assertJsonPath('code', 'CSRF_TOKEN_MISMATCH');

        $this->assertDatabaseCount('users', 0);
    }

    public function test_registration_hashes_the_password_and_assigns_learner_role(): void
    {
        $registered = $this->postJson('/api/auth/register', [
            'name' => 'Lên Trình',
            'email' => 'Learner@Example.com',
            'password' => self::PASSWORD,
            'password_confirmation' => self::PASSWORD,
            'role' => 'admin',
        ])->assertCreated()
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.email', 'learner@example.com')
            ->assertJsonPath('data.role', 'learner')
            ->assertJsonMissingPath('data.password');

        $user = User::query()->sole();
        $this->assertSame(UserRole::Learner, $user->role);
        $this->assertTrue(Hash::check(self::PASSWORD, $user->password));
        $this->assertAuthenticatedAs($user, 'web');
        $this->assertMatchesRegularExpression('/^\/avatars\/(owl|fox|rabbit|panda|squirrel|swallow)\.webp$/', $registered->json('data.avatar_url'));
        $this->assertSame('/avatars/'.$user->avatar.'.webp', $registered->json('data.avatar_url'));
        $this->getJson('/api/auth/me', ['Origin' => self::ORIGIN])
            ->assertJsonPath('data.avatar_url', $registered->json('data.avatar_url'));
    }

    public function test_registration_prefers_the_uploaded_image_and_returns_a_square_webp(): void
    {
        $disk = Storage::fake('local');

        $registered = $this->post('/api/auth/register', [
            'name' => 'Lên Trình',
            'email' => 'picture@example.com',
            'password' => self::PASSWORD,
            'password_confirmation' => self::PASSWORD,
            'avatar' => UploadedFile::fake()->image('portrait.png', 420, 300),
        ], ['Accept' => 'application/json'])->assertCreated();

        $user = User::query()->sole();
        $avatar = $registered->json('data.avatar_url');
        $this->assertSame('/api/'.$user->avatar, $avatar);
        $disk->assertExists($user->avatar);
        $image = getimagesizefromstring($disk->get($user->avatar));
        $this->assertSame([256, 256, IMAGETYPE_WEBP], array_slice($image, 0, 3));

        $this->get($avatar, ['Referer' => self::ORIGIN.'/hoc/en'])->assertOk()
            ->assertHeader('Content-Type', 'image/webp')
            ->assertHeaderMissing('Set-Cookie');
        $this->getJson('/api/auth/me', ['Origin' => self::ORIGIN])->assertJsonPath('data.avatar_url', $avatar);
    }

    public function test_registration_rejects_invalid_avatars(): void
    {
        $disk = Storage::fake('local');

        $this->post('/api/auth/register', [
            'name' => 'Lên Trình',
            'email' => 'picture@example.com',
            'password' => self::PASSWORD,
            'password_confirmation' => self::PASSWORD,
            'avatar' => UploadedFile::fake()->createWithContent('photo.png', 'This is plain text.'),
        ], ['Accept' => 'application/json'])->assertUnprocessable()->assertJsonValidationErrors('avatar');

        $this->assertDatabaseCount('users', 0);
        $this->assertSame([], $disk->allFiles());
    }

    public function test_registration_rejects_duplicate_email_and_bcrypt_truncation(): void
    {
        $user = $this->createUser();
        $this->postJson('/api/auth/register', [
            'name' => 'Lên Trình',
            'email' => strtoupper($user->email),
            'password' => self::PASSWORD,
            'password_confirmation' => self::PASSWORD,
        ])->assertUnprocessable()
            ->assertJsonPath('code', 'VALIDATION_FAILED')
            ->assertJsonValidationErrors('email');

        $longPassword = str_repeat('ế', 25);
        $this->postJson('/api/auth/register', [
            'name' => 'Lên Trình',
            'email' => 'new@example.com',
            'password' => $longPassword,
            'password_confirmation' => $longPassword,
        ])->assertUnprocessable()->assertJsonValidationErrors('password');

        $this->assertDatabaseCount('users', 1);
    }

    public function test_login_returns_the_account_and_logout_removes_access(): void
    {
        $user = $this->createUser();
        $this->postJson('/api/auth/login', [
            'email' => strtoupper($user->email),
            'password' => self::PASSWORD,
        ])->assertOk()->assertJsonPath('data.id', $user->id);

        $response = $this->getJson('/api/auth/me', ['Origin' => self::ORIGIN])
            ->assertOk()
            ->assertJsonPath('data.id', $user->id)
            ->assertJsonMissingPath('data.password');
        $this->assertTrue($response->headers->hasCacheControlDirective('no-store'));

        $this->postJson('/api/auth/logout')->assertNoContent();
        $this->assertGuest('web');
        $this->getJson('/api/auth/me', ['Origin' => self::ORIGIN])->assertUnauthorized();
    }

    public function test_wrong_password_attempts_are_rate_limited(): void
    {
        $user = $this->createUser();

        for ($attempt = 0; $attempt < 5; $attempt++) {
            $this->postJson('/api/auth/login', [
                'email' => $user->email,
                'password' => 'incorrect password',
            ])->assertUnprocessable()
                ->assertJsonPath('code', 'INVALID_CREDENTIALS')
                ->assertJsonValidationErrors('email');
        }

        $this->postJson('/api/auth/login', [
            'email' => strtoupper($user->email),
            'password' => self::PASSWORD,
        ])->assertTooManyRequests()
            ->assertJsonPath('code', 'TOO_MANY_REQUESTS')
            ->assertHeader('Retry-After');

        $this->assertGuest('web');
    }

    public function test_role_command_grants_and_revokes_access_to_the_paginated_user_list(): void
    {
        $user = $this->createUser();
        $this->actingAs($user, 'web')
            ->getJson('/api/admin/users', ['Origin' => self::ORIGIN])
            ->assertForbidden()
            ->assertJsonPath('code', 'FORBIDDEN');

        $this->artisan('user:role', ['email' => $user->email, 'role' => 'admin'])->assertSuccessful();
        $this->actingAs($user->refresh(), 'web')
            ->getJson('/api/admin/users', ['Origin' => self::ORIGIN])
            ->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.0.role', 'admin')
            ->assertJsonPath('meta.total', 1)
            ->assertJsonStructure(['links' => ['first', 'last', 'prev', 'next']])
            ->assertJsonMissingPath('data.0.password');

        $this->artisan('user:role', ['email' => $user->email, 'role' => 'learner'])->assertSuccessful();
        $this->actingAs($user->refresh(), 'web')
            ->getJson('/api/admin/users', ['Origin' => self::ORIGIN])
            ->assertForbidden();
    }

    public function test_cors_allows_credentials_only_for_the_configured_origin(): void
    {
        $preflightHeaders = [
            'Access-Control-Request-Method' => 'POST',
            'Access-Control-Request-Headers' => 'content-type,x-xsrf-token',
        ];

        $this->options('/api/auth/login', [], $preflightHeaders + ['Origin' => self::ORIGIN])
            ->assertNoContent()
            ->assertHeader('Access-Control-Allow-Origin', self::ORIGIN)
            ->assertHeader('Access-Control-Allow-Credentials', 'true');

        $otherOrigin = 'https://other.example';
        $response = $this->options('/api/auth/login', [], $preflightHeaders + ['Origin' => $otherOrigin]);
        $this->assertNotContains($response->headers->get('Access-Control-Allow-Origin'), [$otherOrigin, '*']);
    }

    private function createUser(): User
    {
        return User::query()->create([
            'name' => 'Lên Trình',
            'email' => 'learner@example.com',
            'password' => Hash::make(self::PASSWORD),
        ]);
    }
}
