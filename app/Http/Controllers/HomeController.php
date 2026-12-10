<?php

namespace App\Http\Controllers;

use App\Models\HomePage;
use App\Services\CmsContentService;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function __construct(private CmsContentService $cms) {}

    public function index()
    {
        return Inertia::render('site/home', [
            'homePage' => HomePage::first(),
            'content' => $this->cms->get('home'),
        ]);
    }
}
