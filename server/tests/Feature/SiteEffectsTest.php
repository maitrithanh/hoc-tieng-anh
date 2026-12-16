<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\TestCase;
use Illuminate\Support\Facades\DB;

final class SiteEffectsTest extends TestCase
{
    use RefreshDatabase;

    public function test_lists_only_enabled_effects_inside_their_date_window(): void
    {
        DB::table('site_effects')->update(['enabled' => false, 'starts_at' => null, 'ends_at' => null]);
        $this->getJson('/api/site-effects')->assertOk()->assertExactJson(['success' => true, 'data' => []]);

        DB::table('site_effects')->where('key', 'christmas')->update(['enabled' => true]);
        $this->getJson('/api/site-effects')->assertJsonPath('data', ['christmas']);

        DB::table('site_effects')->where('key', 'tet')->update(['enabled' => true, 'starts_at' => now()->addDay()->toDateString()]);
        $this->getJson('/api/site-effects')->assertJsonPath('data', ['christmas']);

        DB::table('site_effects')->where('key', 'christmas')->update(['ends_at' => now()->subDay()->toDateString()]);
        DB::table('site_effects')->where('key', 'tet')->update(['starts_at' => now()->toDateString()]);
        $this->getJson('/api/site-effects')->assertJsonPath('data', ['tet']);
    }
}
