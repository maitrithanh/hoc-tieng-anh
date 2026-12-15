<?php

namespace App\Services;

use App\Exceptions\ApiException;
use App\Http\Responses\ApiErrorCode;
use App\Models\User;
use Illuminate\Contracts\Auth\StatefulGuard;
use Illuminate\Contracts\Hashing\Hasher;
use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Http\UploadedFile;
use Illuminate\Validation\ValidationException;
use Throwable;

final class SessionAuthService
{
    public function __construct(
        private readonly StatefulGuard $guard,
        private readonly Hasher $hasher,
        private readonly AvatarService $avatars,
    ) {}

    public function register(string $name, string $email, string $password, ?UploadedFile $file = null): User
    {
        $avatar = $this->avatars->assign($file);

        try {
            $user = User::query()->create([
                'name' => $name,
                'email' => $email,
                'password' => $this->hasher->make($password),
                'avatar' => $avatar,
            ]);
        } catch (Throwable $error) {
            $this->avatars->removeUpload($avatar);

            if ($error instanceof UniqueConstraintViolationException) {
                throw ValidationException::withMessages(['email' => 'Email này đã được đăng ký.']);
            }

            throw $error;
        }

        $this->guard->login($user);

        return $user;
    }

    public function login(string $email, string $password): User
    {
        if (! $this->guard->attempt(['email' => $email, 'password' => $password])) {
            $code = ApiErrorCode::InvalidCredentials;
            throw new ApiException($code, ['email' => [$code->message()]]);
        }

        return $this->guard->user();
    }

    public function logout(): void
    {
        $this->guard->logout();
    }
}
