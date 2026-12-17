<?php

namespace App\Http\Controllers;

use App\Models\Project;
use App\Models\ServiceItem;
use App\Services\CmsContentService;
use Illuminate\Support\Facades\Cache;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function __construct(private CmsContentService $cms) {}

    public function index()
    {
        return Inertia::render('site/home', [
            'content' => $this->cms->get('home'),
            'services' => Cache::remember('cms_services_all', 3600, fn () => ServiceItem::orderBy('sort_order')->orderBy('id')->get()->toArray()),
            'projects' => Cache::remember('cms_projects_active', 3600, fn () => Project::where('is_active', true)
                ->orderBy('sort_order')
                ->orderBy('id')
                ->get()
                ->toArray()),
            'faqs' => $this->cms->get('faqs'),
        ]);
    }
}
