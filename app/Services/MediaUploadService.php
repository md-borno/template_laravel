<?php

namespace App\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Str;

class MediaUploadService
{
    public function __construct(private GoogleDriveService $drive) {}

    /**
     * Upload a file via Google Drive if configured and reachable,
     * otherwise store locally (in public/uploads/{folder} for public media,
     * or storage/app/private/{folder} for sensitive files like CVs).
     */
    public function upload(UploadedFile $file, string $folder = 'cms', bool $isPublic = true): string
    {
        if (
            config('services.google_drive.client_id')
            && config('services.google_drive.client_secret')
            && config('services.google_drive.refresh_token')
        ) {
            try {
                return $this->drive->upload($file, $isPublic);
            } catch (\Throwable $e) {
                report($e);
            }
        }

        $safeFolder = trim(preg_replace('/[^a-zA-Z0-9_-]/', '', $folder) ?: 'cms', '/');
        // Derive extension from server-inspected MIME type, never raw client filename
        $ext = $file->guessExtension() ?: 'bin';
        $filename = time() . '_' . Str::random(12) . '.' . $ext;

        if (! $isPublic) {
            $targetDir = storage_path("app/private/{$safeFolder}");
            if (! is_dir($targetDir)) {
                @mkdir($targetDir, 0755, true);
            }
            $file->move($targetDir, $filename);

            return "private://{$safeFolder}/{$filename}";
        }

        $targetDir = public_path("uploads/{$safeFolder}");
        if (! is_dir($targetDir)) {
            @mkdir($targetDir, 0755, true);
        }

        $file->move($targetDir, $filename);

        return "/uploads/{$safeFolder}/{$filename}";
    }

    /**
     * Resolve a private:// path to an absolute filesystem path safely.
     */
    public function resolvePrivatePath(?string $storedPath): ?string
    {
        if (! $storedPath || ! str_starts_with($storedPath, 'private://')) {
            return null;
        }

        $rel = ltrim(substr($storedPath, strlen('private://')), '/');
        if ($rel === '' || str_contains($rel, '..')) {
            return null;
        }

        $full = storage_path('app/private/' . $rel);

        return is_file($full) ? $full : null;
    }

    /**
     * Delete a previously uploaded file (Google Drive, private://, or local /uploads/...),
     * safely ignoring built-in /icon/... assets and external stock URLs.
     */
    public function delete(?string $url): void
    {
        if (! $url) {
            return;
        }

        if (str_contains($url, 'drive.google.com')) {
            $this->drive->deleteByUrl($url);
            return;
        }

        if (str_starts_with($url, 'private://')) {
            $path = $this->resolvePrivatePath($url);
            if ($path) {
                @unlink($path);
            }
            return;
        }

        $trimmed = ltrim($url, '/');
        if (str_starts_with($trimmed, 'uploads/')) {
            @unlink(public_path($trimmed));
        }
    }
}
