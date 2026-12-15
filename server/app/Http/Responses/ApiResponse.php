<?php

namespace App\Http\Responses;

use App\Exceptions\ApiException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Http\Response;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpFoundation\Response as HttpResponse;
use Throwable;

final class ApiResponse
{
    public static function appliesTo(Request $request): bool
    {
        return $request->is('api', 'api/*', 'sanctum/csrf-cookie');
    }

    public static function success(mixed $data, int $status = HttpResponse::HTTP_OK): JsonResponse
    {
        $envelope = ['success' => true];

        if ($data instanceof JsonResource) {
            return $data->additional(array_replace($data->additional, $envelope))
                ->response()
                ->setStatusCode($status);
        }

        return response()->json($envelope + ['data' => $data], $status);
    }

    public static function noContent(): Response
    {
        return response()->noContent();
    }

    public static function fromException(HttpResponse $response, Throwable $exception, Request $request): HttpResponse
    {
        $status = $response->getStatusCode();

        if ($status < 400 || ! self::appliesTo($request)) {
            return $response;
        }

        [$code, $errors] = match (true) {
            $exception instanceof ApiException => [$exception->errorCode, $exception->errors],
            $exception instanceof ValidationException => [ApiErrorCode::ValidationFailed, $exception->errors()],
            default => [ApiErrorCode::fromHttpStatus($status), []],
        };

        $payload = ['success' => false, 'code' => $code->value, 'message' => $code->message()];

        if ($errors !== []) {
            $payload['errors'] = $errors;
        }

        $headers = $response->headers->all();
        unset($headers['content-type'], $headers['content-length'], $headers['content-encoding'], $headers['etag']);

        return response()->json($payload, $status, $headers)->prepare($request);
    }
}
