<?php

namespace App\Enums;

use Filament\Support\Contracts\HasColor;
use Filament\Support\Contracts\HasLabel;

enum UserRole: string implements HasLabel, HasColor
{
    case Learner = 'learner';
    case Admin = 'admin';

    public function getLabel(): string
    {
        return match ($this) {
            self::Learner => 'Người học',
            self::Admin => 'Quản trị viên',
        };
    }

    public function getColor(): string
    {
        return match ($this) {
            self::Learner => 'gray',
            self::Admin => 'info',
        };
    }
}
