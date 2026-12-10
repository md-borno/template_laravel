<?php

namespace App\Http\Controllers;

use App\Models\Project;
use App\Services\CmsContentService;
use Inertia\Inertia;

class PortfolioController extends Controller
{
    public function __construct(private CmsContentService $cms) {}

    public function index()
    {
        return Inertia::render('site/portfolio', [
            'content' => $this->cms->get('portfolio'),
            'projects' => Project::where('is_active', true)
                ->orderBy('sort_order')
                ->orderBy('id')
                ->get(),
        ]);
    }
}
