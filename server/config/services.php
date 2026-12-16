<?php

return [
    // Khóa đặt trong .env, không bao giờ đưa ra client.
    'gemini' => [
        'key' => env('GEMINI_API_KEY'),
        'model' => env('GEMINI_MODEL', 'gemini-2.5-flash'),
    ],
];
