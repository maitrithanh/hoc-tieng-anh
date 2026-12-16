<?php

namespace App\Models;

use Filament\Models\Contracts\FilamentUser;
use Filament\Panel;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Support\Facades\Hash;

/** Tài khoản quản trị CMS, nằm ở bảng riêng và guard `superadmin`; không liên quan tới người học. */
class Superadmin extends Authenticatable implements FilamentUser
{
    protected $fillable = ['name', 'email', 'password'];

    protected $hidden = ['password', 'remember_token'];

    /** Mật khẩu luôn băm bằng bcrypt, không phụ thuộc driver băm mặc định của ứng dụng. */
    protected function password(): Attribute
    {
        return Attribute::set(fn (string $value) => Hash::driver('bcrypt')->make($value));
    }

    public function canAccessPanel(Panel $panel): bool
    {
        return true;
    }
}
