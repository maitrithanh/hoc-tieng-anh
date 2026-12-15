<?php

namespace App\Http\Requests;

use App\Rules\PasswordInput;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Str;
use Illuminate\Validation\Rules\Password;

final class RegisterRequest extends FormRequest
{
    protected function prepareForValidation(): void
    {
        $email = $this->input('email');

        if (is_string($email)) {
            $this->merge(['email' => Str::lower($email)]);
        }
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:100'],
            'email' => ['bail', 'required', 'string', 'max:254', 'email', 'unique:users,email'],
            'password' => ['bail', 'required', 'string', 'max:128', new PasswordInput, Password::defaults(), 'confirmed'],
            'avatar' => ['bail', 'nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048', 'dimensions:max_width=2048,max_height=2048'],
        ];
    }

    public function messages(): array
    {
        return [
            'avatar.uploaded' => 'Không tải được ảnh đại diện. Hãy thử ảnh nhỏ hơn 2 MB.',
            'avatar.image' => 'Ảnh đại diện phải là ảnh JPG, PNG hoặc WebP.',
            'avatar.mimes' => 'Ảnh đại diện phải là ảnh JPG, PNG hoặc WebP.',
            'avatar.max' => 'Ảnh đại diện tối đa 2 MB.',
            'avatar.dimensions' => 'Ảnh đại diện tối đa 2048 × 2048 pixel.',
        ];
    }
}
