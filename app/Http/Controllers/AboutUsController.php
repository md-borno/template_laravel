<?php

namespace App\Http\Controllers;

use App\Services\CmsContentService;
use Inertia\Inertia;

class AboutUsController extends Controller
{
    public function __construct(private CmsContentService $cms) {}

    public function index()
    {
        return Inertia::render('site/about-us', [
            'content' => $this->cms->get('about'),
        ]);
    }
}
