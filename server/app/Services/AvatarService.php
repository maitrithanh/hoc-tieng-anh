<?php

namespace App\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use RuntimeException;

final class AvatarService
{
    public const DIRECTORY = 'avatars';

    private const ANIMALS = ['owl', 'fox', 'rabbit', 'panda', 'squirrel', 'swallow'];

    private const SIZE = 256;

    public static function url(?string $avatar, int $userId): string
    {
        $avatar ??= self::ANIMALS[$userId % count(self::ANIMALS)];

        return str_starts_with($avatar, self::DIRECTORY.'/') ? '/api/'.$avatar : '/avatars/'.$avatar.'.webp';
    }

    public function assign(?UploadedFile $file): string
    {
        if ($file === null) {
            return Arr::random(self::ANIMALS);
        }

        $original = @imagecreatefromstring($file->get());
        if ($original === false) {
            throw ValidationException::withMessages(['avatar' => 'Không đọc được ảnh đại diện.']);
        }

        $width = imagesx($original);
        $height = imagesy($original);
        $side = min($width, $height);
        $square = imagecreatetruecolor(self::SIZE, self::SIZE);
        imagealphablending($square, false);
        imagesavealpha($square, true);
        imagecopyresampled(
            $square, $original, 0, 0, intdiv($width - $side, 2), intdiv($height - $side, 2),
            self::SIZE, self::SIZE, $side, $side,
        );

        $stream = tmpfile();
        if ($stream === false) {
            throw new RuntimeException('Could not open a temporary file for the avatar.');
        }

        try {
            if (! imagewebp($square, $stream, 86) || ftell($stream) === 0) {
                throw new RuntimeException('Could not encode the avatar.');
            }
            rewind($stream);
            $path = self::DIRECTORY.'/'.Str::uuid().'.webp';
            if (! Storage::disk('local')->put($path, $stream)) {
                throw new RuntimeException('Could not save the avatar.');
            }

            return $path;
        } finally {
            fclose($stream);
        }
    }

    public function removeUpload(string $avatar): void
    {
        if (str_starts_with($avatar, self::DIRECTORY.'/')) {
            Storage::disk('local')->delete($avatar);
        }
    }
}
