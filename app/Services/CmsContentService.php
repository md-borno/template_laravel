<?php

namespace App\Services;

use App\Models\PageContent;
use Illuminate\Support\Facades\Cache;

class CmsContentService
{
    public function get(string $key): array
    {
        $defaults = $this->defaults($key);

        $stored = Cache::remember("cms_page_content_{$key}", 3600, function () use ($key) {
            return PageContent::where('key', $key)->value('content') ?? [];
        });

        return $this->mergeDefaults($defaults, is_array($stored) ? $stored : []);
    }

    public function update(string $key, array $content): array
    {
        $record = PageContent::updateOrCreate(
            ['key' => $key],
            ['content' => $content]
        );

        Cache::forget("cms_page_content_{$key}");

        return $this->mergeDefaults($this->defaults($key), $record->content ?? []);
    }

    /**
     * Merge associative keys recursively, while replacing sequential list arrays directly
     * so admins can add, remove, or reorder list items cleanly.
     */
    private function mergeDefaults(array $defaults, array $stored): array
    {
        $result = $defaults;

        foreach ($stored as $k => $v) {
            if (
                array_key_exists($k, $defaults)
                && is_array($defaults[$k])
                && is_array($v)
                && ! array_is_list($defaults[$k])
                && ! array_is_list($v)
            ) {
                $result[$k] = $this->mergeDefaults($defaults[$k], $v);
            } else {
                $result[$k] = $v;
            }
        }

        return $result;
    }

    public function allDefaults(): array
    {
        return [
            'global' => $this->globalDefaults(),
            'home' => $this->homeDefaults(),
            'services' => $this->servicesDefaults(),
            'portfolio' => $this->portfolioDefaults(),
            'about' => $this->aboutDefaults(),
            'career' => $this->careerDefaults(),
            'blog' => $this->blogDefaults(),
            'contact' => $this->contactDefaults(),
        ];
    }

    public function defaults(string $key): array
    {
        return $this->allDefaults()[$key] ?? [];
    }

    private function globalDefaults(): array
    {
        return [
            'site_name' => 'CODLEXA',
            'logo_url' => '/icon/codlexa_right.png',
            'logo_alt' => 'CODLEXA - Modern Software Engineering',
            'og_image' => '/icon/CodLexa_icon.png',
            'default_seo_title' => 'CODLEXA | Modern Software & Digital Engineering Solutions',
            'default_seo_description' => 'Empowering businesses with custom software development, modern web applications, scalable cloud architecture, and high-performance engineering from CODLEXA.',
            'navbar' => [
                'menu_label' => 'Menu',
                'cta_text' => 'Contact Us',
                'cta_href' => '/contact-us',
                'col1_title' => 'CODLEXA',
                'col1_links' => [
                    ['label' => 'Home', 'href' => '/', 'badge' => ''],
                    ['label' => 'Blog', 'href' => '/blog', 'badge' => ''],
                    ['label' => 'Services', 'href' => '/services', 'badge' => 'NEW'],
                    ['label' => 'Contact', 'href' => '/contact-us', 'badge' => ''],
                ],
                'col1_bottom_links' => [
                    ['label' => 'Docs', 'href' => '/blog'],
                    ['label' => 'FAQ', 'href' => '/services'],
                ],
                'col2_title' => 'Explore',
                'col2_links' => [
                    ['label' => 'Portfolio', 'href' => '/portfolio', 'badge' => '', 'show_count' => true],
                    ['label' => 'About Us', 'href' => '/about-us', 'badge' => ''],
                    ['label' => 'Career', 'href' => '/career', 'badge' => 'HIRING'],
                ],
                'socials' => [
                    'linkedin' => 'https://linkedin.com/company/codlexa',
                    'instagram' => 'https://instagram.com/',
                    'twitter' => 'https://twitter.com/',
                ],
                'promo' => [
                    'kicker' => 'START',
                    'badge' => 'FEATURED',
                    'title' => 'Featured Project',
                    'image' => '',
                    'button_text' => 'More info',
                    'button_href' => '/portfolio',
                ],
            ],
            'footer' => [
                'brand_name' => 'CODLEXA',
                'tagline' => 'We design and build fast, reliable software for businesses that want to grow online.',
                'email' => 'hello@codlexa.com',
                'copyright_text' => 'All rights reserved.',
                'columns' => [
                    [
                        'title' => 'Services',
                        'links' => [
                            ['label' => 'All Services', 'href' => '/services', 'external' => false],
                            ['label' => 'Web Development', 'href' => '/services', 'external' => false],
                            ['label' => 'Custom Software', 'href' => '/services', 'external' => false],
                            ['label' => 'Cloud Architecture', 'href' => '/services', 'external' => false],
                        ],
                    ],
                    [
                        'title' => 'Company',
                        'links' => [
                            ['label' => 'About Us', 'href' => '/about-us', 'external' => false],
                            ['label' => 'Portfolio & Projects', 'href' => '/portfolio', 'external' => false],
                            ['label' => 'Careers', 'href' => '/career', 'external' => false],
                            ['label' => 'Blog & Insights', 'href' => '/blog', 'external' => false],
                            ['label' => 'Contact Us', 'href' => '/contact-us', 'external' => false],
                        ],
                    ],
                    [
                        'title' => 'Connect',
                        'links' => [
                            ['label' => 'GitHub', 'href' => 'https://github.com/codlexa', 'external' => true],
                            ['label' => 'LinkedIn', 'href' => 'https://linkedin.com/company/codlexa', 'external' => true],
                            ['label' => 'Facebook', 'href' => 'https://facebook.com/', 'external' => true],
                        ],
                    ],
                ],
                'bottom_links' => [
                    ['label' => 'Privacy', 'href' => '/privacy'],
                    ['label' => 'Terms', 'href' => '/terms'],
                ],
            ],
        ];
    }

    private function homeDefaults(): array
    {
        return [
            'seo_title' => 'CODLEXA | Modern Software & Digital Engineering Solutions',
            'seo_description' => 'Empowering businesses with custom software development, modern web applications, scalable cloud architecture, and high-performance engineering from CODLEXA.',
            'banner' => [
                'ribbon_title' => 'BUSINESS CONCEPT',
                'heading' => 'DIGITAL SOLUTIONS',
                'description' => 'Build powerful, modern platforms with clean design, seamless interactions, and high-performance engineering built to scale your brand.',
                'hero_image' => '',
                'play_animation' => true,
            ],
            'growth' => [
                'heading' => 'Drive Growth with Our Core Capabilities',
                'capabilities' => [
                    [
                        'title' => 'Staff Augmentation',
                        'description' => 'Instantly scale your team with vetted AI/cloud experts. Pay only for the talent you need, when you need it.',
                        'icon' => 'Heart',
                    ],
                    [
                        'title' => 'Managed Services',
                        'description' => 'End-to-end support for your applications, infrastructure, and digital platforms—so you can shift focus from maintenance to innovation.',
                        'icon' => 'Users',
                    ],
                    [
                        'title' => 'MVP Development',
                        'description' => 'Launch market-ready MVPs in 8-12 weeks. AI-accelerated builds with 40% faster iteration cycles.',
                        'icon' => 'LayoutGrid',
                    ],
                    [
                        'title' => 'Technology Consulting',
                        'description' => 'Cut tech waste by 30% with our strategic audits. Align tools with business goals for maximum ROI.',
                        'icon' => 'Cpu',
                    ],
                    [
                        'title' => 'Digital Transformation',
                        'description' => 'Modernize legacy systems with AI-driven automation. Achieve 50% operational efficiency gains.',
                        'icon' => 'Code',
                    ],
                ],
                'images' => [
                    [
                        'url' => 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800',
                        'alt' => 'Tech Team Collaborating on Software Project',
                    ],
                    [
                        'url' => 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800',
                        'alt' => 'Software Engineering and MVP Development',
                    ],
                    [
                        'url' => 'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&q=80&w=800',
                        'alt' => 'Remote Software Engineering Presentation',
                    ],
                    [
                        'url' => 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800',
                        'alt' => 'Technology Consulting Strategy Meeting',
                    ],
                ],
            ],
            'industries' => [
                'heading_line1' => 'Industries We Power',
                'heading_highlight' => 'with Innovation',
                'cards' => [
                    [
                        'title' => 'EdTech',
                        'description' => 'LMS solutions built with Moodle: live classes, assessments, compliance & reporting to empower learners.',
                        'link_text' => 'Learn More',
                        'link_url' => '/services',
                        'image' => 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=600',
                    ],
                    [
                        'title' => 'Fintech',
                        'description' => 'Secure, scalable fintech & blockchain platforms built to transform payments, lending, and risk management.',
                        'link_text' => 'Learn More',
                        'link_url' => '/services',
                        'image' => 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600',
                    ],
                    [
                        'title' => 'E-Commerce',
                        'description' => 'Transform your store with certified nopCommerce themes, plugins & custom apps for speed, UX & conversion.',
                        'link_text' => 'Learn More',
                        'link_url' => '/services',
                        'image' => 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=600',
                    ],
                    [
                        'title' => 'Pharma',
                        'description' => 'Regulation-first pharma & healthcare software: compliant platforms supporting HCPs, education & analytics.',
                        'link_text' => 'Learn More',
                        'link_url' => '/services',
                        'image' => 'https://images.unsplash.com/photo-1532187863486-abf9db6147d5?auto=format&fit=crop&q=80&w=600',
                    ],
                    [
                        'title' => 'Telecom',
                        'description' => 'Enterprise-grade telecom applications that scale securely to serve millions with reliability & speed.',
                        'link_text' => 'Learn More',
                        'link_url' => '/services',
                        'image' => 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=600',
                    ],
                    [
                        'title' => 'Retail',
                        'description' => 'Smart retail systems streamlining inventory, customer journeys & omnichannel sales for business growth.',
                        'link_text' => 'Learn More',
                        'link_url' => '/services',
                        'image' => 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=600',
                    ],
                    [
                        'title' => 'Software/ITES',
                        'description' => 'Cutting-edge custom software & IT-enabled solutions solving complex problems with innovation & agility.',
                        'link_text' => 'Learn More',
                        'link_url' => '/services',
                        'image' => 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=600',
                    ],
                    [
                        'title' => 'Startups',
                        'description' => 'Lean, fast-moving digital builds for startups: MVPs, product-market fit & scalable tech from day one.',
                        'link_text' => 'Learn More',
                        'link_url' => '/services',
                        'image' => 'https://images.unsplash.com/photo-1556761175-5973dc0f32d7?auto=format&fit=crop&q=80&w=600',
                    ],
                ],
            ],
            'tech_ecosystem' => [
                'heading' => 'Our Technology Ecosystem',
                'description' => 'Leveraging modern, industry-leading frameworks and tools to build scalable, high-performance solutions.',
                'row1_icons' => [
                    'devicon-python-plain colored',
                    'devicon-javascript-plain colored',
                    'devicon-typescript-plain colored',
                    'devicon-go-original-wordmark colored',
                    'devicon-rust-original text-black',
                    'devicon-cplusplus-plain colored',
                    'devicon-java-plain colored',
                    'devicon-swift-plain colored',
                    'devicon-docker-plain colored',
                    'devicon-amazonwebservices-plain-wordmark colored',
                    'devicon-linux-plain text-black',
                    'devicon-github-original text-black',
                ],
                'row2_icons' => [
                    'devicon-react-original colored',
                    'devicon-vuejs-plain colored',
                    'devicon-angularjs-plain colored',
                    'devicon-svelte-plain colored',
                    'devicon-nextjs-plain text-black',
                    'devicon-django-plain colored',
                    'devicon-spring-original colored',
                    'devicon-laravel-original colored',
                    'devicon-tailwindcss-original colored',
                    'devicon-flutter-plain colored',
                    'devicon-kubernetes-plain colored',
                    'devicon-postgresql-plain colored',
                ],
            ],
            'founded' => [
                'heading_line1' => 'Born in 2025.',
                'heading_gradient' => 'Built for the Future.',
                'description' => 'Founded at the intersection of AI and enterprise technology, we started with a simple mission: to eliminate tech waste and accelerate digital transformation for forward-thinking brands. Since our inception in 2025, we have grown from a lean startup team into a global powerhouse of innovators.',
                'stats' => [
                    ['from' => 2000, 'to' => 2025, 'suffix' => '', 'label' => 'Year Founded'],
                    ['from' => 0, 'to' => 50, 'suffix' => '+', 'label' => 'Global Partners'],
                    ['from' => 0, 'to' => 100, 'suffix' => '%', 'label' => 'Bootstrapped'],
                    ['from' => 0, 'to' => 24, 'suffix' => '/7', 'label' => 'Innovation Cycle'],
                ],
            ],
            'process' => [
                'heading_line1' => 'Our Process:',
                'heading_highlight' => 'AI-Optimized, Transparent, Scalable',
                'description' => 'We blend human expertise with AI precision—delivering faster outcomes without compromising security.',
                'cta_text' => 'Schedule a Call',
                'cta_href' => '/contact-us',
                'steps' => [
                    [
                        'id' => '01',
                        'title' => 'AI-Powered Discovery Audit',
                        'subtitle' => 'Zero-risk assessment, tailored roadmap',
                        'items' => [
                            'Free 60-min strategy session to analyze your tech stack',
                            'AI-driven scoping tool estimates time/cost savings',
                            'Receive a GDPR/ISO 2701-compliant project blueprint',
                        ],
                    ],
                    [
                        'id' => '02',
                        'title' => 'Hybrid Team Onboarding',
                        'subtitle' => 'Right talent + AI tools from day one',
                        'items' => [
                            'Match with vetted engineers (800+ experts)',
                            'AI-augmented sprint planning for 30% faster kickoff',
                            'Dedicated PM + automated progress dashboards',
                        ],
                    ],
                    [
                        'id' => '03',
                        'title' => 'Build with AI Guardrails',
                        'subtitle' => 'Code, test, deploy—smarter',
                        'items' => [
                            'AI pair-programming assistants (70% faster dev)',
                            'Self-healing test suites (99.9% reliability)',
                            'Real-time compliance checks (ISO 27001 baked in)',
                        ],
                    ],
                    [
                        'id' => '04',
                        'title' => 'Scale with Confidence',
                        'subtitle' => 'Your growth, automated',
                        'items' => [
                            'AI-optimized cloud deployment',
                            'Continuous performance monitoring + predictive scaling',
                            '90-day post-launch support with AI-driven analytics',
                        ],
                    ],
                ],
            ],
        ];
    }

    private function servicesDefaults(): array
    {
        return [
            'seo_title' => 'Software Engineering & Cloud Services | CODLEXA',
            'seo_description' => 'Discover our full-suite services: custom software engineering, modern web app development, UI/UX design, cloud architecture, and strategic IT consulting.',
            'heading' => 'High-Impact Digital Solutions',
            'subtitle' => 'We build robust, elegant, and future-ready technology products aligned with your strategic objectives.',
            'cta_heading' => 'Ready to accelerate your project?',
            'cta_description' => 'Partner with our dedicated team to turn technical complexity into a competitive advantage.',
            'cta_button_text' => 'Start a Conversation',
            'cta_button_href' => '/contact-us',
        ];
    }

    private function portfolioDefaults(): array
    {
        return [
            'seo_title' => 'Client Projects & Engineering Portfolio | CODLEXA',
            'seo_description' => 'Explore our featured case studies, enterprise applications, and modern digital products built with scalable architecture and precision engineering.',
            'badge' => 'Selected Works',
            'heading' => 'Engineered for Real-World Impact',
            'subtitle' => 'Explore our portfolio of scalable web applications, enterprise platforms, and digital products.',
        ];
    }

    private function aboutDefaults(): array
    {
        return [
            'seo_title' => 'About CODLEXA | Our Mission, Vision & Engineering Team',
            'seo_description' => "Learn about CODLEXA's mission, engineering excellence, and the dedicated software developers building scalable digital systems for modern businesses.",
            'hero_heading_line1' => 'We Build The Engine',
            'hero_heading_gradient' => 'That Scales Your Business',
            'hero_description' => 'We eliminate disjointed vendors. One partner for high-converting Next.js platforms, mission-critical HRM, CRM, POS & ERP systems, and autonomous AI Agents & Fine-Tuned Models.',
            'hero_primary_btn_text' => 'Discover Capabilities',
            'hero_primary_btn_href' => '#capabilities',
            'hero_secondary_btn_text' => 'Simulate AI Workflows',
            'hero_secondary_btn_href' => '#console',
            'metrics' => [
                ['label' => 'Enterprise Systems Built', 'value' => '250+', 'detail' => 'Running global corporate operations'],
                ['label' => 'Autonomous Tasks Run/Mo', 'value' => '4.8M', 'detail' => 'Executed across active agent swarms'],
                ['label' => 'Guaranteed System Uptime', 'value' => '99.99%', 'detail' => 'Zero-fault distributed architecture'],
                ['label' => 'Average Client ROI Multiple', 'value' => '5.2x', 'detail' => 'In operation throughput efficiency'],
            ],
            'capabilities_kicker' => 'Core Architectural Pillars',
            'capabilities_heading' => 'Everything Modern Enterprise Requires',
            'capabilities_subtitle' => 'Engineering durability from user interfaces down to distributed ledgers and neural intelligence.',
            'capabilities' => [
                [
                    'title' => 'Modern Full-Stack & Next.js Platforms',
                    'badge' => 'Next.js 15 / React 19',
                    'icon' => 'Globe',
                    'glow' => 'cyan',
                    'image' => '',
                    'desc' => 'Bespoke web applications engineered with Edge SSR, reactive visual architectures, instantaneous Core Web Vitals, and head-turning animations.',
                    'stack' => ['Server Actions', 'Headless eCommerce', 'Speed Index 100%'],
                ],
                [
                    'title' => 'Enterprise Core: HRM & CRM Systems',
                    'badge' => '.NET Core & Laravel 12',
                    'icon' => 'Database',
                    'glow' => 'indigo',
                    'image' => '',
                    'desc' => 'Mission-critical software engineered to automate multi-branch human resources, payroll pipelines, automated client acquisition, and telemetry.',
                    'stack' => ['Multi-tenant DB', 'Biometric Sync', 'Role-based RBAC'],
                ],
                [
                    'title' => 'Industrial-Strength POS & ERP Software',
                    'badge' => 'Real-time Distributed SQL',
                    'icon' => 'Boxes',
                    'glow' => 'purple',
                    'image' => '',
                    'desc' => 'Full cycle enterprise automation: point-of-sale registers with offline-first capabilities, real-time warehouse inventory sync, and live ledger balancing.',
                    'stack' => ['Hardware Peripherals', 'Offline Ledger', 'Supply Telemetry'],
                ],
                [
                    'title' => 'Autonomous AI Agents & Swarm Bots',
                    'badge' => 'PyTorch / LangChain / RAG',
                    'icon' => 'Bot',
                    'glow' => 'emerald',
                    'image' => '',
                    'desc' => 'Custom-built artificial intelligence: multi-agent collaborative task bots, proprietary model fine-tuning (LoRA), and zero-leakage RAG search.',
                    'stack' => ['Private 70B Models', 'Vector Databases', 'Zero-latency Bots'],
                ],
                [
                    'title' => 'Algorithmic Search & Semantic SEO',
                    'badge' => 'Knowledge Graphs / Core Web',
                    'icon' => 'Zap',
                    'glow' => 'amber',
                    'image' => '',
                    'desc' => 'Technical search domination engineered right into your application code. Automated structured schema, fast server hydration, and conversion pipelines.',
                    'stack' => ['JSON-LD Graphs', 'Dynamic SSG', 'Inbound Velocity'],
                ],
                [
                    'title' => 'High-Resiliency Cloud Architecture',
                    'badge' => 'AWS / Docker / Kubernetes',
                    'icon' => 'ShieldCheck',
                    'glow' => 'rose',
                    'image' => '',
                    'desc' => 'Cloud deployments with auto-healing container topologies, SOC2-ready encryption, real-time telemetry alerting, and zero-downtime rolling deploys.',
                    'stack' => ['Zero-Trust Mesh', 'Kubernetes Clusters', 'Continuous CI/CD'],
                ],
            ],
            'console_kicker' => 'Live Interactive Lab',
            'console_heading' => 'Simulate Autonomous AI & ERP Workflows',
            'console_subtitle' => 'Select an operational layer below to see how our autonomous multi-agent pipelines, fine-tuned private models, and distributed ledgers synchronize in real time.',
            'console_title' => 'Autonomous Systems & Neural Orchestrator',
            'console_subtext' => 'Live architectural simulator • Real-time metrics',
            'console_status' => 'Cluster Status: Verified Normal',
            'tech_kicker' => 'Battle-Tested Architecture',
            'tech_heading' => 'The Technologies Powering Your Scale',
            'technologies' => [
                ['name' => 'Next.js 15', 'role' => 'Full-stack Edge UI', 'category' => 'Frontend'],
                ['name' => 'Laravel 12', 'role' => 'Microservice API', 'category' => 'Backend'],
                ['name' => '.NET 9 (C#)', 'role' => 'Enterprise Core', 'category' => 'High Scale'],
                ['name' => 'PyTorch / Python', 'role' => 'Deep Learning', 'category' => 'AI & Models'],
                ['name' => 'LangChain & RAG', 'role' => 'Agent Swarms', 'category' => 'Automation'],
                ['name' => 'PostgreSQL & Redis', 'role' => 'Vector & Telemetry', 'category' => 'Data Layer'],
            ],
            'cta_badge' => 'Ready For Market Leadership?',
            'cta_heading' => "Let's Engineer Software That Actually Scales Your Bottom Line.",
            'cta_description' => 'Whether you need a custom POS and HRM suite, high-speed Next.js application, or private AI models trained on your business data—we build it right the first time.',
            'cta_primary_text' => 'Start Your Project',
            'cta_primary_href' => '/contact-us',
            'cta_secondary_text' => 'Book Technical Discovery',
            'cta_secondary_href' => 'tel:+18005550199',
        ];
    }

    private function careerDefaults(): array
    {
        return [
            'seo_title' => 'Careers at CODLEXA | Join Our Software Engineering Team',
            'seo_description' => 'Build your career with CODLEXA. Explore open positions for software engineers, frontend developers, and product creators in a high-growth tech environment.',
            'hero_badge' => 'We Are Actively Hiring',
            'hero_heading_line1' => 'Build the future.',
            'hero_heading_gradient' => 'Grow with CODLEXA.',
            'hero_description' => 'We believe great people build world-class technology. Join our dedicated engineering and design team to solve challenging problems and deliver impactful digital products.',
            'hero_button_text' => 'Explore Open Positions ↓',
            'perks' => [
                ['title' => 'High-Impact Work', 'desc' => 'Build products used by tens of thousands of active users worldwide.'],
                ['title' => 'Remote-First Culture', 'desc' => 'Work from anywhere with flexible hours and asynchronous clarity.'],
                ['title' => 'Continuous Growth', 'desc' => 'Annual learning stipend, conference budgets, and mentorship.'],
            ],
            'openings_badge' => 'Current Openings',
            'openings_heading' => 'Find Your Next Challenge',
            'openings_subtitle' => 'Select a role below to review requirements and submit your application.',
            'apply_badge' => 'Direct Application',
            'apply_heading' => 'Start Your Application',
            'apply_description' => 'Select a position above, or submit a general inquiry to introduce yourself to our hiring team.',
            'apply_highlights' => [
                'Transparent, two-stage interview process without trivial puzzle tests',
                'Fast feedback loop — we reply to every applicant within 72 hours',
                'Direct interaction with senior engineering leads and architects',
            ],
        ];
    }

    private function blogDefaults(): array
    {
        return [
            'seo_title' => 'Tech Blog & Engineering Insights | CODLEXA',
            'seo_description' => 'Stay ahead with in-depth articles on software architecture, modern web development, engineering practices, and digital technology trends from CODLEXA.',
            'heading' => 'Our Latest Articles',
            'sidebar_heading' => 'Trending Articles & Updates',
            'featured_badge' => 'Featured',
            'empty_text' => 'No blog posts published yet.',
            'default_author_name' => 'CODLEXA Engineering',
            'default_author_role' => 'Software Architecture & Design',
        ];
    }

    private function contactDefaults(): array
    {
        return [
            'seo_title' => 'Contact CODLEXA | Start Your Next Software Project',
            'seo_description' => 'Connect with CODLEXA today. Discuss your software project requirements, request a consultation, or partner with our expert engineering team.',
            'badge' => 'Get In Touch',
            'heading' => 'Let’s talk about your next project',
            'description' => 'Have an inquiry, an idea, or just want to say hi? Reach out and our team will get back to you within 24 hours.',
            'info_heading' => 'Contact Information',
            'info_subtitle' => 'Feel free to reach out via any of our channels or drop by our office.',
            'address' => "100 Innovation Way, Suite 400\nSilicon Valley, CA 94025, USA",
            'email' => 'hello@example.com',
            'phone' => '+1 (800) 555-0199',
            'hours' => 'Mon – Fri: 9:00 AM – 6:00 PM EST',
            'socials' => [
                'twitter' => 'https://twitter.com',
                'linkedin' => 'https://linkedin.com',
                'github' => 'https://github.com',
                'instagram' => 'https://instagram.com',
            ],
            'map_embed_url' => 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d100939.98555098464!2d-122.50764017940177!3d37.757814996609724!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80859a6d00690021%3A0x4a501367f076adff!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus',
        ];
    }
}
