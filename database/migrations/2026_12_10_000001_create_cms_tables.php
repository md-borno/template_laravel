<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('page_contents')) {
            Schema::create('page_contents', function (Blueprint $table) {
                $table->id();
                $table->string('key')->unique();
                $table->json('content');
                $table->timestamps();
            });
        }

        if (! Schema::hasTable('projects')) {
            Schema::create('projects', function (Blueprint $table) {
                $table->id();
                $table->string('title');
                $table->string('category')->nullable();
                $table->string('tag')->nullable();
                $table->text('description');
                $table->string('image')->nullable();
                $table->string('accent')->default('from-[#004DEB] to-[#007FF5]');
                $table->string('link_text')->default('Explore project details');
                $table->string('link_url')->default('/contact-us');
                $table->string('client_name')->nullable();
                $table->json('tech_stack')->nullable();
                $table->boolean('is_featured')->default(false);
                $table->boolean('is_active')->default(true);
                $table->integer('sort_order')->default(0);
                $table->timestamps();
            });
        }

        if (! Schema::hasTable('service_items')) {
            Schema::create('service_items', function (Blueprint $table) {
                $table->id();
                $table->string('title');
                $table->text('description');
                $table->string('icon')->default('Code');
                $table->string('image')->nullable();
                $table->string('tag')->nullable();
                $table->boolean('is_featured')->default(false);
                $table->boolean('is_active')->default(true);
                $table->string('link_text')->default('Learn more');
                $table->string('link_url')->default('/contact-us');
                $table->integer('sort_order')->default(0);
                $table->timestamps();
            });
        }

        if (! Schema::hasTable('career_jobs')) {
            Schema::create('career_jobs', function (Blueprint $table) {
                $table->id();
                $table->string('title');
                $table->string('department');
                $table->string('location');
                $table->string('type')->default('Full-time');
                $table->string('experience')->nullable();
                $table->string('req_code')->nullable();
                $table->text('description');
                $table->json('skills')->nullable();
                $table->boolean('is_active')->default(true);
                $table->integer('sort_order')->default(0);
                $table->timestamps();
            });
        }

        if (! Schema::hasTable('job_applications')) {
            Schema::create('job_applications', function (Blueprint $table) {
                $table->id();
                $table->foreignId('career_job_id')->nullable()->constrained('career_jobs')->nullOnDelete();
                $table->string('job_title');
                $table->string('name');
                $table->string('email');
                $table->string('phone')->nullable();
                $table->string('portfolio')->nullable();
                $table->string('resume_url')->nullable();
                $table->text('message')->nullable();
                $table->string('status')->default('new');
                $table->timestamps();
            });
        }

        Schema::table('blogs', function (Blueprint $table) {
            if (! Schema::hasColumn('blogs', 'category')) {
                $table->string('category')->nullable()->after('title');
            }
            if (! Schema::hasColumn('blogs', 'author_name')) {
                $table->string('author_name')->nullable()->after('image');
            }
            if (! Schema::hasColumn('blogs', 'author_role')) {
                $table->string('author_role')->nullable()->after('author_name');
            }
            if (! Schema::hasColumn('blogs', 'is_published')) {
                $table->boolean('is_published')->default(true)->after('author_role');
            }
        });

        Schema::table('contactus', function (Blueprint $table) {
            if (! Schema::hasColumn('contactus', 'subject')) {
                $table->string('subject')->nullable()->after('phone');
            }
            if (! Schema::hasColumn('contactus', 'is_read')) {
                $table->boolean('is_read')->default(false)->after('details');
            }
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('job_applications');
        Schema::dropIfExists('career_jobs');
        Schema::dropIfExists('service_items');
        Schema::dropIfExists('projects');
        Schema::dropIfExists('page_contents');

        Schema::table('blogs', function (Blueprint $table) {
            $cols = array_filter(['category', 'author_name', 'author_role', 'is_published'], fn ($c) => Schema::hasColumn('blogs', $c));
            if ($cols) {
                $table->dropColumn($cols);
            }
        });

        Schema::table('contactus', function (Blueprint $table) {
            $cols = array_filter(['subject', 'is_read'], fn ($c) => Schema::hasColumn('contactus', $c));
            if ($cols) {
                $table->dropColumn($cols);
            }
        });
    }
};
