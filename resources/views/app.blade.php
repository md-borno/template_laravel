<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        @include('partials.google-tag')

        {{-- Inline style to prevent a flash before the application stylesheet loads. --}}
        <style>
            html {
                background-color: #F8FAFC;
            }
        </style>

        <link rel="icon" href="/favicon.ico" sizes="any">
        <link rel="apple-touch-icon" href="/icon/CodLexa.png">

        @php
            $globalSettings = data_get($page, 'props.siteSettings', []);
            $pageContent = data_get($page, 'props.content', []);
            $appName = data_get($globalSettings, 'site_name') ?: config('app.name', 'CODLEXA');
            $component = $page['component'] ?? '';
            $props = $page['props'] ?? [];
            $currentUrl = url()->current();
            $baseUrl = rtrim(url('/'), '/');

            // Determine if current page is private / auth (should be noindexed)
            $isPrivate = str_starts_with($component, 'admin/') || in_array($component, [
                'auth/login',
                'auth/register',
                'auth/forgot-password',
                'auth/reset-password',
                'dashboard',
                'BlogPage',
                'ContactUs',
                'HomePage',
                'RegisterUser',
                'user-messages',
                'settings/appearance',
                'settings/profile',
                'settings/security',
            ]) || request()->is('dashboard*', 'settings*', 'dynamic', 'login', 'register', 'user-messages');

            // Default SEO tags (Home / Global)
            $pageTitle = data_get($pageContent, 'seo_title') ?: data_get($globalSettings, 'default_seo_title', 'CODLEXA | Modern Software & Digital Engineering Solutions');
            $pageDescription = data_get($pageContent, 'seo_description') ?: data_get($globalSettings, 'default_seo_description', 'Empowering businesses with custom software development, modern web applications, scalable cloud architecture, and high-performance engineering from CODLEXA.');
            $ogRaw = data_get($globalSettings, 'og_image');
            if (!$ogRaw || $ogRaw === '/icon/CodLexa_icon.png') {
                $ogRaw = 'og-image.png';
            }
            $pageImage = str_starts_with((string) $ogRaw, 'http') ? $ogRaw : asset(ltrim((string) $ogRaw, '/'));
            $pageImageAlt = $appName . ' — ' . $pageTitle;
            $pageType = 'website';
            $breadcrumbs = [
                ['name' => 'Home', 'url' => $baseUrl],
            ];
            $schemas = [];

            // Route-specific SEO configuration
            if (!empty($props['post'])) {
                $postTitle = data_get($props, 'post.title');
                $postBody = data_get($props, 'post.body');
                $postImage = data_get($props, 'post.image');
                $postCreated = data_get($props, 'post.created_at');
                $postUpdated = data_get($props, 'post.updated_at', $postCreated);

                if ($postTitle) {
                    $pageTitle = \Illuminate\Support\Str::limit($postTitle, 45) . ' | CODLEXA Blog';
                }
                if ($postBody) {
                    $pageDescription = \Illuminate\Support\Str::limit(strip_tags((string) $postBody), 155);
                }
                if ($postImage) {
                    if (preg_match('/drive\.google\.com\/file\/d\/([\w-]+)/', $postImage, $matches) ||
                        preg_match('/drive\.google\.com\/(?:open|uc)\?(?:.*&)?id=([\w-]+)/', $postImage, $matches)) {
                        $pageImage = "https://drive.google.com/thumbnail?id={$matches[1]}&sz=w1600";
                    } elseif (str_starts_with($postImage, 'http://') || str_starts_with($postImage, 'https://')) {
                        $pageImage = $postImage;
                    } else {
                        $pageImage = asset(ltrim($postImage, '/'));
                    }
                }
                $pageType = 'article';
                $breadcrumbs[] = ['name' => 'Blog', 'url' => $baseUrl . '/blog'];
                $breadcrumbs[] = ['name' => (string) $postTitle, 'url' => $currentUrl];

                // Article Schema
                $schemas[] = [
                    '@context' => 'https://schema.org',
                    '@type' => 'Article',
                    'headline' => $postTitle,
                    'description' => $pageDescription,
                    'image' => [$pageImage],
                    'datePublished' => $postCreated ? (is_string($postCreated) ? $postCreated : $postCreated->toIso8601String()) : null,
                    'dateModified' => $postUpdated ? (is_string($postUpdated) ? $postUpdated : $postUpdated->toIso8601String()) : null,
                    'author' => [
                        '@type' => 'Person',
                        'name' => data_get($props, 'post.author_name') ?: $appName,
                    ],
                    'publisher' => [
                        '@type' => 'Organization',
                        'name' => $appName,
                        'url' => $baseUrl,
                        'logo' => [
                            '@type' => 'ImageObject',
                            'url' => asset('icon/CodLexa.png'),
                        ],
                    ],
                    'mainEntityOfPage' => [
                        '@type' => 'WebPage',
                        '@id' => $currentUrl,
                    ],
                ];
            } elseif ($component === 'site/service-detail') {
                $serviceSlug = (string) data_get($props, 'slug', '');
                $serviceSeoMap = [
                    'custom-software-development' => [
                        'title' => 'Custom Software Development | Codlexa',
                        'desc' => 'Bespoke web applications, internal workflow systems, portals, and APIs built cleanly around your business operations.',
                        'name' => 'Custom Software Development',
                    ],
                    'ai-intelligent-automation' => [
                        'title' => 'AI & Intelligent Automation | Codlexa',
                        'desc' => 'Practical AI assistants, structured data extraction, and workflow automation with human review and consent-first design.',
                        'name' => 'AI & Intelligent Automation',
                    ],
                    'saas-product-development' => [
                        'title' => 'SaaS & Product Development | Codlexa',
                        'desc' => 'Multi-tenant SaaS platforms, subscription billing, role-based access, and scalable product engineering from MVP to launch.',
                        'name' => 'SaaS & Product Development',
                    ],
                    'websites-e-commerce' => [
                        'title' => 'Websites & E-commerce | Codlexa',
                        'desc' => 'Fast, SEO-ready business websites, landing pages, and e-commerce storefronts engineered for conversion and clarity.',
                        'name' => 'Websites & E-commerce',
                    ],
                    'ui-ux-digital-product-design' => [
                        'title' => 'UI/UX & Digital Product Design | Codlexa',
                        'desc' => 'Clean, accessible user interfaces, product wireframes, and design systems crafted for everyday usability.',
                        'name' => 'UI/UX & Digital Product Design',
                    ],
                    'cloud-deployment-support' => [
                        'title' => 'Cloud, Deployment & Support | Codlexa',
                        'desc' => 'Production server setup, HTTPS, automated backups, monitoring, and ongoing maintenance for dependable operations.',
                        'name' => 'Cloud, Deployment & Support',
                    ],
                ];
                $matchedService = $serviceSeoMap[$serviceSlug] ?? null;
                $pageTitle = $matchedService['title'] ?? 'Software Engineering & AI Automation Services | Codlexa';
                $pageDescription = $matchedService['desc'] ?? 'Six core services from Codlexa: Custom Software Development, AI & Intelligent Automation, SaaS & Product Development, Websites & E-commerce, UI/UX Design, and Cloud Support.';
                $breadcrumbs[] = ['name' => 'Services', 'url' => $baseUrl . '/services'];
                if ($matchedService) {
                    $breadcrumbs[] = ['name' => $matchedService['name'], 'url' => $currentUrl];
                }
                $schemas[] = [
                    '@context' => 'https://schema.org',
                    '@type' => 'Service',
                    'name' => $matchedService['name'] ?? 'Custom Software Development & AI Automation',
                    'description' => $pageDescription,
                    'provider' => [
                        '@type' => 'Organization',
                        'name' => $appName,
                        'url' => $baseUrl,
                    ],
                ];
            } elseif ($component === 'site/services') {
                $pageTitle = data_get($pageContent, 'seo_title') ?: 'Software Engineering & AI Automation Services | Codlexa';
                $pageDescription = data_get($pageContent, 'seo_description') ?: 'Six core services from Codlexa: Custom Software Development, AI & Intelligent Automation, SaaS & Product Development, Websites & E-commerce, UI/UX Design, and Cloud Support.';
                $breadcrumbs[] = ['name' => 'Services', 'url' => $baseUrl . '/services'];

                $schemas[] = [
                    '@context' => 'https://schema.org',
                    '@type' => 'Service',
                    'serviceType' => 'Custom Software Development & AI Automation',
                    'provider' => [
                        '@type' => 'Organization',
                        'name' => $appName,
                        'url' => $baseUrl,
                    ],
                    'hasOfferCatalog' => [
                        '@type' => 'OfferCatalog',
                        'name' => 'Codlexa Core Services',
                        'itemListElement' => [
                            ['@type' => 'Offer', 'itemOffered' => ['@type' => 'Service', 'name' => 'Custom Software Development']],
                            ['@type' => 'Offer', 'itemOffered' => ['@type' => 'Service', 'name' => 'AI & Intelligent Automation']],
                            ['@type' => 'Offer', 'itemOffered' => ['@type' => 'Service', 'name' => 'SaaS & Product Development']],
                            ['@type' => 'Offer', 'itemOffered' => ['@type' => 'Service', 'name' => 'Websites & E-commerce']],
                            ['@type' => 'Offer', 'itemOffered' => ['@type' => 'Service', 'name' => 'UI/UX & Digital Product Design']],
                            ['@type' => 'Offer', 'itemOffered' => ['@type' => 'Service', 'name' => 'Cloud, Deployment & Support']],
                        ],
                    ],
                ];
            } elseif ($component === 'site/portfolio' || $component === 'site/products') {
                $activeSlug = (string) data_get($props, 'activeSlug', '');
                if ($component === 'site/products' && $activeSlug !== '') {
                    $matchedProduct = collect(data_get($pageContent, 'items', []))
                        ->first(fn ($item) => data_get($item, 'slug') === $activeSlug);
                    if ($matchedProduct) {
                        $pName = data_get($matchedProduct, 'name', 'Codlexa Product');
                        $pageTitle = $pName . ' | Codlexa Products';
                        $pageDescription = \Illuminate\Support\Str::limit(
                            (string) (data_get($matchedProduct, 'summary') ?: data_get($matchedProduct, 'tagline') ?: ''),
                            155
                        );
                        $pImg = data_get($matchedProduct, 'image');
                        if ($pImg) {
                            $pageImage = str_starts_with((string) $pImg, 'http') ? $pImg : asset(ltrim((string) $pImg, '/'));
                        }
                        $breadcrumbs[] = ['name' => 'Products', 'url' => $baseUrl . '/products'];
                        $breadcrumbs[] = ['name' => $pName, 'url' => $currentUrl];
                        $schemas[] = [
                            '@context' => 'https://schema.org',
                            '@type' => 'SoftwareApplication',
                            'name' => $pName,
                            'applicationCategory' => 'BusinessApplication',
                            'operatingSystem' => 'Web',
                            'description' => $pageDescription,
                            'url' => $currentUrl,
                        ];
                    } else {
                        $pageTitle = data_get($pageContent, 'seo_title') ?: 'Products & Portfolio | Codlexa Doctor, Camview & Balcony Garden';
                        $pageDescription = data_get($pageContent, 'seo_description') ?: 'Explore Codlexa’s real products: Codlexa Doctor clinic software, Camview multi-branch CCTV & AI surveillance, and Balcony Garden.';
                        $breadcrumbs[] = ['name' => 'Products & Portfolio', 'url' => $currentUrl];
                    }
                } else {
                    $pageTitle = data_get($pageContent, 'seo_title') ?: 'Products & Portfolio | Codlexa Doctor, Camview & Balcony Garden';
                    $pageDescription = data_get($pageContent, 'seo_description') ?: 'Explore Codlexa’s real products: Codlexa Doctor clinic software, Camview multi-branch CCTV & AI surveillance, and Balcony Garden.';
                    $breadcrumbs[] = ['name' => 'Products & Portfolio', 'url' => $currentUrl];
                }
            } elseif ($component === 'site/industries') {
                $pageTitle = data_get($pageContent, 'seo_title') ?: 'Industries & Solutions | Codlexa';
                $pageDescription = data_get($pageContent, 'seo_description') ?: 'How Codlexa supports Healthcare, Security & Surveillance, Retail, Manufacturing, Education, Real Estate, Agriculture & Gardening, and E-commerce SMEs.';
                $breadcrumbs[] = ['name' => 'Industries', 'url' => $currentUrl];
            } elseif ($component === 'site/process') {
                $pageTitle = data_get($pageContent, 'seo_title') ?: 'Our 8-Step Delivery Process | Codlexa';
                $pageDescription = data_get($pageContent, 'seo_description') ?: 'Transparent 8-step software delivery process and ongoing support model.';
                $breadcrumbs[] = ['name' => 'Our Process', 'url' => $currentUrl];
            } elseif ($component === 'site/faqs') {
                $pageTitle = data_get($pageContent, 'seo_title') ?: 'Frequently Asked Questions | Codlexa';
                $pageDescription = data_get($pageContent, 'seo_description') ?: 'Answers about Codlexa Doctor pricing, Camview camera compatibility, custom software setup, data security, training, support, and cancellation.';
                $breadcrumbs[] = ['name' => 'FAQs', 'url' => $currentUrl];
                $faqEntities = [];
                foreach ((array) data_get($pageContent, 'groups', []) as $grp) {
                    foreach ((array) data_get($grp, 'items', []) as $qa) {
                        if (!empty($qa['q']) && !empty($qa['a'])) {
                            $faqEntities[] = [
                                '@type' => 'Question',
                                'name' => $qa['q'],
                                'acceptedAnswer' => ['@type' => 'Answer', 'text' => $qa['a']],
                            ];
                        }
                    }
                }
                if (count($faqEntities) > 0) {
                    $schemas[] = [
                        '@context' => 'https://schema.org',
                        '@type' => 'FAQPage',
                        'mainEntity' => $faqEntities,
                    ];
                }
            } elseif ($component === 'site/about-us') {
                $pageTitle = data_get($pageContent, 'seo_title') ?: 'About Codlexa | Mission, Vision, Values & Philosophy';
                $pageDescription = data_get($pageContent, 'seo_description') ?: 'Learn about Codlexa’s mission, vision, AI-age philosophy, founder-led approach, and the real products we build in Bangladesh.';
                $breadcrumbs[] = ['name' => 'About Us', 'url' => $currentUrl];
            } elseif ($component === 'site/career') {
                $pageTitle = data_get($pageContent, 'seo_title') ?: 'Careers at Codlexa | Join Our Team';
                $pageDescription = data_get($pageContent, 'seo_description') ?: 'Explore careers at Codlexa. See how we work, what we value, and submit a general application.';
                $breadcrumbs[] = ['name' => 'Careers', 'url' => $currentUrl];
            } elseif ($component === 'site/blog') {
                $pageTitle = data_get($pageContent, 'seo_title') ?: 'Insights & Guides | Codlexa';
                $pageDescription = data_get($pageContent, 'seo_description') ?: 'Practical articles from Codlexa on clinic digitisation, multi-branch surveillance visibility, and AI automation for SMEs.';
                $breadcrumbs[] = ['name' => 'Insights', 'url' => $currentUrl];
            } elseif ($component === 'site/contact-us') {
                $pageTitle = data_get($pageContent, 'seo_title') ?: 'Get a Free Consultation | Contact Codlexa';
                $pageDescription = data_get($pageContent, 'seo_description') ?: 'Contact Codlexa in Dhaka, Bangladesh. Email codlexa.info@gmail.com or call/WhatsApp +880 1706-144654.';
                $breadcrumbs[] = ['name' => 'Contact Us', 'url' => $currentUrl];
            } elseif ($component === 'site/legal') {
                $docKey = (string) data_get($props, 'doc', 'privacy');
                $legalMeta = [
                    'privacy' => ['Privacy Policy', 'How Codlexa collects, uses, and protects your personal and business information.'],
                    'cookies' => ['Cookie Policy', 'How Codlexa uses essential cookies and consent-gated analytics cookies.'],
                    'terms' => ['Terms of Service', 'Terms governing the use of Codlexa websites, products, and software services.'],
                    'refund' => ['Refund Policy', 'Refund and cancellation terms for Codlexa Doctor subscriptions and custom software projects.'],
                    'disclaimer' => ['Disclaimer', 'Important disclaimers regarding AI-assisted tools, medical workflows, and product usage.'],
                    'acceptable-use' => ['Acceptable Use Policy', 'Permitted and prohibited uses of Codlexa platforms, APIs, and surveillance tools.'],
                    'ip-notice' => ['Intellectual Property Notice', 'Copyright, trademarks, and ownership rights for Codlexa software and brand assets.'],
                ];
                $legalTitle = data_get($pageContent, "{$docKey}.title") ?: ($legalMeta[$docKey][0] ?? 'Legal Notice');
                $legalDesc = $legalMeta[$docKey][1] ?? 'Legal policy and compliance information from Codlexa.';
                $pageTitle = $legalTitle . ' | Codlexa';
                $pageDescription = $legalDesc;
                $breadcrumbs[] = ['name' => $legalTitle, 'url' => $currentUrl];
            }

            // Global Organization Schema
            $schemas[] = [
                '@context' => 'https://schema.org',
                '@type' => 'Organization',
                'name' => $appName,
                'url' => $baseUrl,
                'logo' => asset('icon/CodLexa.png'),
                'description' => 'Code + Logic + Excellence + AI — turning manual, scattered business processes into simple digital systems.',
                'contactPoint' => [
                    '@type' => 'ContactPoint',
                    'contactType' => 'customer service',
                    'email' => 'codlexa.info@gmail.com',
                    'telephone' => '+8801706144654',
                    'url' => $baseUrl . '/contact-us',
                ],
            ];

            // Global WebSite Schema
            $schemas[] = [
                '@context' => 'https://schema.org',
                '@type' => 'WebSite',
                'name' => $appName,
                'url' => $baseUrl,
            ];

            // BreadcrumbList Schema
            if (count($breadcrumbs) > 0) {
                $itemList = [];
                foreach ($breadcrumbs as $index => $item) {
                    $itemList[] = [
                        '@type' => 'ListItem',
                        'position' => $index + 1,
                        'name' => $item['name'],
                        'item' => $item['url'],
                    ];
                }
                $schemas[] = [
                    '@context' => 'https://schema.org',
                    '@type' => 'BreadcrumbList',
                    'itemListElement' => $itemList,
                ];
            }
        @endphp

        <!-- Primary Meta Tags -->
        <meta inertia="description" name="description" content="{{ $pageDescription }}">
        <link inertia="canonical" rel="canonical" href="{{ $currentUrl }}">

        <!-- Robots Meta Tag -->
        @if($isPrivate)
            <meta inertia="robots" name="robots" content="noindex, nofollow">
        @else
            <meta inertia="robots" name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
        @endif

        <!-- Open Graph -->
        <meta inertia="og:type" property="og:type" content="{{ $pageType }}">
        <meta inertia="og:locale" property="og:locale" content="en_US">
        <meta inertia="og:site_name" property="og:site_name" content="{{ $appName }}">
        <meta inertia="og:url" property="og:url" content="{{ $currentUrl }}">
        <meta inertia="og:title" property="og:title" content="{{ $pageTitle }}">
        <meta inertia="og:description" property="og:description" content="{{ $pageDescription }}">
        <meta inertia="og:image" property="og:image" content="{{ $pageImage }}">
        <meta inertia="og:image:alt" property="og:image:alt" content="{{ $pageImageAlt }}">
        <meta inertia="og:image:width" property="og:image:width" content="1200">
        <meta inertia="og:image:height" property="og:image:height" content="630">

        <!-- Twitter Card -->
        <meta inertia="twitter:card" name="twitter:card" content="summary_large_image">
        <meta inertia="twitter:title" name="twitter:title" content="{{ $pageTitle }}">
        <meta inertia="twitter:description" name="twitter:description" content="{{ $pageDescription }}">
        <meta inertia="twitter:image" name="twitter:image" content="{{ $pageImage }}">

        @if($component === 'site/home')
            <link rel="preload" as="script" href="/banner/three.min.js">
        @endif

        <!-- Structured Data (JSON-LD) for Search Engines & AI Crawlers -->
        @foreach($schemas as $schema)
            <script type="application/ld+json">
                {!! json_encode($schema, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) !!}
            </script>
        @endforeach

        @fonts

        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        <x-inertia::head>
            <title>{{ $pageTitle }}</title>
        </x-inertia::head>
    </head>
    <body class="font-sans antialiased">
        {{-- Fallback semantic content for crawlers & non-JS search engines --}}
        <noscript>
            <div style="padding: 20px; font-family: sans-serif; background: #fff; color: #111;">
                <h1>{{ $pageTitle }}</h1>
                <p>{{ $pageDescription }}</p>
                <nav aria-label="Main Navigation">
                    <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="/services">Services</a></li>
                        <li><a href="/portfolio">Portfolio</a></li>
                        <li><a href="/about-us">About Us</a></li>
                        <li><a href="/career">Careers</a></li>
                        <li><a href="/blog">Blog & Insights</a></li>
                        <li><a href="/contact-us">Contact Us</a></li>
                    </ul>
                </nav>
                @if(!empty($props['post']))
                    <article>
                        <h2>{{ data_get($props, 'post.title') }}</h2>
                        <div>{!! nl2br(e(data_get($props, 'post.body'))) !!}</div>
                    </article>
                @endif
            </div>
        </noscript>

        <x-inertia::app />
    </body>
</html>
