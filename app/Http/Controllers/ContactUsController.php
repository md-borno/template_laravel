<?php

namespace App\Http\Controllers;

use App\Models\ContactUs;
use App\Services\CmsContentService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class ContactUsController extends Controller
{
    public function __construct(private CmsContentService $cms) {}

    public function index()
    {
        return Inertia::render('site/contact-us', [
            'content' => $this->cms->get('contact'),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        if ($request->filled('website')) {
            return redirect()->back();
        }

        $validated = $request->validate([
            'full_name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'phone' => ['nullable', 'string', 'max:30'],
            'company' => ['nullable', 'string', 'max:160'],
            'inquiry_type' => ['nullable', 'string', 'in:general,project,consultation,quote,partnership'],
            'budget_range' => ['nullable', 'string', 'max:100'],
            'timeline' => ['nullable', 'string', 'max:100'],
            'subject' => ['nullable', 'string', 'max:255'],
            'details' => ['required', 'string', 'max:5000'],
            'consent' => ['accepted'],
        ]);

        unset($validated['consent']);
        ContactUs::create($validated);

        return redirect()->back();
    }

    public function newsletter(Request $request): RedirectResponse
    {
        if ($request->filled('website')) {
            return redirect()->back();
        }

        $validated = $request->validate([
            'email' => ['required', 'email', 'max:255'],
            'consent' => ['accepted'],
        ]);

        $ipHash = substr(hash('sha256', ($request->ip() ?? '') . config('app.key')), 0, 16);

        DB::table('newsletter_subscribers')->updateOrInsert(
            ['email' => strtolower($validated['email'])],
            [
                'ip_hash' => $ipHash,
                'consented_at' => now(),
                'unsubscribed_at' => null,
                'updated_at' => now(),
                'created_at' => now(),
            ]
        );

        return redirect()->back();
    }

    public function list()
    {
        $messages = ContactUs::latest()->paginate(15);

        return Inertia::render('user-messages', [
            'messages' => $messages,
        ]);
    }

    public function toggleRead(ContactUs $message): RedirectResponse
    {
        $message->update(['is_read' => ! $message->is_read]);

        return back();
    }

    public function destroy(ContactUs $message): RedirectResponse
    {
        $message->delete();

        return back();
    }
}
