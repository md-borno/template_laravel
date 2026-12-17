<?php

namespace App\Http\Middleware;

use App\Models\NotFoundLog;
use App\Models\Visit;
use Closure;
use Illuminate\Http\Request;

class TrackVisit
{
    public function handle(Request $request, Closure $next)
    {
        // Don't track non-GET or prefetch requests
        if (! $request->isMethod('GET') || $request->header('Purpose') === 'prefetch') {
            return $next($request);
        }

        // Ignore admin, internal, and auth routes
        if ($request->is('dashboard*', 'api/*', 'settings*', 'up', 'login', 'dynamic', 'register', 'logout', 'sitemap.xml', 'robots.txt', 'llms.txt', '_debugbar*', 'sanctum/*') || $request->user()) {
            return $next($request);
        }

        // Ignore static asset extensions
        $extension = strtolower(pathinfo($request->path(), PATHINFO_EXTENSION));
        if (in_array($extension, ['js', 'css', 'png', 'jpg', 'jpeg', 'gif', 'svg', 'webp', 'ico', 'woff', 'woff2', 'ttf', 'map'])) {
            return $next($request);
        }

        $response = $next($request);

        $statusCode = $response->getStatusCode();
        $userAgent = $request->userAgent() ?? '';
        $referer = $request->header('referer');
        $host = $request->getHost();
        $path = '/' . ltrim($request->path(), '/');
        $ip = $request->ip() ?? '';
        $sessionKey = $request->hasSession() ? $request->session()->getId() : null;
        $responseTime = defined('LARAVEL_START') ? (int) round((microtime(true) - LARAVEL_START) * 1000) : null;

        // Defer visit & 404 DB writes until after the HTTP response is sent to the client
        app()->terminating(function () use (
            $statusCode,
            $userAgent,
            $referer,
            $host,
            $path,
            $ip,
            $sessionKey,
            $responseTime
        ) {
            try {
                $source = $this->resolveTrafficSource($referer, $host);
                $device = $this->resolveDeviceType($userAgent);
                $browser = $this->resolveBrowser($userAgent);
                $ipHash = substr(hash('sha256', $ip . config('app.key')), 0, 16);
                $sessionId = $sessionKey
                    ? substr(hash('sha256', $sessionKey), 0, 32)
                    : substr(md5($ipHash . $userAgent . date('Y-m-d')), 0, 32);

                Visit::create([
                    'ip' => $ipHash,
                    'path' => $path,
                    'referer' => $referer ? substr($referer, 0, 950) : null,
                    'traffic_source' => $source,
                    'device_type' => $device,
                    'browser' => $browser,
                    'session_id' => $sessionId,
                    'response_time_ms' => $responseTime,
                    'status_code' => $statusCode,
                ]);

                // Opportunistically prune visit logs older than 90 days (approx 1% of requests)
                if (mt_rand(1, 100) === 1) {
                    Visit::where('created_at', '<', now()->subDays(90))->delete();
                    NotFoundLog::where('last_occurred_at', '<', now()->subDays(90))->delete();
                }

                if ($statusCode === 404) {
                    $log = NotFoundLog::firstOrNew(['url' => $path]);
                    $log->referer = $referer ? substr($referer, 0, 950) : null;
                    $log->ip = $ipHash;
                    $log->user_agent = substr($userAgent, 0, 500);
                    $log->hits = ($log->exists ? $log->hits + 1 : 1);
                    $log->last_occurred_at = now();
                    $log->save();
                }
            } catch (\Throwable $e) {
                report($e);
            }
        });

        return $response;
    }

    protected function resolveTrafficSource(?string $referer, string $currentHost): string
    {
        if (empty($referer)) {
            return 'Direct';
        }

        $host = parse_url($referer, PHP_URL_HOST);
        if (! $host || strcasecmp($host, $currentHost) === 0) {
            return 'Direct';
        }

        $host = strtolower($host);

        // Search Engines
        $searchEngines = ['google.', 'bing.', 'yahoo.', 'duckduckgo.', 'baidu.', 'yandex.', 'ecosia.', 'ask.com'];
        foreach ($searchEngines as $engine) {
            if (str_contains($host, $engine)) {
                return 'Search Engines';
            }
        }

        // Social Media
        $socialNetworks = ['facebook.', 'instagram.', 'twitter.', 'x.com', 't.co', 'linkedin.', 'reddit.', 'pinterest.', 'tiktok.', 'threads.net', 'youtube.', 'whatsapp.', 'telegram.'];
        foreach ($socialNetworks as $social) {
            if (str_contains($host, $social)) {
                return 'Social Media';
            }
        }

        return 'Referral Websites';
    }

    protected function resolveDeviceType(string $userAgent): string
    {
        if (preg_match('/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i', $userAgent)) {
            return 'Tablet';
        }
        if (preg_match('/(mobi|ipod|iphone|android|blackberry|iemobile|opera mini)/i', $userAgent)) {
            return 'Mobile';
        }
        return 'Desktop';
    }

    protected function resolveBrowser(string $userAgent): string
    {
        if (str_contains($userAgent, 'Edg/')) return 'Edge';
        if (str_contains($userAgent, 'Chrome/')) return 'Chrome';
        if (str_contains($userAgent, 'Safari/') && !str_contains($userAgent, 'Chrome/')) return 'Safari';
        if (str_contains($userAgent, 'Firefox/')) return 'Firefox';
        if (str_contains($userAgent, 'OPR/') || str_contains($userAgent, 'Opera/')) return 'Opera';
        return 'Other';
    }

    protected function logNotFound(Request $request, ?string $referer): void
    {
        $path = '/' . ltrim($request->path(), '/');
        $log = NotFoundLog::firstOrNew(['url' => $path]);
        $log->referer = $referer ? substr($referer, 0, 950) : null;
        $log->ip = substr(hash('sha256', ($request->ip() ?? '') . config('app.key')), 0, 16);
        $log->user_agent = substr($request->userAgent() ?? '', 0, 500);
        $log->hits = ($log->exists ? $log->hits + 1 : 1);
        $log->last_occurred_at = now();
        $log->save();
    }
}