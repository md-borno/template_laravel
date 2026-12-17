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
            'products' => $this->productsDefaults(),
            'industries' => $this->industriesDefaults(),
            'process' => $this->processDefaults(),
            'about' => $this->aboutDefaults(),
            'career' => $this->careerDefaults(),
            'blog' => $this->blogDefaults(),
            'contact' => $this->contactDefaults(),
            'faqs' => $this->faqsDefaults(),
            'legal' => $this->legalDefaults(),
        ];
    }

    public function defaults(string $key): array
    {
        return $this->allDefaults()[$key] ?? [];
    }

    private function globalDefaults(): array
    {
        return [
            'site_name' => 'Codlexa',
            'logo_url' => '/icon/codlexa_right.png',
            'logo_alt' => 'Codlexa — Code + Logic + Excellence + AI',
            'og_image' => '/og-image.png',
            'default_seo_title' => 'Codlexa | AI-Powered Business Software & Practical Products',
            'default_seo_description' => 'Codlexa turns manual, scattered business processes into simple digital systems. Custom software, AI automation, Codlexa Doctor, Camview, and Balcony Garden.',
            'navbar' => [
                'menu_label' => 'Menu',
                'cta_text' => 'Get a Free Consultation',
                'cta_href' => '/contact-us',
                'col1_title' => 'Codlexa',
                'col1_links' => [
                    ['label' => 'Home', 'href' => '/', 'badge' => ''],
                    ['label' => 'Services', 'href' => '/services', 'badge' => '6 CORE'],
                    ['label' => 'Products & Portfolio', 'href' => '/portfolio', 'badge' => ''],
                    ['label' => 'Get a Free Consultation', 'href' => '/contact-us', 'badge' => ''],
                ],
                'col1_bottom_links' => [
                    ['label' => 'FAQs', 'href' => '/faqs'],
                    ['label' => 'Insights', 'href' => '/blog'],
                ],
                'col2_title' => 'Explore',
                'col2_links' => [
                    ['label' => 'About Us', 'href' => '/about-us', 'badge' => ''],
                    ['label' => 'Careers', 'href' => '/career', 'badge' => ''],
                    ['label' => 'Privacy Policy', 'href' => '/privacy', 'badge' => ''],
                    ['label' => 'Terms of Service', 'href' => '/terms', 'badge' => ''],
                ],
                'socials' => [
                    'linkedin' => '',
                    'instagram' => '',
                    'twitter' => '',
                ],
                'promo' => [
                    'kicker' => 'LIVE PRODUCT',
                    'badge' => 'HEALTHCARE',
                    'title' => 'Codlexa Doctor',
                    'image' => '',
                    'button_text' => 'See Our Products',
                    'button_href' => '/portfolio',
                ],
            ],
            'footer' => [
                'brand_name' => 'Codlexa',
                'tagline' => 'Code + Logic + Excellence + AI — turning manual, scattered business work into simple digital systems.',
                'email' => 'codlexa.info@gmail.com',
                'copyright_text' => 'Codlexa. All rights reserved.',
                'columns' => [
                    [
                        'title' => 'Services',
                        'links' => [
                            ['label' => 'All Services', 'href' => '/services', 'external' => false],
                            ['label' => 'Custom Software Development', 'href' => '/services', 'external' => false],
                            ['label' => 'AI & Intelligent Automation', 'href' => '/services', 'external' => false],
                            ['label' => 'SaaS & Product Development', 'href' => '/services', 'external' => false],
                            ['label' => 'Websites & E-commerce', 'href' => '/services', 'external' => false],
                        ],
                    ],
                    [
                        'title' => 'Company & Products',
                        'links' => [
                            ['label' => 'Products & Portfolio', 'href' => '/portfolio', 'external' => false],
                            ['label' => 'About Us', 'href' => '/about-us', 'external' => false],
                            ['label' => 'FAQs', 'href' => '/faqs', 'external' => false],
                            ['label' => 'Insights', 'href' => '/blog', 'external' => false],
                            ['label' => 'Careers', 'href' => '/career', 'external' => false],
                        ],
                    ],
                    [
                        'title' => 'Contact & Legal',
                        'links' => [
                            ['label' => 'Get a Free Consultation', 'href' => '/contact-us', 'external' => false],
                            ['label' => '+880 1706-144654 (WhatsApp)', 'href' => 'tel:+8801706144654', 'external' => true],
                            ['label' => 'Privacy Policy', 'href' => '/privacy', 'external' => false],
                            ['label' => 'Terms of Service', 'href' => '/terms', 'external' => false],
                            ['label' => 'Refund & Cancellation', 'href' => '/refund-policy', 'external' => false],
                        ],
                    ],
                ],
                'bottom_links' => [
                    ['label' => 'FAQs', 'href' => '/faqs'],
                    ['label' => 'Privacy', 'href' => '/privacy'],
                    ['label' => 'Cookies', 'href' => '/cookies'],
                    ['label' => 'Terms', 'href' => '/terms'],
                    ['label' => 'Refunds', 'href' => '/refund-policy'],
                    ['label' => 'Disclaimer', 'href' => '/disclaimer'],
                ],
            ],
        ];
    }

    private function homeDefaults(): array
    {
        return [
            'seo_title' => 'Codlexa | AI-Powered Business Software & Practical Products',
            'seo_description' => 'We turn messy manual processes into simple digital systems. Explore Codlexa Doctor, Camview, Balcony Garden, and custom software development.',
            'banner' => [
                'ribbon_title' => 'CODE + LOGIC + EXCELLENCE + AI',
                'heading' => 'AI for Everyday Life & Business',
                'description' => 'We turn manual, scattered business processes into simple digital systems—and build real products for healthcare, security, and e-commerce.',
                'hero_image' => '',
                'play_animation' => true,
            ],
            'growth' => [
                'heading' => 'The Problem We Solve & Why Clients Choose Codlexa',
                'capabilities' => [
                    [
                        'title' => 'Replace Paper, Spreadsheets & Guesswork',
                        'description' => 'Many businesses still depend on paper registers, scattered spreadsheets, phone calls and memory. We turn messy processes into simple digital systems so teams work faster and management sees everything clearly.',
                        'icon' => 'Layers',
                    ],
                    [
                        'title' => 'Real Products Built & Operated',
                        'description' => 'We do not just sell coding hours. We have built and operate Codlexa Doctor, Camview, and Balcony Garden—giving clients a team that understands both technology and day-to-day operations.',
                        'icon' => 'LayoutGrid',
                    ],
                    [
                        'title' => 'Founder-Led Startup Advantage',
                        'description' => 'As a focused startup, the founder is directly involved in every engagement—meaning faster decisions, honest communication, practical pricing, and personal support instead of bloated agency layers.',
                        'icon' => 'Users',
                    ],
                    [
                        'title' => 'Practical AI With Human Oversight',
                        'description' => 'We integrate AI where it removes real friction—such as assistive lab-report summaries in Codlexa Doctor and person detection in Camview—always reviewed and confirmed by people.',
                        'icon' => 'Sparkles',
                    ],
                    [
                        'title' => 'Security Built Into Every Product',
                        'description' => 'HTTPS in transit, role-based access control, 2FA and passkey staff login, chamber/branch data separation, audit logs, and scheduled daily backups.',
                        'icon' => 'ShieldCheck',
                    ],
                ],
                'images' => [],
            ],
            'industries' => [
                'heading_line1' => 'Industries We Serve',
                'heading_highlight' => 'with Practical Systems',
                'cards' => [
                    [
                        'title' => 'Healthcare',
                        'description' => 'Doctors, clinics, diagnostic centres and small hospitals—replacing paper serials and registers with Codlexa Doctor.',
                        'link_text' => 'Explore Solutions',
                        'link_url' => '/industries',
                        'image' => '',
                    ],
                    [
                        'title' => 'Security & Surveillance',
                        'description' => 'Multi-branch CCTV businesses monitoring 10–100 cameras across locations on one screen with Camview.',
                        'link_text' => 'Explore Solutions',
                        'link_url' => '/industries',
                        'image' => '',
                    ],
                    [
                        'title' => 'Retail & Showrooms',
                        'description' => 'Chains with multiple locations needing unified branch visibility, staff presence and visitor insights.',
                        'link_text' => 'Explore Services',
                        'link_url' => '/industries',
                        'image' => '',
                    ],
                    [
                        'title' => 'Manufacturing & Garments',
                        'description' => 'Factories, warehouses and production units needing operational dashboards and multi-site oversight.',
                        'link_text' => 'Explore Services',
                        'link_url' => '/industries',
                        'image' => '',
                    ],
                    [
                        'title' => 'Education',
                        'description' => 'Schools, colleges and training institutes digitising records, notifications and campus visibility.',
                        'link_text' => 'Explore Services',
                        'link_url' => '/industries',
                        'image' => '',
                    ],
                    [
                        'title' => 'Real Estate & Housing',
                        'description' => 'Housing societies and property managers automating workflows, alerts and multi-site monitoring.',
                        'link_text' => 'Explore Services',
                        'link_url' => '/industries',
                        'image' => '',
                    ],
                    [
                        'title' => 'Agriculture & Gardening',
                        'description' => 'Nurseries, plant sellers and home-gardening brands connecting with urban gardeners through Balcony Garden.',
                        'link_text' => 'Explore Solutions',
                        'link_url' => '/industries',
                        'image' => '',
                    ],
                    [
                        'title' => 'E-commerce & SMEs',
                        'description' => 'Growing businesses needing custom web applications, admin dashboards, online ordering and automation.',
                        'link_text' => 'Explore Services',
                        'link_url' => '/industries',
                        'image' => '',
                    ],
                ],
            ],
            'tech_ecosystem' => [
                'heading' => 'Our Engineering Stack',
                'description' => 'We build primarily with Laravel/PHP, React + TypeScript, Tailwind CSS, and modern tooling—choosing technology per project for reliability, security, and maintainability. Outcomes first, tools second.',
                'row1_icons' => [
                    'devicon-laravel-original colored',
                    'devicon-php-plain colored',
                    'devicon-react-original colored',
                    'devicon-typescript-plain colored',
                    'devicon-tailwindcss-original colored',
                    'devicon-mysql-plain colored',
                    'devicon-javascript-plain colored',
                    'devicon-github-original text-black',
                ],
                'row2_icons' => [
                    'devicon-laravel-original colored',
                    'devicon-react-original colored',
                    'devicon-typescript-plain colored',
                    'devicon-tailwindcss-original colored',
                    'devicon-php-plain colored',
                    'devicon-mysql-plain colored',
                    'devicon-javascript-plain colored',
                    'devicon-github-original text-black',
                ],
            ],
            'founded' => [
                'heading_line1' => 'Founded in 2025.',
                'heading_gradient' => 'Technology That Works for People.',
                'description' => 'Based in Dhaka, Bangladesh and serving both local and international clients, Codlexa builds practical, accessible software that handles complexity behind the scenes so business owners, doctors, and teams can focus on important work.',
                'stats' => [
                    ['from' => 2025, 'to' => 2025, 'suffix' => '', 'label' => 'Year Founded'],
                    ['from' => 0, 'to' => 3, 'suffix' => '', 'label' => 'Own Products Built'],
                    ['from' => 0, 'to' => 6, 'suffix' => '', 'label' => 'Core Services'],
                    ['from' => 0, 'to' => 8, 'suffix' => '', 'label' => 'Target Industries'],
                ],
            ],
            'process' => [
                'heading_line1' => 'Our 8-Step Delivery Process:',
                'heading_highlight' => 'Clear Scope, Honest Milestones',
                'description' => 'Every custom project follows a documented, transparent process—so you know what is being built, when it will be tested, and how it will be supported after launch.',
                'cta_text' => 'Get a Free Consultation',
                'cta_href' => '/contact-us',
                'steps' => [
                    [
                        'id' => '01',
                        'title' => 'Discovery & Understanding',
                        'subtitle' => 'Business & workflow clarity',
                        'items' => [
                            'Understand your business model, goals, and daily bottlenecks',
                            'Map target users, roles, and real operational requirements',
                        ],
                    ],
                    [
                        'id' => '02',
                        'title' => 'Analysis & Planning',
                        'subtitle' => 'Scope, architecture & timeline',
                        'items' => [
                            'Define clear scope, deliverables, milestones, and budget',
                            'Design system architecture and integration plan before coding',
                        ],
                    ],
                    [
                        'id' => '03',
                        'title' => 'UI/UX Design & Prototyping',
                        'subtitle' => 'Usable, clean interfaces',
                        'items' => [
                            'Map user journeys, wireframes, and visual design systems',
                            'Build interactive prototypes for early feedback',
                        ],
                    ],
                    [
                        'id' => '04',
                        'title' => 'Development & Engineering',
                        'subtitle' => 'Reliable full-stack build',
                        'items' => [
                            'Build with proven technologies like Laravel, React, and TypeScript',
                            'Regular milestone demos and transparent progress reporting',
                        ],
                    ],
                    [
                        'id' => '05',
                        'title' => 'Testing & QA',
                        'subtitle' => 'Functionality, security & reliability',
                        'items' => [
                            'Test core workflows, access controls, and mobile responsiveness',
                            'Verify performance, compatibility, and data validation',
                        ],
                    ],
                    [
                        'id' => '06',
                        'title' => 'Deployment & Launch',
                        'subtitle' => 'Production setup',
                        'items' => [
                            'Configure production hosting, HTTPS, and daily backup schedules',
                            'Smooth go-live ready for real users',
                        ],
                    ],
                    [
                        'id' => '07',
                        'title' => 'Handover & Knowledge Transfer',
                        'subtitle' => 'Training & documentation',
                        'items' => [
                            'Complete documentation and secure credential handover',
                            'User training and operational guidance for your team',
                        ],
                    ],
                    [
                        'id' => '08',
                        'title' => 'Ongoing Support & Improvement',
                        'subtitle' => 'Maintain, monitor & evolve',
                        'items' => [
                            'Bug fixing, security updates, and database maintenance',
                            'Feature enhancements and guidance via phone, WhatsApp, and email',
                        ],
                    ],
                ],
            ],
        ];
    }

    private function servicesDefaults(): array
    {
        return [
            'seo_title' => 'Software Engineering & AI Automation Services | Codlexa',
            'seo_description' => 'Six core services from Codlexa: Custom Software Development, AI & Intelligent Automation, SaaS & Product Development, Websites & E-commerce, UI/UX Design, and Cloud Support.',
            'heading' => 'Six Core Services Built Around Business Outcomes',
            'subtitle' => 'We do not sell inflated lists of buzzwords or programming languages. Every service below is backed by real delivery capability and our own live products.',
            'cta_heading' => 'Ready to replace manual work with a clear system?',
            'cta_description' => 'Tell us about your workflow. We provide a free consultation and a custom quotation scoped around your real needs.',
            'cta_button_text' => 'Get a Free Consultation',
            'cta_button_href' => '/contact-us',
        ];
    }

    private function portfolioDefaults(): array
    {
        return [
            'seo_title' => 'Products & Portfolio | Codlexa Doctor, Camview & Balcony Garden',
            'seo_description' => 'Explore Codlexa’s real products: Codlexa Doctor clinic software, Camview multi-branch CCTV & AI surveillance, and Balcony Garden community marketplace.',
            'badge' => 'Real Products & Proof',
            'heading' => 'Products Built & Operated by Codlexa',
            'subtitle' => 'Codlexa’s strongest proof is that we build and run our own products—solving practical problems in healthcare, multi-branch security, and e-commerce.',
        ];
    }

    private function aboutDefaults(): array
    {
        return [
            'seo_title' => 'About Codlexa | Mission, Vision, Values & Philosophy',
            'seo_description' => 'Learn about Codlexa’s mission, vision, AI-age philosophy, founder-led approach, and the real products we build in Bangladesh for local and international clients.',
            'hero_heading_line1' => 'People Should Not Work Around Technology —',
            'hero_heading_gradient' => 'Technology Should Work for People.',
            'hero_description' => 'In the AI age, Codlexa’s value is not lines of code—it is the business problem solved. We design, integrate, secure, and maintain practical digital systems and intelligent products.',
            'hero_primary_btn_text' => 'See Our Products',
            'hero_primary_btn_href' => '/portfolio',
            'hero_secondary_btn_text' => 'Get a Free Consultation',
            'hero_secondary_btn_href' => '/contact-us',
            'metrics' => [
                ['label' => 'Year Founded', 'value' => '2025', 'detail' => 'Dhaka, Bangladesh'],
                ['label' => 'Real Products', 'value' => '3', 'detail' => 'Healthcare, Security & E-commerce'],
                ['label' => 'Core Services', 'value' => '6', 'detail' => 'Focused, outcome-driven delivery'],
                ['label' => 'Delivery Workflow', 'value' => '8 Steps', 'detail' => 'Discovery to ongoing support'],
            ],
            'capabilities_kicker' => 'Mission, Vision & Values',
            'capabilities_heading' => 'Code + Logic + Excellence + AI',
            'capabilities_subtitle' => 'Think boldly, build intelligently, act responsibly, deliver exceptionally.',
            'capabilities' => [
                [
                    'title' => 'Our Mission',
                    'badge' => 'Simplify Work',
                    'icon' => 'Sparkles',
                    'glow' => 'cyan',
                    'image' => '',
                    'desc' => 'Simplify life and transform how businesses and individuals work through intelligent technology, automation, and practical software that removes repetitive manual tasks.',
                    'stack' => ['Human Creativity + AI', 'Accessible Systems', 'Meaningful Outcomes'],
                ],
                [
                    'title' => 'Our Vision',
                    'badge' => 'Seamless Future',
                    'icon' => 'Globe',
                    'glow' => 'indigo',
                    'image' => '',
                    'desc' => 'A future where technology works seamlessly in the background and makes everyday life simpler—trusted for intelligent, reliable, and impactful solutions.',
                    'stack' => ['People First', 'Quiet Reliability', 'Long-Term Value'],
                ],
                [
                    'title' => 'Our Values',
                    'badge' => 'How We Work',
                    'icon' => 'ShieldCheck',
                    'glow' => 'emerald',
                    'image' => '',
                    'desc' => 'Innovation, simplicity, integrity, and excellence. We take ownership, communicate honestly, and build systems we are proud to support long-term.',
                    'stack' => ['Honesty & Transparency', 'Take Ownership', 'Continuous Learning'],
                ],
                [
                    'title' => 'Founder-Led Advantage',
                    'badge' => 'Direct Involvement',
                    'icon' => 'Users',
                    'glow' => 'purple',
                    'image' => '',
                    'desc' => 'As a startup, we work closely with every client, listen directly, move fast, and keep solutions simple and affordable instead of forcing complicated enterprise bloat.',
                    'stack' => ['Faster Decisions', 'Personal Support', 'Practical Pricing'],
                ],
                [
                    'title' => 'AI-Age Philosophy',
                    'badge' => 'Beyond Coding Hours',
                    'icon' => 'Cpu',
                    'glow' => 'amber',
                    'image' => '',
                    'desc' => 'AI keeps cutting raw coding cost. Businesses still need partners who understand the problem, design the complete solution, manage security, and own the result.',
                    'stack' => ['Problem Understanding', 'End-to-End Ownership', 'Human QA'],
                ],
                [
                    'title' => 'Implemented Security',
                    'badge' => 'Verified Controls',
                    'icon' => 'Database',
                    'glow' => 'rose',
                    'image' => '',
                    'desc' => 'HTTPS in transit, role-based access control, 2FA/passkeys for staff, phone OTP for patients, chamber/branch data separation, audit logs, and daily backups.',
                    'stack' => ['RBAC & 2FA', 'Consent-Based Sharing', 'No Face Recognition'],
                ],
            ],
            'console_kicker' => 'Product Proof',
            'console_heading' => 'How Our Products Work in Practice',
            'console_subtitle' => 'Explore the operational workflows behind Codlexa Doctor, Camview, and Balcony Garden.',
            'console_title' => 'Codlexa Product Architecture Preview',
            'console_subtext' => 'Real product capabilities • Human-confirmed AI',
            'console_status' => 'Live Products: doctor.codlexa.com & garden.codlexa.com',
            'tech_kicker' => 'Proven Engineering Stack',
            'tech_heading' => 'Built for Reliability & Maintainability',
            'technologies' => [
                ['name' => 'Laravel / PHP', 'role' => 'Backend & APIs', 'category' => 'Core Stack'],
                ['name' => 'React + TypeScript', 'role' => 'Interactive UI', 'category' => 'Frontend'],
                ['name' => 'Tailwind CSS', 'role' => 'Design Systems', 'category' => 'UI/UX'],
                ['name' => 'MySQL', 'role' => 'Structured Data', 'category' => 'Database'],
                ['name' => 'AI + Human QA', 'role' => 'Assistive Workflows', 'category' => 'Automation'],
                ['name' => 'Cloud & Backups', 'role' => 'Hosting & Daily Backups', 'category' => 'Operations'],
            ],
            'cta_badge' => 'Start With Clarity',
            'cta_heading' => 'Have a Manual Process That Needs a Simple Digital System?',
            'cta_description' => 'Book a free consultation with Codlexa. We will listen to how your business works today and propose a practical, honest path forward.',
            'cta_primary_text' => 'Get a Free Consultation',
            'cta_primary_href' => '/contact-us',
            'cta_secondary_text' => 'See Our Products',
            'cta_secondary_href' => '/portfolio',
        ];
    }

    private function careerDefaults(): array
    {
        return [
            'seo_title' => 'Careers at Codlexa | Join Our Team',
            'seo_description' => 'Explore careers at Codlexa. See how we work, what we value, and submit a general application to work with our product and engineering team.',
            'hero_badge' => 'Careers at Codlexa',
            'hero_heading_line1' => 'Build Practical Technology.',
            'hero_heading_gradient' => 'Grow With Codlexa.',
            'hero_description' => 'We value ownership, clear thinking, and practical engineering over buzzwords. If you care about building software people genuinely love to use, we would like to hear from you.',
            'hero_button_text' => 'Apply or Send Your Profile ↓',
            'perks' => [
                ['title' => 'Real Product Ownership', 'desc' => 'Work directly on live products like Codlexa Doctor, Camview, and client systems.'],
                ['title' => 'Direct Founder Collaboration', 'desc' => 'Fast decisions, honest feedback, and zero unnecessary bureaucracy.'],
                ['title' => 'Practical Learning', 'desc' => 'Grow across full-stack Laravel, React, TypeScript, UI/UX, and AI workflows.'],
            ],
            'openings_badge' => 'Open Roles',
            'openings_heading' => 'Current Openings & General Applications',
            'openings_subtitle' => 'When specific roles are open they appear below. If no specific opening is listed, you can still submit a general application for future opportunities.',
            'apply_badge' => 'General & Role Application',
            'apply_heading' => 'Submit Your Application',
            'apply_description' => 'Share your CV, portfolio or GitHub link, and tell us what kind of problems you enjoy solving.',
            'apply_highlights' => [
                'We evaluate problem-solving, clarity, and real work over memorised puzzles',
                'Direct review by the founder and technical team',
                'Honest communication on fit, expectations, and next steps',
            ],
        ];
    }

    private function blogDefaults(): array
    {
        return [
            'seo_title' => 'Insights & Guides | Codlexa',
            'seo_description' => 'Practical articles from Codlexa on clinic digitisation, multi-branch surveillance visibility, AI automation for SMEs, and building real software products.',
            'heading' => 'Insights & Practical Guides',
            'sidebar_heading' => 'Topics & Updates',
            'featured_badge' => 'Featured',
            'empty_text' => 'Insights articles are being prepared. Check back soon or explore our products.',
            'default_author_name' => 'Codlexa Team',
            'default_author_role' => 'Product & Engineering',
        ];
    }

    private function contactDefaults(): array
    {
        return [
            'seo_title' => 'Get a Free Consultation | Contact Codlexa',
            'seo_description' => 'Contact Codlexa in Dhaka, Bangladesh. Email codlexa.info@gmail.com or call/WhatsApp +880 1706-144654 for a free consultation on your software project or product demo.',
            'badge' => 'Get a Free Consultation',
            'heading' => 'Let’s Solve Your Business Bottleneck',
            'description' => 'Tell us what is manual, slow, or scattered in your workflow—or ask for a demo of Codlexa Doctor or Camview. We serve clients in Bangladesh and internationally.',
            'info_heading' => 'Contact Details',
            'info_subtitle' => 'Reach out directly via email, phone, or WhatsApp, or send your project details using the form.',
            'address' => "Kuril Bishwa Road, Dhaka\nBangladesh",
            'email' => 'codlexa.info@gmail.com',
            'phone' => '+880 1706-144654 (Phone / WhatsApp)',
            'hours' => 'Bangladesh & International Clients',
            'socials' => [
                'twitter' => '',
                'linkedin' => '',
                'github' => '',
                'instagram' => '',
            ],
            'map_embed_url' => '',
        ];
    }

    private function productsDefaults(): array
    {
        return [
            'seo_title' => 'Products & Case Studies | Codlexa Doctor, Camview & Balcony Garden',
            'seo_description' => 'Real products built and operated by Codlexa: Codlexa Doctor clinic software, Camview multi-branch CCTV & AI surveillance, and Balcony Garden.',
            'heading' => 'Products Built & Operated by Codlexa',
            'subtitle' => 'Our strongest credibility is that we build and run our own software—solving real operational problems in healthcare, multi-branch surveillance, and community e-commerce.',
            'items' => [
                [
                    'slug' => 'codlexa-doctor',
                    'name' => 'Codlexa Doctor',
                    'category' => 'Healthcare SaaS',
                    'status' => 'Live at doctor.codlexa.com',
                    'url' => 'https://doctor.codlexa.com',
                    'background' => 'Designed for private doctors seeing roughly 20–60 patients a day, clinics, diagnostic centres, multi-chamber practices, and small hospitals.',
                    'challenge' => 'Paper registers, manual assistant serials, scattered prescription histories, and disconnected pharmacy/lab workflows slow down consultations and cause lost records.',
                    'solution' => 'Appointments & live patient queue, QR-verified digital prescriptions, medical records/EMR, billing, pharmacy, lab reports, online consultation, patient portal, reminders & follow-ups, plus patient-owned Personal Health records shared only by explicit, selective, time-limited, revocable permission.',
                    'technology' => 'Laravel/PHP, React + TypeScript, Tailwind CSS, MySQL, QR content-hash verification, 2FA/passkeys for staff, phone OTP for patients, and assistive AI lab-report extraction/summaries (doctor-reviewed and consent-recorded).',
                    'outcome' => 'Replaces paper serials and fragmented records with one structured clinic workflow while keeping clinical authority and patient consent central.',
                    'pricing' => [
                        ['plan' => 'Solo Doctor', 'price' => '৳1,999/month', 'note' => 'Yearly billing = 2 months free'],
                        ['plan' => 'Clinic', 'price' => '৳4,999/month', 'note' => 'Yearly billing = 2 months free'],
                        ['plan' => 'Multi-Chamber', 'price' => '৳12,999/month', 'note' => 'Yearly billing = 2 months free'],
                    ],
                ],
                [
                    'slug' => 'camview',
                    'name' => 'Camview',
                    'category' => 'Multi-Branch CCTV & AI Surveillance',
                    'status' => 'In-House Product · Demo Available',
                    'url' => '/contact-us',
                    'background' => 'Built for owners and operations admins managing roughly 10–100 cameras across multiple retail, warehouse, factory, school, or housing branches.',
                    'challenge' => 'Monitoring separate NVR apps per branch wastes time and leaves management without unified visibility into staff presence, zone alerts, or visitor activity.',
                    'solution' => 'All branches’ cameras on one screen: live grid, camera map, person detection, cross-camera appearance-based visitor tracking, staff activity & presence reports, recording & playback, zone alerts, and audit logs.',
                    'technology' => 'Works with existing RTSP cameras, encrypted RTSP credentials at rest, per-user camera access control, and on-premise/client-server processing wherever possible. Strict privacy: no face recognition and no biometric identification.',
                    'outcome' => 'Gives multi-branch owners one operational screen while respecting privacy by avoiding biometric or facial identification.',
                    'pricing' => [],
                ],
                [
                    'slug' => 'balcony-garden',
                    'name' => 'Balcony Garden',
                    'category' => 'Community & E-Commerce',
                    'status' => 'Live at garden.codlexa.com',
                    'url' => 'https://garden.codlexa.com',
                    'background' => 'A community gardening platform and online marketplace for urban apartment and rooftop gardeners, nurseries, and gardening brands.',
                    'challenge' => 'Urban gardeners struggle to find reliable local plants, soil, tubs, grow bags, and practical growing guides in one trustworthy place.',
                    'solution' => 'Combines gardening stories and guides with an online marketplace for plants, soil, tubs, and grow bags supporting cash-on-delivery and WhatsApp ordering, plus seller and advertiser capabilities.',
                    'technology' => 'Laravel/PHP, Tailwind CSS, MySQL, and integrated e-commerce order workflows.',
                    'outcome' => 'Demonstrates Codlexa’s end-to-end capability across content, community, and e-commerce.',
                    'pricing' => [],
                ],
            ],
        ];
    }

    private function industriesDefaults(): array
    {
        return [
            'seo_title' => 'Industries & Solutions | Codlexa',
            'seo_description' => 'How Codlexa supports Healthcare, Security & Surveillance, Retail, Manufacturing, Education, Real Estate, Agriculture & Gardening, and E-commerce SMEs.',
            'heading' => 'Industries We Build Practical Systems For',
            'subtitle' => 'We focus on sectors where manual processes, multi-branch operations, and customer workflows benefit directly from clear software.',
            'items' => [
                ['name' => 'Healthcare', 'challenge' => 'Paper serials, scattered patient files, and manual billing across chambers.', 'solution' => 'Codlexa Doctor for queue, QR prescriptions, EMR, billing, and consent-based patient records.', 'cta_href' => '/products/codlexa-doctor', 'cta_label' => 'View Codlexa Doctor'],
                ['name' => 'Security & Surveillance', 'challenge' => 'Disconnected NVR feeds across multiple branches with no unified activity view.', 'solution' => 'Camview for one-screen multi-branch live grid, person detection, and audit logs without face recognition.', 'cta_href' => '/products/camview', 'cta_label' => 'View Camview'],
                ['name' => 'Retail & Showrooms', 'challenge' => 'Multiple store locations with limited owner visibility into branch activity.', 'solution' => 'Multi-branch operational dashboards, Camview camera oversight, and custom billing/reporting tools.', 'cta_href' => '/services/custom-software-development', 'cta_label' => 'Explore Custom Software'],
                ['name' => 'Manufacturing & Garments', 'challenge' => 'Coordinating floor, warehouse, and multi-site operations on spreadsheets.', 'solution' => 'Custom operational dashboards, branch camera oversight, and workflow automation.', 'cta_href' => '/services/ai-intelligent-automation', 'cta_label' => 'Explore Automation'],
                ['name' => 'Education', 'challenge' => 'Manual communication and fragmented record handling across institutes.', 'solution' => 'Custom web portals, notification automation, and campus camera visibility.', 'cta_href' => '/services/custom-software-development', 'cta_label' => 'Explore Solutions'],
                ['name' => 'Real Estate & Housing', 'challenge' => 'Tracking multi-site property operations, alerts, and resident requests.', 'solution' => 'Custom management dashboards and multi-zone surveillance visibility.', 'cta_href' => '/services/custom-software-development', 'cta_label' => 'Explore Solutions'],
                ['name' => 'Agriculture & Gardening', 'challenge' => 'Connecting nurseries and plant sellers with urban rooftop and balcony gardeners.', 'solution' => 'Balcony Garden marketplace & community platform with COD and WhatsApp ordering.', 'cta_href' => '/products/balcony-garden', 'cta_label' => 'View Balcony Garden'],
                ['name' => 'E-commerce & SMEs', 'challenge' => 'Outgrowing manual WhatsApp/spreadsheet order tracking.', 'solution' => 'Custom e-commerce stores, admin dashboards, and automated customer notifications.', 'cta_href' => '/services/websites-e-commerce', 'cta_label' => 'Explore Websites & E-commerce'],
            ],
        ];
    }

    private function processDefaults(): array
    {
        return [
            'seo_title' => 'Our 8-Step Delivery Process & Support Model | Codlexa',
            'seo_description' => 'See how Codlexa takes software from discovery and planning through UI/UX, engineering, QA, deployment, handover, and ongoing support.',
            'heading' => 'Our 8-Step Delivery Process',
            'subtitle' => 'Clear scope, defined milestones, documented delivery, and post-launch support—so success means a working solution creating real value.',
            'expectations' => [
                'Clear scope and concrete deliverables before development begins',
                'Transparent progress reporting and defined milestone reviews',
                'Quality-tested, documented delivery with secure credential handover',
                'Post-launch support, updates, and backups per agreed plan',
            ],
            'support_items' => [
                'Setup guidance and user training',
                'Bug fixing, software updates, and security updates',
                'Hosting/deployment support, database maintenance, and backup management',
                'Performance optimisation and guidance via phone, WhatsApp, and email',
            ],
        ];
    }

    private function faqsDefaults(): array
    {
        return [
            'seo_title' => 'Frequently Asked Questions | Codlexa',
            'seo_description' => 'Answers about Codlexa Doctor pricing, Camview camera compatibility, custom software setup, data security, training, support, and cancellation.',
            'heading' => 'Frequently Asked Questions',
            'subtitle' => 'Clear answers about Codlexa products, custom software projects, security, and support.',
            'groups' => [
                [
                    'group' => 'Pricing, Setup & Hardware',
                    'items' => [
                        ['q' => 'How much does it cost?', 'a' => 'It depends on the product or plan. Codlexa Doctor starts at ৳1,999/month (Solo Doctor), with Clinic (৳4,999/month) and Multi-Chamber (৳12,999/month) plans. Custom software and Camview are quoted after consultation.'],
                        ['q' => 'How long does setup take?', 'a' => 'Standard products are usually quick after account creation and basic configuration. Custom projects follow an agreed, scope-based timeline.'],
                        ['q' => 'Do we need new hardware?', 'a' => 'Codlexa Doctor needs only a computer, tablet, or smartphone with internet. For Camview, existing cameras and network setup are checked before any new hardware is recommended.'],
                        ['q' => 'How can we pay?', 'a' => 'Methods agreed at purchase — bank transfer, mobile banking, or online payment where available.'],
                        ['q' => 'Can we cancel anytime?', 'a' => 'Yes; the subscription stays active until the end of the current billing period.'],
                    ],
                ],
                [
                    'group' => 'Security, Customisation, Integrations & Support',
                    'items' => [
                        ['q' => 'Is our data safe?', 'a' => 'We use HTTPS, role-based access, audit logs, scheduled daily backups, and chamber/branch data separation. Clients own their data.'],
                        ['q' => 'Can it be customised?', 'a' => 'Yes — features, workflows, reports, and design can follow your business process.'],
                        ['q' => 'Can you integrate with our existing systems?', 'a' => 'In many cases, yes — SMS, email, payment, and other services via available integrations and APIs.'],
                        ['q' => 'Do you provide training?', 'a' => 'Yes — setup guidance and user training so the team can start confidently.'],
                        ['q' => 'What support is included?', 'a' => 'Bug fixing, updates, feature improvements, hosting/deployment support, and help by phone, WhatsApp (+880 1706-144654), and email (codlexa.info@gmail.com).'],
                    ],
                ],
            ],
        ];
    }

    private function legalDefaults(): array
    {
        return [
            'effective_date' => '17 December 2026',
            'review_note' => 'Draft reflecting Codlexa’s submitted positions; subject to formal legal review before final reliance.',
            'docs' => [
                'privacy' => [
                    'title' => 'Privacy Policy',
                    'subtitle' => 'How Codlexa collects, uses, retains, and protects information.',
                    'description' => 'Codlexa Privacy Policy covering website inquiries, anonymised visit logs, Codlexa Doctor records, Camview events, careers CVs, processors, and user rights.',
                    'sections' => [
                        ['heading' => '1. Data We Collect', 'body' => ['Website & Inquiries: Name, email address, phone number, company name, inquiry type, budget range, timeline, project details, and newsletter email where submitted.', 'Careers: Applicant name, email, phone, portfolio link, message, and uploaded CVs stored privately.', 'Product Data: Where applicable, patient and clinic records in Codlexa Doctor, camera footage and AI events in Camview, and payment data handled by payment gateways.', 'Technical & Visit Logs: Anonymised/hashed IP identifiers, request path, browser/device type, and referrer are logged for traffic diagnostics and pruned automatically after 90 days.']],
                        ['heading' => '2. Third-Party Processors', 'body' => ['Codlexa uses infrastructure and service providers including Namecheap (hosting), Cloudflare (DNS/security/CDN), Google Drive (file storage where enabled), LiveKit Cloud (video consultations), Google Analytics (only when you accept analytics cookies), Google Maps embed (only when configured), clinic-connected SMS/email providers, and an AI provider only when a clinic enables AI with recorded patient consent.', 'Camview processing runs on the client’s own server wherever possible. Personal data is never sold.']],
                        ['heading' => '3. Retention & Security', 'body' => ['Website visit and 404 diagnostic logs are pruned after 90 days. Codlexa Doctor and Camview retention follows active account and client-configured settings (with earlier deletion on valid request unless legal/medical duties require keeping).', 'Implemented controls include HTTPS in transit, RBAC, 2FA/passkeys for staff, phone OTP for patients, encrypted provider/RTSP credentials, audit logs, and scheduled daily backups.']],
                        ['heading' => '4. Children & Your Rights', 'body' => ['Our website and B2B services are intended for a general business audience; we do not intentionally collect personal data from children.', 'You may request access, correction, copy/export, restriction, consent withdrawal, or deletion via codlexa.info@gmail.com or +880 1706-144654 (identity verified first). Patients may revoke doctor access to Personal Health records at any time.']],
                    ],
                ],
                'cookies' => [
                    'title' => 'Cookie Policy',
                    'subtitle' => 'Essential cookies and consent-gated analytics used on Codlexa.',
                    'description' => 'Cookie Policy for Codlexa explaining essential session cookies and opt-in Google Analytics.',
                    'sections' => [
                        ['heading' => '1. Essential Cookies', 'body' => ['Essential session and CSRF security cookies are required for forms, navigation, and authenticated admin sessions to operate safely.']],
                        ['heading' => '2. Analytics Cookies (Opt-In Only)', 'body' => ['Google Analytics loads only if GA is configured and you click “Accept Analytics” in the cookie banner. Choosing “Essential Only” keeps analytics disabled. You can clear site storage or cookies anytime in your browser.']],
                    ],
                ],
                'terms' => [
                    'title' => 'Terms of Service',
                    'subtitle' => 'Terms governing use of Codlexa websites, software, and subscriptions.',
                    'description' => 'Terms of Service for Codlexa products and custom software engagements.',
                    'sections' => [
                        ['heading' => '1. Lawful Business Use', 'body' => ['Codlexa services and products are provided for lawful business use only. Clients are responsible for keeping credentials secure and for data accuracy.', 'Access may be suspended or limited for overdue payment after notice.']],
                        ['heading' => '2. Subscriptions & Updates', 'body' => ['Subscription fees are billed in advance. Codlexa may update features, pricing, or terms with notice; continued use constitutes acceptance.']],
                        ['heading' => '3. Ownership & Licence', 'body' => ['Codlexa owns its products, code, designs, trademarks, and underlying technology. Clients receive a limited, non-exclusive, non-transferable licence during active subscription and retain ownership of their own data and records.']],
                    ],
                ],
                'refund' => [
                    'title' => 'Refund & Cancellation Policy',
                    'subtitle' => 'Clear cancellation and refund rules for subscriptions and custom work.',
                    'description' => 'Codlexa Refund and Cancellation Policy for monthly/yearly subscriptions and custom software projects.',
                    'sections' => [
                        ['heading' => '1. Subscriptions', 'body' => ['You may cancel anytime, effective at the end of the current billing period. Monthly fees are non-refundable once the period starts. Yearly plans receive a pro-rata refund for unused full months only if cancelled within the first 30 days.']],
                        ['heading' => '2. Setup & Custom Development', 'body' => ['Setup, customisation, training, and custom-development fees are non-refundable once work has started. If Codlexa discontinues a paid service, any unused prepaid period is refunded via the original or agreed method.']],
                    ],
                ],
                'disclaimer' => [
                    'title' => 'Disclaimer',
                    'subtitle' => 'Important scope boundaries for Codlexa Doctor, Camview, and general services.',
                    'description' => 'Product and service disclaimers for Codlexa software products.',
                    'sections' => [
                        ['heading' => '1. As-Is Service & Liability Cap', 'body' => ['Services are provided “as is / as available” without an uninterrupted or error-free guarantee unless covered by a separate written SLA. Liability is capped at fees paid in the previous three months, with no indirect or consequential loss liability.']],
                        ['heading' => '2. Product Boundaries', 'body' => ['Codlexa Doctor is practice-management software and is not medical advice — doctors remain responsible for clinical decisions, including reviewing any assistive AI output.', 'Camview does not guarantee prevention of theft, crime, accidents, or losses.']],
                    ],
                ],
                'acceptable-use' => [
                    'title' => 'Acceptable Use Policy',
                    'subtitle' => 'Rules for safe and lawful use of Codlexa websites, APIs, and products.',
                    'description' => 'Codlexa Acceptable Use Policy prohibiting misuse, unauthorised access, and unlawful surveillance.',
                    'sections' => [
                        ['heading' => '1. Prohibited Conduct', 'body' => ['Users must not attempt unauthorised access, reverse-engineering, scraping, reselling, malware distribution, or interference with Codlexa infrastructure or other clients’ data.']],
                        ['heading' => '2. Lawful Data & Camera Use', 'body' => ['Clients using Codlexa Doctor or Camview must comply with applicable local laws, patient/visitor notice requirements, and lawful business permissions.']],
                    ],
                ],
                'ip-notice' => [
                    'title' => 'IP & Copyright Notice',
                    'subtitle' => 'Intellectual property ownership for Codlexa products, code, and client deliverables.',
                    'description' => 'Intellectual property and copyright notice for Codlexa.',
                    'sections' => [
                        ['heading' => '1. Codlexa Intellectual Property', 'body' => ['Codlexa owns the Codlexa name, nested-square “C” logo, product interfaces, underlying source code, and reusable libraries/components.']],
                        ['heading' => '2. Client Deliverables & Data', 'body' => ['Clients own their uploaded data, medical/business records, and content. For custom development projects, deliverable ownership transfers after full payment unless agreed otherwise, while Codlexa retains pre-existing tools, libraries, and reusable components.']],
                    ],
                ],
            ],
        ];
    }
}
