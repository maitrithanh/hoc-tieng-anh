<?php

namespace App\Console\Commands;

use App\Services\CourseCatalogImporter;
use Illuminate\Console\Command;
use Illuminate\Validation\ValidationException;
use InvalidArgumentException;

final class ImportCourses extends Command
{
    protected $signature = 'courses:import {file=- : JSON file or - for stdin}';

    protected $description = 'Import the language course catalog without replacing existing course IDs';

    public function handle(CourseCatalogImporter $importer): int
    {
        $file = $this->argument('file');

        try {
            if ($file === '-') {
                $source = stream_get_contents(STDIN);
                if ($source === false) {
                    throw new InvalidArgumentException('Could not read the course catalog from stdin.');
                }
                $count = $importer->importJson($source);
            } else {
                $count = $importer->importFile($file);
            }
        } catch (InvalidArgumentException | ValidationException $exception) {
            $this->error($exception->getMessage());

            return self::FAILURE;
        }

        $this->info("Imported {$count} courses.");

        return self::SUCCESS;
    }
}
