<?php

namespace App\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Str;

class MediaUploadService
{
    public function __construct(private GoogleDriveService $drive) {}

    /**
     * Upload a file via Google Drive if configured and reachable,
     * otherwise store locally in public/uploads/{folder} so uploads always succeed.
     */
    public function upload(UploadedFile $file, string $folder = 'cms'): string
    {
        if (
            config('services.google_drive.client_id')
            && config('services.google_drive.client_secret')
            && config('services.google_drive.refresh_token')
        ) {
            try {
                return $this->drive->upload($file);
            } catch (\Throwable $e) {
                report($e);
            }
        }

        $safeFolder = trim($folder, '/');
        $targetDir = public_path("uploads/{$safeFolder}");
        if (! is_dir($targetDir)) {
            @mkdir($targetDir, 0755, true);
        }

        $ext = $file->getClientOriginalExtension() ?: 'bin';
        $filename = time() . '_' . Str::random(8) . '.' . $ext;
        $file->move($targetDir, $filename);

        return "/uploads/{$safeFolder}/{$filename}";
    }

    /**
     * Delete a previously uploaded file (Google Drive or local /uploads/...),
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

        $trimmed = ltrim($url, '/');
        if (str_starts_with($trimmed, 'uploads/')) {
            @unlink(public_path($trimmed));
        }
    }
}
