<?php

namespace App\Http\Middleware;

use App\Models\Project;
use App\Services\CmsContentService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $cms = app(CmsContentService::class);
        $globalSettings = $cms->get('global');

        return [
            ...parent::share($request),
            'name' => $globalSettings['site_name'] ?? config('app.name'),
            'siteSettings' => $globalSettings,
            'portfolioCount' => fn () => Cache::remember(
                'cms_portfolio_active_count',
                3600,
                fn () => Project::where('is_active', true)->count()
            ),
            'auth' => [
                'user' => $request->user(),
            ],
            'sidebarOpen' => ! $request->hasCookie('sidebar_state') || $request->cookie('sidebar_state') === 'true',
        ];
    }
}
