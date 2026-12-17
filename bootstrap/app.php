<?php

use App\Http\Middleware\EnsureAdmin;
use App\Http\Middleware\HandleInertiaRequests;
use App\Http\Middleware\TrackVisit;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets;
use Illuminate\Http\Request;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->encryptCookies(except: ['sidebar_state']);

        $middleware->alias([
            'admin' => EnsureAdmin::class,
        ]);

        $middleware->web(append: [
            HandleInertiaRequests::class,
            AddLinkHeadersForPreloadedAssets::class,
            TrackVisit::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('api/*') || $request->expectsJson(),
        );

        $exceptions->renderable(function (\Symfony\Component\HttpKernel\Exception\NotFoundHttpException $e, Request $request) {
            try {
                $path = '/' . ltrim($request->path(), '/');
                $log = \App\Models\NotFoundLog::firstOrNew(['url' => $path]);
                $referer = $request->header('referer');
                $log->referer = $referer ? substr($referer, 0, 950) : null;
                $log->ip = substr(hash('sha256', ($request->ip() ?? '') . config('app.key')), 0, 16);
                $log->user_agent = substr($request->userAgent() ?? '', 0, 500);
                $log->hits = ($log->exists ? $log->hits + 1 : 1);
                $log->last_occurred_at = now();
                $log->save();
            } catch (\Throwable $th) {
                // Ignore analytics errors
            }
            return null; // Continue with default 404 response
        });
    })->create();
