<?php

namespace App\Rules;

use Closure;
use Illuminate\Contracts\Validation\ValidationRule;

final class PasswordInput implements ValidationRule
{
    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        if (! is_string($value) || str_contains($value, "\0")) {
            $fail('Mật khẩu không hợp lệ.');

            return;
        }

        if (config('hashing.driver') === 'bcrypt' && strlen($value) > 72) {
            $fail('Mật khẩu không được dài quá 72 byte.');
        }
    }
}
