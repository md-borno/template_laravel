<?php

namespace App\Http\Controllers;

use App\Models\ContactUs;
use App\Services\CmsContentService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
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

    public function store(Request $request)
    {
        $validated = $request->validate([
            'full_name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'phone' => ['nullable', 'string', 'max:30'],
            'subject' => ['nullable', 'string', 'max:255'],
            'details' => ['required', 'string'],
        ]);

        ContactUs::create($validated);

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
