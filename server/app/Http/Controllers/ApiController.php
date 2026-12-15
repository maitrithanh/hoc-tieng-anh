<?php

namespace App\Http\Controllers;

use App\Http\Responses\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Response;
use Symfony\Component\HttpFoundation\Response as HttpResponse;

abstract class ApiController
{
    protected function success(mixed $data, int $status = HttpResponse::HTTP_OK): JsonResponse
    {
        return ApiResponse::success($data, $status);
    }

    protected function noContent(): Response
    {
        return ApiResponse::noContent();
    }
}
