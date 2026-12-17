<?php

namespace App\Http\Controllers;

use App\Models\Project;
use App\Services\CmsContentService;
use Illuminate\Support\Facades\Cache;
use Inertia\Inertia;

class PortfolioController extends Controller
{
    public function __construct(private CmsContentService $cms) {}

    public function index()
    {
        return Inertia::render('site/portfolio', [
            'content' => $this->cms->get('portfolio'),
            'projects' => Cache::remember('cms_projects_active', 3600, fn () => Project::where('is_active', true)
                ->orderBy('sort_order')
                ->orderBy('id')
                ->get()
                ->toArray()),
        ]);
    }
}
