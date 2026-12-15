<?php

namespace App\Console\Commands;

use App\Enums\UserRole;
use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Str;

final class SetUserRole extends Command
{
    protected $signature = 'user:role {email} {role : learner hoặc admin}';

    protected $description = 'Đổi quyền của một tài khoản đã đăng ký';

    public function handle(): int
    {
        $role = UserRole::tryFrom($this->argument('role'));

        if ($role === null) {
            $this->error('Quyền phải là learner hoặc admin.');

            return self::INVALID;
        }

        $email = Str::lower(trim($this->argument('email')));
        $user = User::query()->where('email', $email)->first();

        if ($user === null) {
            $this->error('Không tìm thấy tài khoản.');

            return self::FAILURE;
        }

        $user->role = $role;
        $user->save();
        $this->info("Đã đặt quyền {$role->value} cho {$user->email}.");

        return self::SUCCESS;
    }
}
