<?php

namespace App\Http\Controllers;

use App\Services\AvatarService;
use Illuminate\Filesystem\FilesystemAdapter;
use Illuminate\Support\Facades\Storage;
use Symfony\Component\HttpFoundation\StreamedResponse;

final class ShowAvatarController extends ApiController
{
    public function __invoke(string $file): StreamedResponse
    {
        /** @var FilesystemAdapter $disk */
        $disk = Storage::disk('local');
        $path = AvatarService::DIRECTORY.'/'.$file;
        abort_unless($disk->exists($path), 404);

        return $disk->response($path, $file, [
            'Content-Type' => 'image/webp',
            'Cache-Control' => 'public, max-age=31536000, immutable',
            'X-Content-Type-Options' => 'nosniff',
        ]);
    }
}
