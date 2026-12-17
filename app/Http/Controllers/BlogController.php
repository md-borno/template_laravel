<?php

namespace App\Http\Controllers;

use App\Models\Blog;
use App\Services\CmsContentService;
use App\Services\MediaUploadService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Inertia\Inertia;

class BlogController extends Controller
{
    public function __construct(
        private MediaUploadService $media,
        private CmsContentService $cms
    ) {}

    public function index()
    {
        return Inertia::render('site/blog', [
            'posts' => Blog::where('is_published', true)->latest()->get(),
            'content' => $this->cms->get('blog'),
        ]);
    }

    public function show(string $post)
    {
        $record = is_numeric($post)
            ? Blog::findOrFail((int) $post)
            : Blog::where('slug', $post)->firstOrFail();

        abort_if(! $record->is_published && ! request()->user()?->isAdmin(), 404);

        return Inertia::render('site/blog-detail', [
            'post' => $record,
            'relatedPosts' => Blog::where('id', '!=', $record->id)
                ->where('is_published', true)
                ->latest()
                ->take(3)
                ->get(),
            'content' => $this->cms->get('blog'),
        ]);
    }

    public function manage()
    {
        return Inertia::render('BlogPage', [
            'posts' => Blog::latest()->get(),
            'content' => $this->cms->get('blog'),
        ]);
    }

    public function store(Request $r)
    {
        Blog::create($this->data($r));
        Cache::forget('sitemap_xml');

        return back();
    }

    public function update(Request $r, Blog $post)
    {
        $data = $this->data($r, $post->image);
        $post->update($data);
        Cache::forget('sitemap_xml');

        return back();
    }

    public function destroy(Blog $post)
    {
        $this->media->delete($post->image);
        $this->deleteLegacyLocalImage($post->image);
        $post->delete();
        Cache::forget('sitemap_xml');

        return back();
    }

    private function data(Request $r, ?string $currentImage = null): array
    {
        $validated = $r->validate([
            'title' => ['required', 'string', 'max:255'],
            'category' => ['nullable', 'string', 'max:100'],
            'author_name' => ['nullable', 'string', 'max:120'],
            'author_role' => ['nullable', 'string', 'max:150'],
            'is_published' => ['nullable', 'boolean'],
            'body' => ['required', 'string'],
            'image' => ['nullable', 'image', 'max:10240'],
            'image_url' => ['nullable', 'string', 'max:1000'],
            'remove_image' => ['nullable', 'boolean'],
        ]);

        $image = $currentImage;

        if ($r->boolean('remove_image')) {
            $this->media->delete($currentImage);
            $this->deleteLegacyLocalImage($currentImage);
            $image = null;
        }

        if ($r->hasFile('image')) {
            if ($currentImage) {
                $this->media->delete($currentImage);
                $this->deleteLegacyLocalImage($currentImage);
            }
            $image = $this->media->upload($r->file('image'), 'blog');
        } elseif ($r->filled('image_url')) {
            $image = $validated['image_url'];
        }

        $isPublished = $r->has('is_published') ? $r->boolean('is_published') : true;

        return [
            'title' => $validated['title'],
            'slug' => \Illuminate\Support\Str::slug($validated['title']) ?: null,
            'category' => ($validated['category'] ?? null) ?: null,
            'author_name' => ($validated['author_name'] ?? null) ?: null,
            'author_role' => ($validated['author_role'] ?? null) ?: null,
            'is_published' => $isPublished,
            'published_at' => $isPublished ? now() : null,
            'body' => $validated['body'],
            'image' => $image,
        ];
    }

    private function deleteLegacyLocalImage(?string $image): void
    {
        if ($image && ! preg_match('#^https?://#', $image) && ! str_starts_with(ltrim($image, '/'), 'icon/')) {
            @unlink(public_path(ltrim($image, '/')));
        }
    }
}
