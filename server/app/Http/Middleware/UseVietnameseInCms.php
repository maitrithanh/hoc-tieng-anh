<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/** CMS hiển thị tiếng Việt mà không đổi ngôn ngữ mặc định của API. */
final class UseVietnameseInCms
{
    public function handle(Request $request, Closure $next): Response
    {
        app()->setLocale('vi');

        return $next($request);
    }
}
