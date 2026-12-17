<?php

namespace App\Http\Controllers;

use App\Models\ServiceItem;
use App\Services\CmsContentService;
use Illuminate\Support\Facades\Cache;
use Inertia\Inertia;

class ServicesController extends Controller
{
    public function __construct(private CmsContentService $cms) {}

    public function index()
    {
        return Inertia::render('site/services', [
            'content' => $this->cms->get('services'),
            'services' => Cache::remember('cms_services_active', 3600, fn () => ServiceItem::where('is_active', true)
                ->orderBy('sort_order')
                ->orderBy('id')
                ->get()
                ->toArray()),
        ]);
    }
}
