<?php

use Database\Seeders\CmsSeeder;
use Illuminate\Database\Migrations\Migration;

return new class extends Migration
{
    public function up(): void
    {
        // Insert-if-missing only — preserves any existing admin CMS edits.
        app(CmsSeeder::class)->run();
    }

    public function down(): void
    {
        // Forward-only safe seed sync.
    }
};
