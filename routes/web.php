<?php

use App\Http\Controllers\AboutUsController;
use App\Http\Controllers\AdminCmsController;
use App\Http\Controllers\BlogController;
use App\Http\Controllers\CareerController;
use App\Http\Controllers\ContactUsController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\PortfolioController;
use App\Http\Controllers\ServicesController;
use App\Http\Controllers\SitemapController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

// SEO Routes
Route::get('/sitemap.xml', [SitemapController::class, 'index'])->name('sitemap');

// Public Website Routes (Tracked automatically by TrackVisit middleware)
Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/services', [ServicesController::class, 'index'])->name('services');
Route::get('/portfolio', [PortfolioController::class, 'index'])->name('portfolio');
Route::get('/about-us', [AboutUsController::class, 'index'])->name('about-us');
Route::get('/career', [CareerController::class, 'index'])->name('career');
Route::post('/career/apply', [CareerController::class, 'apply'])->name('career.apply');
Route::get('/careers', fn () => redirect('/career'));
Route::permanentRedirect('/about', '/about-us');
Route::permanentRedirect('/projects', '/portfolio');
Route::permanentRedirect('/contact', '/contact-us');
Route::get('/blog', [BlogController::class, 'index'])->name('blog');
Route::get('/blog/{post}', [BlogController::class, 'show'])->name('blog.show');
Route::get('/contact-us', [ContactUsController::class, 'index'])->name('contact-us');
Route::post('/contact-us', [ContactUsController::class, 'store'])->name('contact-us.store');
Route::get('/faqs', fn () => \Inertia\Inertia::render('site/faqs'))->name('faqs');
Route::get('/privacy', fn () => \Inertia\Inertia::render('site/legal', ['doc' => 'privacy']))->name('privacy');
Route::get('/cookies', fn () => \Inertia\Inertia::render('site/legal', ['doc' => 'cookies']))->name('cookies');
Route::get('/terms', fn () => \Inertia\Inertia::render('site/legal', ['doc' => 'terms']))->name('terms');
Route::get('/refund-policy', fn () => \Inertia\Inertia::render('site/legal', ['doc' => 'refund']))->name('refund-policy');
Route::get('/disclaimer', fn () => \Inertia\Inertia::render('site/legal', ['doc' => 'disclaimer']))->name('disclaimer');

// Authenticated Admin Dashboard Routes
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [DashboardController::class, 'show'])->name('dashboard');
});

Route::middleware(['auth'])->group(function () {
    // Unified Media Upload & Page Content JSON Saver
    Route::post('/dashboard/media/upload', [AdminCmsController::class, 'uploadMedia'])->name('dashboard.media.upload');
    Route::put('/dashboard/page-content/{key}', [AdminCmsController::class, 'updatePageContent'])->name('dashboard.page-content.update');

    // Global Site Settings (Branding, Logo, Navbar, Footer, SEO)
    Route::get('/dashboard/site-settings', [AdminCmsController::class, 'siteSettings'])->name('dashboard.site-settings');

    // Home Page Full CMS
    Route::get('/dashboard/home-page', [AdminCmsController::class, 'homePage'])->name('dashboard.home-page');
    Route::put('/dashboard/home-page/title', [DashboardController::class, 'updateTitle'])->name('dashboard.home-page.title.update');

    // Services Full CMS
    Route::get('/dashboard/services', [AdminCmsController::class, 'services'])->name('dashboard.services');
    Route::post('/dashboard/services', [AdminCmsController::class, 'storeService'])->name('dashboard.services.store');
    Route::put('/dashboard/services/{service}', [AdminCmsController::class, 'updateService'])->name('dashboard.services.update');
    Route::delete('/dashboard/services/{service}', [AdminCmsController::class, 'destroyService'])->name('dashboard.services.destroy');

    // Portfolio / Projects Full CMS
    Route::get('/dashboard/portfolio', [AdminCmsController::class, 'portfolio'])->name('dashboard.portfolio');
    Route::post('/dashboard/portfolio', [AdminCmsController::class, 'storeProject'])->name('dashboard.portfolio.store');
    Route::put('/dashboard/portfolio/{project}', [AdminCmsController::class, 'updateProject'])->name('dashboard.portfolio.update');
    Route::delete('/dashboard/portfolio/{project}', [AdminCmsController::class, 'destroyProject'])->name('dashboard.portfolio.destroy');

    // About Us Full CMS
    Route::get('/dashboard/about-us', [AdminCmsController::class, 'about'])->name('dashboard.about-us');

    // Careers, Job Openings & Applications Full CMS
    Route::get('/dashboard/careers', [AdminCmsController::class, 'careers'])->name('dashboard.careers');
    Route::post('/dashboard/careers/jobs', [AdminCmsController::class, 'storeJob'])->name('dashboard.careers.jobs.store');
    Route::put('/dashboard/careers/jobs/{job}', [AdminCmsController::class, 'updateJob'])->name('dashboard.careers.jobs.update');
    Route::delete('/dashboard/careers/jobs/{job}', [AdminCmsController::class, 'destroyJob'])->name('dashboard.careers.jobs.destroy');
    Route::put('/dashboard/careers/applications/{application}/status', [AdminCmsController::class, 'updateApplicationStatus'])->name('dashboard.careers.applications.status');
    Route::delete('/dashboard/careers/applications/{application}', [AdminCmsController::class, 'destroyApplication'])->name('dashboard.careers.applications.destroy');

    // Blog Management Routes
    Route::get('/dashboard/blog', [BlogController::class, 'manage'])->name('dashboard.blog');
    Route::post('/dashboard/blog', [BlogController::class, 'store']);
    Route::put('/dashboard/blog/{post}', [BlogController::class, 'update']);
    Route::delete('/dashboard/blog/{post}', [BlogController::class, 'destroy']);

    // Contact Page Settings & Inquiries
    Route::get('/dashboard/contact', [AdminCmsController::class, 'contact'])->name('dashboard.contact');
    Route::get('/user-messages', [ContactUsController::class, 'list'])->name('messages.list');
    Route::put('/user-messages/{message}/read', [ContactUsController::class, 'toggleRead'])->name('messages.read');
    Route::delete('/user-messages/{message}', [ContactUsController::class, 'destroy'])->name('messages.destroy');

    // User Registration
    Route::get('/register', [UserController::class, 'create'])->name('register');
    Route::post('/register', [UserController::class, 'store'])->name('register.store');
});

require __DIR__.'/settings.php';
