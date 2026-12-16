<?php

namespace Tests\Feature;

use App\Models\Superadmin;
use App\Models\User;
use Filament\Facades\Filament;
use Filament\Models\Contracts\FilamentUser;
use Illuminate\Foundation\Testing\TestCase;

final class CmsAccessTest extends TestCase
{
    public function test_the_cms_uses_its_own_superadmin_guard_and_learners_cannot_enter(): void
    {
        $panel = Filament::getPanel('admin');

        $this->assertSame('superadmin', $panel->getAuthGuard());
        $this->assertSame(Superadmin::class, config('auth.providers.'.config('auth.guards.superadmin.provider').'.model'));
        $this->assertTrue((new Superadmin)->canAccessPanel($panel));
        $this->assertNotInstanceOf(FilamentUser::class, new User);
    }

    public function test_superadmin_passwords_are_hashed_with_bcrypt(): void
    {
        $admin = new Superadmin(['password' => 'a-long-secret-123']);

        $this->assertStringStartsWith('$2y$', $admin->password);
        $this->assertTrue(password_verify('a-long-secret-123', $admin->password));
        $this->assertNotSame('a-long-secret-123', $admin->password);
    }
}
