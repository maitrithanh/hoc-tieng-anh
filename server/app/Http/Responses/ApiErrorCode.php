<?php

namespace App\Http\Responses;

enum ApiErrorCode: string
{
    case BadRequest = 'BAD_REQUEST';
    case Unauthenticated = 'UNAUTHENTICATED';
    case Forbidden = 'FORBIDDEN';
    case NotFound = 'NOT_FOUND';
    case MethodNotAllowed = 'METHOD_NOT_ALLOWED';
    case Conflict = 'CONFLICT';
    case CsrfTokenMismatch = 'CSRF_TOKEN_MISMATCH';
    case ValidationFailed = 'VALIDATION_FAILED';
    case TooManyRequests = 'TOO_MANY_REQUESTS';
    case InternalError = 'INTERNAL_ERROR';
    case ServiceUnavailable = 'SERVICE_UNAVAILABLE';
    case RequestFailed = 'REQUEST_FAILED';
    case InvalidCredentials = 'INVALID_CREDENTIALS';

    public function status(): int
    {
        return $this->definition()[0];
    }

    public function message(): string
    {
        return $this->definition()[1];
    }

    public static function fromHttpStatus(int $status): self
    {
        foreach (self::cases() as $code) {
            $definition = $code->definition();

            if ($definition[0] === $status && ($definition[2] ?? true)) {
                return $code;
            }
        }

        return $status >= 500 ? self::InternalError : self::RequestFailed;
    }

    /** @return array{0: int, 1: string, 2?: false} HTTP status, message, and optional exclusion from automatic mapping. */
    private function definition(): array
    {
        return match ($this) {
            self::BadRequest =>         [400, 'Yêu cầu không hợp lệ.'],
            self::Unauthenticated =>    [401, 'Bạn cần đăng nhập để tiếp tục.'],
            self::Forbidden =>          [403, 'Bạn không có quyền thực hiện thao tác này.'],
            self::NotFound =>           [404, 'Không tìm thấy tài nguyên.'],
            self::MethodNotAllowed =>   [405, 'Phương thức HTTP không được hỗ trợ.'],
            self::Conflict =>           [409, 'Yêu cầu xung đột với trạng thái hiện tại.'],
            self::CsrfTokenMismatch =>  [419, 'Mã CSRF không hợp lệ hoặc đã hết hạn.'],
            self::ValidationFailed =>   [422, 'Dữ liệu gửi lên không hợp lệ.'],
            self::TooManyRequests =>    [429, 'Bạn đã gửi quá nhiều yêu cầu. Vui lòng thử lại sau.'],
            self::InternalError =>      [500, 'Máy chủ gặp lỗi khi xử lý yêu cầu.'],
            self::ServiceUnavailable => [503, 'Dịch vụ tạm thời không khả dụng.'],
            self::RequestFailed =>      [400, 'Không thể xử lý yêu cầu.', false],
            self::InvalidCredentials => [422, 'Email hoặc mật khẩu không đúng.', false],
        };
    }
}
