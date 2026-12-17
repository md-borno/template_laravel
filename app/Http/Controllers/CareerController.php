<?php

namespace App\Http\Controllers;

use App\Models\CareerJob;
use App\Models\JobApplication;
use App\Services\CmsContentService;
use App\Services\MediaUploadService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CareerController extends Controller
{
    public function __construct(
        private CmsContentService $cms,
        private MediaUploadService $media
    ) {}

    public function index()
    {
        return Inertia::render('site/career', [
            'content' => $this->cms->get('career'),
            'jobs' => CareerJob::where('is_active', true)
                ->orderBy('sort_order')
                ->orderBy('id')
                ->get(),
        ]);
    }

    public function apply(Request $request): RedirectResponse
    {
        // Honeypot check against automated bots
        if ($request->filled('website')) {
            return back();
        }

        $validated = $request->validate([
            'career_job_id' => ['nullable', 'integer', 'exists:career_jobs,id'],
            'job_title' => ['required', 'string', 'max:255'],
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'phone' => ['nullable', 'string', 'max:50'],
            'portfolio' => ['nullable', 'url', 'max:500'],
            'resume' => ['nullable', 'file', 'mimes:pdf,doc,docx', 'max:10240'],
            'message' => ['nullable', 'string', 'max:5000'],
            'consent' => ['accepted'],
        ]);

        $jobTitle = $validated['job_title'];
        if (! empty($validated['career_job_id'])) {
            $job = CareerJob::find($validated['career_job_id']);
            if ($job) {
                $jobTitle = $job->title;
            }
        }

        $resumeUrl = null;
        if ($request->hasFile('resume')) {
            $resumeUrl = $this->media->upload($request->file('resume'), 'resumes', false);
        }

        JobApplication::create([
            'career_job_id' => $validated['career_job_id'] ?? null,
            'job_title' => $jobTitle,
            'name' => $validated['name'],
            'email' => $validated['email'],
            'phone' => $validated['phone'] ?? null,
            'portfolio' => $validated['portfolio'] ?? null,
            'resume_url' => $resumeUrl,
            'message' => $validated['message'] ?? null,
            'status' => 'new',
        ]);

        return back();
    }
}
