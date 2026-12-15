<?php

namespace App\Models;

use App\Enums\UserRole;
use Illuminate\Foundation\Auth\User as Authenticatable;

class User extends Authenticatable
{
    protected $attributes = [
        'role' => UserRole::Learner->value,
    ];

    protected $fillable = ['name', 'email', 'password', 'avatar', 'language'];

    protected $hidden = ['password', 'remember_token'];

    protected function casts(): array
    {
        return ['role' => UserRole::class];
    }
}
