<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasColumn('users', 'role')) {
            Schema::table('users', function (Blueprint $table) {
                $table->string('role', 32)->default('user')->after('email');
            });

            // Promote existing initial user(s) if no admin exists yet
            if (DB::table('users')->where('role', 'admin')->count() === 0) {
                DB::table('users')->limit(1)->update(['role' => 'admin']);
            }
        }

        Schema::table('blogs', function (Blueprint $table) {
            if (! Schema::hasColumn('blogs', 'slug')) {
                $table->string('slug')->nullable()->unique()->after('title');
            }
            if (! Schema::hasColumn('blogs', 'excerpt')) {
                $table->string('excerpt', 500)->nullable()->after('slug');
            }
            if (! Schema::hasColumn('blogs', 'author_name')) {
                $table->string('author_name', 120)->nullable()->after('excerpt');
            }
            if (! Schema::hasColumn('blogs', 'published_at')) {
                $table->timestamp('published_at')->nullable()->after('is_published');
            }
        });

        Schema::table('contactus', function (Blueprint $table) {
            if (! Schema::hasColumn('contactus', 'company')) {
                $table->string('company', 160)->nullable()->after('phone');
            }
            if (! Schema::hasColumn('contactus', 'inquiry_type')) {
                $table->string('inquiry_type', 60)->default('general')->after('company');
            }
            if (! Schema::hasColumn('contactus', 'budget_range')) {
                $table->string('budget_range', 100)->nullable()->after('inquiry_type');
            }
            if (! Schema::hasColumn('contactus', 'timeline')) {
                $table->string('timeline', 100)->nullable()->after('budget_range');
            }
        });

        if (! Schema::hasTable('newsletter_subscribers')) {
            Schema::create('newsletter_subscribers', function (Blueprint $table) {
                $table->id();
                $table->string('email')->unique();
                $table->string('ip_hash', 64)->nullable();
                $table->timestamp('consented_at');
                $table->timestamp('unsubscribed_at')->nullable();
                $table->timestamps();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('newsletter_subscribers');
    }
};
