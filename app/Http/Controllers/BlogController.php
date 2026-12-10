<?php

namespace App\Http\Controllers;

use App\Models\Blog;
use App\Services\CmsContentService;
use App\Services\MediaUploadService;
use Illuminate\Http\Request;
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

    public function show(Blog $post)
    {
        abort_if(! $post->is_published && ! auth()->check(), 404);

        return Inertia::render('site/blog-detail', [
            'post' => $post,
            'relatedPosts' => Blog::where('id', '!=', $post->id)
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

        return back();
    }

    public function update(Request $r, Blog $post)
    {
        $data = $this->data($r, $post->image);
        $post->update($data);

        return back();
    }

    public function destroy(Blog $post)
    {
        $this->media->delete($post->image);
        $this->deleteLegacyLocalImage($post->image);
        $post->delete();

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

        return [
            'title' => $validated['title'],
            'category' => $validated['category'] ?: null,
            'author_name' => $validated['author_name'] ?: null,
            'author_role' => $validated['author_role'] ?: null,
            'is_published' => $r->has('is_published') ? $r->boolean('is_published') : true,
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
