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
            'site_name' => 'Codlexa',
            'logo_url' => '/icon/codlexa_right.png',
            'logo_alt' => 'Codlexa — Code + Logic + Excellence + AI',
            'og_image' => '/icon/CodLexa_icon.png',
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
                'images' => [
                    [
                        'url' => 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
                        'alt' => 'Digital clinic workflow and patient record interface',
                    ],
                    [
                        'url' => 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
                        'alt' => 'Operations dashboard and business analytics',
                    ],
                    [
                        'url' => 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=800',
                        'alt' => 'Multi-branch monitoring and infrastructure systems',
                    ],
                    [
                        'url' => 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
                        'alt' => 'Custom business software and e-commerce platform',
                    ],
                ],
            ],
            'industries' => [
                'heading_line1' => 'Industries We Serve',
                'heading_highlight' => 'with Practical Systems',
                'cards' => [
                    [
                        'title' => 'Healthcare',
                        'description' => 'Doctors, clinics, diagnostic centres and small hospitals—replacing paper serials and registers with Codlexa Doctor.',
                        'link_text' => 'Explore Solutions',
                        'link_url' => '/portfolio',
                        'image' => 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=600',
                    ],
                    [
                        'title' => 'Security & Surveillance',
                        'description' => 'Multi-branch CCTV businesses monitoring 10–100+ cameras across locations on one screen with Camview.',
                        'link_text' => 'Explore Solutions',
                        'link_url' => '/portfolio',
                        'image' => 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=600',
                    ],
                    [
                        'title' => 'Retail & Showrooms',
                        'description' => 'Chains with multiple locations needing unified billing, branch visibility, staff presence and customer tracking.',
                        'link_text' => 'Explore Services',
                        'link_url' => '/services',
                        'image' => 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=600',
                    ],
                    [
                        'title' => 'Manufacturing & Garments',
                        'description' => 'Factories, warehouses and production units needing operational dashboards, attendance and multi-site oversight.',
                        'link_text' => 'Explore Services',
                        'link_url' => '/services',
                        'image' => 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=600',
                    ],
                    [
                        'title' => 'Education',
                        'description' => 'Schools, colleges and training institutes digitising admissions, student records, notifications and campus visibility.',
                        'link_text' => 'Explore Services',
                        'link_url' => '/services',
                        'image' => 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=600',
                    ],
                    [
                        'title' => 'Real Estate & Housing',
                        'description' => 'Housing societies and property managers automating billing, visitor logs, maintenance requests and alerts.',
                        'link_text' => 'Explore Services',
                        'link_url' => '/services',
                        'image' => 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600',
                    ],
                    [
                        'title' => 'Agriculture & Gardening',
                        'description' => 'Nurseries, plant sellers and home-gardening brands connecting with urban gardeners through Balcony Garden.',
                        'link_text' => 'Explore Solutions',
                        'link_url' => '/portfolio',
                        'image' => 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80&w=600',
                    ],
                    [
                        'title' => 'E-commerce & SMEs',
                        'description' => 'Growing businesses needing custom web applications, admin dashboards, online ordering and workflow automation.',
                        'link_text' => 'Explore Services',
                        'link_url' => '/services',
                        'image' => 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=600',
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
                    'devicon-docker-plain colored',
                    'devicon-linux-plain text-black',
                    'devicon-github-original text-black',
                ],
                'row2_icons' => [
                    'devicon-laravel-original colored',
                    'devicon-react-original colored',
                    'devicon-typescript-plain colored',
                    'devicon-tailwindcss-original colored',
                    'devicon-php-plain colored',
                    'devicon-mysql-plain colored',
                    'devicon-python-plain colored',
                    'devicon-postgresql-plain colored',
                    'devicon-redis-plain colored',
                    'devicon-nginx-original colored',
                ],
            ],
            'founded' => [
                'heading_line1' => 'Founded in 2025.',
                'heading_gradient' => 'Technology That Works for People.',
                'description' => 'Based in Dhaka, Bangladesh and serving both local and international clients, Codlexa builds practical, accessible software that handles complexity behind the scenes so business owners, doctors, and teams can focus on important work.',
                'stats' => [
                    ['from' => 2020, 'to' => 2025, 'suffix' => '', 'label' => 'Year Founded'],
                    ['from' => 0, 'to' => 3, 'suffix' => '', 'label' => 'Own Products Built'],
                    ['from' => 0, 'to' => 6, 'suffix' => '', 'label' => 'Core Services'],
                    ['from' => 0, 'to' => 8, 'suffix' => '', 'label' => 'Industries Served'],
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
                ['name' => 'MySQL / PostgreSQL', 'role' => 'Structured Data', 'category' => 'Database'],
                ['name' => 'AI + Human QA', 'role' => 'Assistive Workflows', 'category' => 'Automation'],
                ['name' => 'Cloud & Backups', 'role' => 'Hosting & Monitoring', 'category' => 'Operations'],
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
}
