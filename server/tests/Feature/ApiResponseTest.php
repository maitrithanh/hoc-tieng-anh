<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\TestCase;
use Illuminate\Support\Facades\Route;
use RuntimeException;

final class ApiResponseTest extends TestCase
{
    public function test_missing_api_routes_and_wrong_methods_use_the_error_contract(): void
    {
        $this->get('/api/missing')
            ->assertNotFound()
            ->assertJsonPath('success', false)
            ->assertJsonPath('code', 'NOT_FOUND');

        $this->get('/api/auth/login')
            ->assertStatus(405)
            ->assertHeader('Allow', 'POST')
            ->assertJsonPath('code', 'METHOD_NOT_ALLOWED');

        $this->head('/api/missing')->assertNotFound()->assertContent('');
    }

    public function test_internal_api_errors_hide_exception_details_in_debug_mode(): void
    {
        config(['app.debug' => true]);
        Route::get('/api/internal-error', fn () => throw new RuntimeException('Internal exception detail'));

        $this->get('/api/internal-error')
            ->assertInternalServerError()
            ->assertExactJson([
                'success' => false,
                'code' => 'INTERNAL_ERROR',
                'message' => 'Máy chủ gặp lỗi khi xử lý yêu cầu.',
            ]);
    }

    public function test_non_api_errors_keep_laravel_html_rendering(): void
    {
        $this->get('/missing')
            ->assertNotFound()
            ->assertHeader('Content-Type', 'text/html; charset=UTF-8');
    }
}
