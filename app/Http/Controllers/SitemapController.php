<?php

namespace App\Http\Controllers;

use App\Models\Blog;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Cache;

class SitemapController extends Controller
{
    public function index(): Response
    {
        $baseUrl = rtrim(config('app.url', 'https://codlexa.com'), '/');

        $paths = [
            ['path' => '/', 'changefreq' => 'daily', 'priority' => '1.0'],
            ['path' => '/services', 'changefreq' => 'weekly', 'priority' => '0.9'],
            ['path' => '/services/custom-software-development', 'changefreq' => 'monthly', 'priority' => '0.8'],
            ['path' => '/services/ai-intelligent-automation', 'changefreq' => 'monthly', 'priority' => '0.8'],
            ['path' => '/services/saas-product-development', 'changefreq' => 'monthly', 'priority' => '0.8'],
            ['path' => '/services/websites-e-commerce', 'changefreq' => 'monthly', 'priority' => '0.8'],
            ['path' => '/services/ui-ux-digital-product-design', 'changefreq' => 'monthly', 'priority' => '0.8'],
            ['path' => '/services/cloud-deployment-support', 'changefreq' => 'monthly', 'priority' => '0.8'],
            ['path' => '/products', 'changefreq' => 'weekly', 'priority' => '0.9'],
            ['path' => '/products/codlexa-doctor', 'changefreq' => 'weekly', 'priority' => '0.9'],
            ['path' => '/products/camview', 'changefreq' => 'weekly', 'priority' => '0.8'],
            ['path' => '/products/balcony-garden', 'changefreq' => 'weekly', 'priority' => '0.8'],
            ['path' => '/industries', 'changefreq' => 'monthly', 'priority' => '0.8'],
            ['path' => '/process', 'changefreq' => 'monthly', 'priority' => '0.7'],
            ['path' => '/portfolio', 'changefreq' => 'weekly', 'priority' => '0.9'],
            ['path' => '/about-us', 'changefreq' => 'monthly', 'priority' => '0.8'],
            ['path' => '/faqs', 'changefreq' => 'monthly', 'priority' => '0.7'],
            ['path' => '/career', 'changefreq' => 'weekly', 'priority' => '0.6'],
            ['path' => '/blog', 'changefreq' => 'daily', 'priority' => '0.8'],
            ['path' => '/contact-us', 'changefreq' => 'monthly', 'priority' => '0.8'],
            ['path' => '/privacy', 'changefreq' => 'yearly', 'priority' => '0.4'],
            ['path' => '/cookies', 'changefreq' => 'yearly', 'priority' => '0.4'],
            ['path' => '/terms', 'changefreq' => 'yearly', 'priority' => '0.4'],
            ['path' => '/refund-policy', 'changefreq' => 'yearly', 'priority' => '0.4'],
            ['path' => '/disclaimer', 'changefreq' => 'yearly', 'priority' => '0.4'],
            ['path' => '/acceptable-use', 'changefreq' => 'yearly', 'priority' => '0.4'],
            ['path' => '/ip-notice', 'changefreq' => 'yearly', 'priority' => '0.4'],
        ];

        $staticPages = array_map(fn ($p) => [
            'loc' => $baseUrl . $p['path'],
            'changefreq' => $p['changefreq'],
            'priority' => $p['priority'],
            'lastmod' => null,
        ], $paths);

        $xml = Cache::remember('sitemap_xml', 600, function () use ($baseUrl, $staticPages) {
            $blogPosts = [];
            try {
                $posts = Blog::where('is_published', true)->latest('updated_at')->get();
                foreach ($posts as $post) {
                    $slugOrId = $post->slug ?: $post->id;
                    $blogPosts[] = [
                        'loc' => $baseUrl . '/blog/' . $slugOrId,
                        'changefreq' => 'weekly',
                        'priority' => '0.8',
                        'lastmod' => $post->updated_at ? $post->updated_at->format('Y-m-d') : null,
                    ];
                }
            } catch (\Throwable $e) {
                // Fallback if database is unavailable
            }

            $out = '<?xml version="1.0" encoding="UTF-8"?>' . PHP_EOL;
            $out .= '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . PHP_EOL;

            foreach (array_merge($staticPages, $blogPosts) as $url) {
                $out .= '    <url>' . PHP_EOL;
                $out .= '        <loc>' . htmlspecialchars($url['loc']) . '</loc>' . PHP_EOL;
                if (! empty($url['lastmod'])) {
                    $out .= '        <lastmod>' . $url['lastmod'] . '</lastmod>' . PHP_EOL;
                }
                $out .= '        <changefreq>' . $url['changefreq'] . '</changefreq>' . PHP_EOL;
                $out .= '        <priority>' . $url['priority'] . '</priority>' . PHP_EOL;
                $out .= '    </url>' . PHP_EOL;
            }

            return $out . '</urlset>';
        });

        return response($xml, 200, [
            'Content-Type' => 'application/xml; charset=utf-8',
            'Cache-Control' => 'public, max-age=600',
        ]);
    }
}
