<?php

namespace App\Console\Commands;

use App\Models\Superadmin;
use Illuminate\Console\Command;
use Illuminate\Support\Str;

final class DeleteSuperadmin extends Command
{
    protected $signature = 'superadmin:delete {email}';

    protected $description = 'Xóa tài khoản superadmin (mất quyền vào CMS)';

    public function handle(): int
    {
        $deleted = Superadmin::query()->where('email', Str::lower(trim($this->argument('email'))))->delete();
        $this->info($deleted ? 'Đã xóa superadmin.' : 'Không tìm thấy superadmin.');

        return $deleted ? self::SUCCESS : self::FAILURE;
    }
}
