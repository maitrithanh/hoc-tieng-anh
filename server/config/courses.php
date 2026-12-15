<?php

return [
    'catalog_path' => env('COURSE_CATALOG_PATH') ?: storage_path('app/private/course-catalog.json'),
];
