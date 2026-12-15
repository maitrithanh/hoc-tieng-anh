<?php

namespace Database\Seeders;

use App\Services\CourseCatalogImporter;
use Illuminate\Database\Seeder;

final class CourseCatalogSeeder extends Seeder
{
    public function run(CourseCatalogImporter $importer): void
    {
        $count = $importer->importFile(config('courses.catalog_path'));

        $this->command?->info("Imported {$count} courses.");
    }
}
