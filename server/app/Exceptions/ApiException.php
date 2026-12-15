<?php

namespace App\Exceptions;

use App\Http\Responses\ApiErrorCode;
use Symfony\Component\HttpKernel\Exception\HttpException;

final class ApiException extends HttpException
{
    /** @param array<string, list<string>> $errors */
    public function __construct(
        public readonly ApiErrorCode $errorCode,
        public readonly array $errors = [],
    ) {
        parent::__construct($errorCode->status(), $errorCode->message());
    }
}
