<?php

namespace App\Console\Commands;

use App\Models\Superadmin;
use Illuminate\Console\Command;
use Illuminate\Support\Str;

final class CreateSuperadmin extends Command
{
    protected $signature = 'superadmin:create {email} {--name=Superadmin} {--password= : bỏ trống để nhập ẩn}';

    protected $description = 'Tạo hoặc đặt lại mật khẩu tài khoản superadmin (đăng nhập CMS tại /admin)';

    public function handle(): int
    {
        $password = $this->option('password') ?: $this->secret('Mật khẩu (tối thiểu 12 ký tự)');

        if (! is_string($password) || mb_strlen($password) < 12) {
            $this->error('Mật khẩu phải có ít nhất 12 ký tự.');

            return self::INVALID;
        }

        $admin = Superadmin::query()->updateOrCreate(
            ['email' => Str::lower(trim($this->argument('email')))],
            ['name' => $this->option('name'), 'password' => $password],
        );
        $this->info("Đã lưu superadmin {$admin->email}.");

        return self::SUCCESS;
    }
}
