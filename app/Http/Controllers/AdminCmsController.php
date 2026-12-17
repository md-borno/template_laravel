<?php

namespace App\Http\Controllers;

use App\Models\CareerJob;
use App\Models\JobApplication;
use App\Models\Project;
use App\Models\ServiceItem;
use App\Services\CmsContentService;
use App\Services\MediaUploadService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Inertia\Inertia;
use Inertia\Response;

class AdminCmsController extends Controller
{
    private const ALLOWED_PAGE_KEYS = [
        'global',
        'home',
        'services',
        'portfolio',
        'products',
        'industries',
        'process',
        'about',
        'career',
        'blog',
        'contact',
        'faqs',
        'legal',
    ];

    public function __construct(
        private CmsContentService $cms,
        private MediaUploadService $media
    ) {}

    /**
     * Upload an image file from any admin editor and return its URL.
     */
    public function uploadMedia(Request $request): JsonResponse
    {
        $request->validate([
            'file' => ['required', 'image', 'mimes:jpeg,jpg,png,webp,gif', 'max:5120'], // 5 MB
            'folder' => ['nullable', 'string', 'max:40'],
        ]);

        $folder = preg_replace('/[^a-zA-Z0-9_-]/', '', (string) $request->input('folder', 'cms')) ?: 'cms';
        $url = $this->media->upload($request->file('file'), $folder, true);

        return response()->json(['url' => $url]);
    }

    /**
     * Update JSON page content for any allowed CMS page key.
     */
    public function updatePageContent(Request $request, string $key): RedirectResponse
    {
        abort_unless(in_array($key, self::ALLOWED_PAGE_KEYS, true), 404);

        $validated = $request->validate([
            'content' => ['required', 'array'],
        ]);

        $this->cms->update($key, $validated['content']);

        return back();
    }

    public function siteSettings(): Response
    {
        return Inertia::render('admin/SiteSettings', [
            'content' => $this->cms->get('global'),
        ]);
    }

    public function homePage(): Response
    {
        return Inertia::render('HomePage', [
            'content' => $this->cms->get('home'),
        ]);
    }

    // -------------------------------------------------------------------------
    // Services Management
    // -------------------------------------------------------------------------

    public function services(): Response
    {
        return Inertia::render('admin/ServicesManager', [
            'content' => $this->cms->get('services'),
            'services' => ServiceItem::orderBy('sort_order')->orderBy('id')->get(),
        ]);
    }

    public function storeService(Request $request): RedirectResponse
    {
        ServiceItem::create($this->validatedServiceData($request));
        Cache::forget('cms_services_all');
        Cache::forget('cms_services_active');

        return back();
    }

    public function updateService(Request $request, ServiceItem $service): RedirectResponse
    {
        $data = $this->validatedServiceData($request, $service->image);
        $service->update($data);
        Cache::forget('cms_services_all');
        Cache::forget('cms_services_active');

        return back();
    }

    public function destroyService(ServiceItem $service): RedirectResponse
    {
        $this->media->delete($service->image);
        $service->delete();
        Cache::forget('cms_services_all');
        Cache::forget('cms_services_active');

        return back();
    }

    private function validatedServiceData(Request $request, ?string $currentImage = null): array
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'icon' => ['nullable', 'string', 'max:60'],
            'tag' => ['nullable', 'string', 'max:60'],
            'link_text' => ['nullable', 'string', 'max:100'],
            'link_url' => ['nullable', 'string', 'max:255'],
            'is_featured' => ['nullable', 'boolean'],
            'is_active' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer'],
            'image' => ['nullable', 'image', 'max:10240'],
            'image_url' => ['nullable', 'string', 'max:1000'],
            'video_url' => ['nullable', 'string', 'max:1000'],
            'remove_image' => ['nullable', 'boolean'],
        ]);

        $image = $currentImage;
        if ($request->boolean('remove_image')) {
            $this->media->delete($currentImage);
            $image = null;
        }
        if ($request->hasFile('image')) {
            if ($currentImage) {
                $this->media->delete($currentImage);
            }
            $image = $this->media->upload($request->file('image'), 'services');
        } elseif ($request->filled('image_url')) {
            $image = $validated['image_url'];
        }

        return [
            'title' => $validated['title'],
            'description' => $validated['description'],
            'icon' => $validated['icon'] ?: 'Code',
            'tag' => $validated['tag'] ?: null,
            'link_text' => $validated['link_text'] ?: 'Learn more',
            'link_url' => $validated['link_url'] ?: '/contact-us',
            'is_featured' => $request->boolean('is_featured'),
            'is_active' => $request->has('is_active') ? $request->boolean('is_active') : true,
            'sort_order' => (int) ($validated['sort_order'] ?? 0),
            'image' => $image,
            'video_url' => ($validated['video_url'] ?? null) ?: null,
        ];
    }

    // -------------------------------------------------------------------------
    // Portfolio / Projects Management
    // -------------------------------------------------------------------------

    public function portfolio(): Response
    {
        return Inertia::render('admin/PortfolioManager', [
            'content' => $this->cms->get('portfolio'),
            'projects' => Project::orderBy('sort_order')->orderBy('id')->get(),
        ]);
    }

    public function storeProject(Request $request): RedirectResponse
    {
        Project::create($this->validatedProjectData($request));
        Cache::forget('cms_projects_active');
        Cache::forget('cms_portfolio_active_count');

        return back();
    }

    public function updateProject(Request $request, Project $project): RedirectResponse
    {
        $data = $this->validatedProjectData($request, $project->image);
        $project->update($data);
        Cache::forget('cms_projects_active');
        Cache::forget('cms_portfolio_active_count');

        return back();
    }

    public function destroyProject(Project $project): RedirectResponse
    {
        $this->media->delete($project->image);
        $project->delete();
        Cache::forget('cms_projects_active');
        Cache::forget('cms_portfolio_active_count');

        return back();
    }

    private function validatedProjectData(Request $request, ?string $currentImage = null): array
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'category' => ['nullable', 'string', 'max:120'],
            'tag' => ['nullable', 'string', 'max:80'],
            'description' => ['required', 'string'],
            'accent' => ['nullable', 'string', 'max:120'],
            'link_text' => ['nullable', 'string', 'max:120'],
            'link_url' => ['nullable', 'string', 'max:500'],
            'client_name' => ['nullable', 'string', 'max:150'],
            'tech_stack' => ['nullable'],
            'is_featured' => ['nullable', 'boolean'],
            'is_active' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer'],
            'image' => ['nullable', 'image', 'max:10240'],
            'image_url' => ['nullable', 'string', 'max:1000'],
            'video_url' => ['nullable', 'string', 'max:1000'],
            'remove_image' => ['nullable', 'boolean'],
        ]);

        $image = $currentImage;
        if ($request->boolean('remove_image')) {
            $this->media->delete($currentImage);
            $image = null;
        }
        if ($request->hasFile('image')) {
            if ($currentImage) {
                $this->media->delete($currentImage);
            }
            $image = $this->media->upload($request->file('image'), 'projects');
        } elseif ($request->filled('image_url')) {
            $image = $validated['image_url'];
        }

        $techStack = $request->input('tech_stack', []);
        if (is_string($techStack)) {
            $techStack = array_values(array_filter(array_map('trim', explode(',', $techStack))));
        } elseif (! is_array($techStack)) {
            $techStack = [];
        }

        return [
            'title' => $validated['title'],
            'category' => $validated['category'] ?: null,
            'tag' => $validated['tag'] ?: null,
            'description' => $validated['description'],
            'accent' => $validated['accent'] ?: 'from-[#004DEB] to-[#007FF5]',
            'link_text' => $validated['link_text'] ?: 'Explore project details',
            'link_url' => $validated['link_url'] ?: '/contact-us',
            'client_name' => $validated['client_name'] ?: null,
            'tech_stack' => $techStack,
            'is_featured' => $request->boolean('is_featured'),
            'is_active' => $request->has('is_active') ? $request->boolean('is_active') : true,
            'sort_order' => (int) ($validated['sort_order'] ?? 0),
            'image' => $image,
            'video_url' => ($validated['video_url'] ?? null) ?: null,
        ];
    }

    // -------------------------------------------------------------------------
    // About Us Management
    // -------------------------------------------------------------------------

    public function about(): Response
    {
        return Inertia::render('admin/AboutManager', [
            'content' => $this->cms->get('about'),
        ]);
    }

    // -------------------------------------------------------------------------
    // Careers & Job Applications Management
    // -------------------------------------------------------------------------

    public function careers(): Response
    {
        return Inertia::render('admin/CareersManager', [
            'content' => $this->cms->get('career'),
            'jobs' => CareerJob::orderBy('sort_order')->orderBy('id')->get(),
            'applications' => JobApplication::latest()->get(),
        ]);
    }

    public function storeJob(Request $request): RedirectResponse
    {
        CareerJob::create($this->validatedJobData($request));

        return back();
    }

    public function updateJob(Request $request, CareerJob $job): RedirectResponse
    {
        $job->update($this->validatedJobData($request));

        return back();
    }

    public function destroyJob(CareerJob $job): RedirectResponse
    {
        $job->delete();

        return back();
    }

    private function validatedJobData(Request $request): array
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'department' => ['required', 'string', 'max:120'],
            'location' => ['required', 'string', 'max:180'],
            'type' => ['required', 'string', 'max:80'],
            'experience' => ['nullable', 'string', 'max:100'],
            'req_code' => ['nullable', 'string', 'max:60'],
            'description' => ['required', 'string'],
            'skills' => ['nullable'],
            'is_active' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer'],
        ]);

        $skills = $request->input('skills', []);
        if (is_string($skills)) {
            $skills = array_values(array_filter(array_map('trim', explode(',', $skills))));
        } elseif (! is_array($skills)) {
            $skills = [];
        }

        return [
            'title' => $validated['title'],
            'department' => $validated['department'],
            'location' => $validated['location'],
            'type' => $validated['type'],
            'experience' => $validated['experience'] ?: null,
            'req_code' => $validated['req_code'] ?: null,
            'description' => $validated['description'],
            'skills' => $skills,
            'is_active' => $request->has('is_active') ? $request->boolean('is_active') : true,
            'sort_order' => (int) ($validated['sort_order'] ?? 0),
        ];
    }

    public function updateApplicationStatus(Request $request, JobApplication $application): RedirectResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'string', 'in:new,reviewed,shortlisted,rejected'],
        ]);

        $application->update(['status' => $validated['status']]);

        return back();
    }

    public function destroyApplication(JobApplication $application): RedirectResponse
    {
        $this->media->delete($application->resume_url);
        $application->delete();

        return back();
    }

    public function downloadResume(JobApplication $application): \Symfony\Component\HttpFoundation\Response
    {
        $path = $this->media->resolvePrivatePath($application->resume_url);
        if ($path) {
            return response()->download($path, basename($path));
        }

        if ($application->resume_url && str_starts_with($application->resume_url, 'https://')) {
            return redirect()->away($application->resume_url);
        }

        abort(404, 'Resume file not found.');
    }

    // -------------------------------------------------------------------------
    // Contact Page Management
    // -------------------------------------------------------------------------

    public function contact(): Response
    {
        return Inertia::render('admin/ContactManager', [
            'content' => $this->cms->get('contact'),
        ]);
    }

    public function extraPages(): Response
    {
        return Inertia::render('admin/ExtraPagesManager', [
            'products' => $this->cms->get('products'),
            'industries' => $this->cms->get('industries'),
            'process' => $this->cms->get('process'),
            'faqs' => $this->cms->get('faqs'),
            'legal' => $this->cms->get('legal'),
        ]);
    }
}
