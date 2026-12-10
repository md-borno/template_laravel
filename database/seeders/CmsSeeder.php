<?php

namespace Database\Seeders;

use App\Models\CareerJob;
use App\Models\PageContent;
use App\Models\Project;
use App\Models\ServiceItem;
use App\Services\CmsContentService;
use Illuminate\Database\Seeder;

class CmsSeeder extends Seeder
{
    public function run(): void
    {
        $cms = app(CmsContentService::class);

        foreach ($cms->allDefaults() as $key => $defaults) {
            PageContent::firstOrCreate(
                ['key' => $key],
                ['content' => $defaults]
            );
        }

        if (Project::count() === 0) {
            $projects = [
                [
                    'title' => 'Nexus Cloud Enterprise Portal',
                    'category' => 'Web Architecture',
                    'description' => 'Scalable multi-tenant dashboard and monitoring system handling 100k+ daily transactions.',
                    'tag' => 'Featured',
                    'accent' => 'from-[#004DEB] to-[#007FF5]',
                    'link_text' => 'Explore project details',
                    'link_url' => '/contact-us',
                    'tech_stack' => ['Laravel', 'React', 'Redis', 'AWS'],
                    'is_featured' => true,
                    'is_active' => true,
                    'sort_order' => 1,
                ],
                [
                    'title' => 'FinPay Decentralized Gateway',
                    'category' => 'Fintech & Security',
                    'description' => 'Ultra-secure payment pipeline with microsecond verification times and military-grade encryption.',
                    'tag' => 'High Impact',
                    'accent' => 'from-[#007FF5] to-[#00D0F4]',
                    'link_text' => 'Explore project details',
                    'link_url' => '/contact-us',
                    'tech_stack' => ['Node.js', 'TypeScript', 'PostgreSQL'],
                    'is_featured' => true,
                    'is_active' => true,
                    'sort_order' => 2,
                ],
                [
                    'title' => 'Aero Logistics Fleet Intelligence',
                    'category' => 'Real-time Tracking',
                    'description' => 'IoT telemetry processing engine delivering live route optimization and condition alerting.',
                    'tag' => 'Enterprise',
                    'accent' => 'from-[#00D0F4] to-[#004DEB]',
                    'link_text' => 'Explore project details',
                    'link_url' => '/contact-us',
                    'tech_stack' => ['Go', 'Docker', 'WebSockets'],
                    'is_featured' => false,
                    'is_active' => true,
                    'sort_order' => 3,
                ],
                [
                    'title' => 'Pulse Health Telemedicine Suite',
                    'category' => 'Healthcare SaaS',
                    'description' => 'HIPAA-compliant video consulting and patient record synchronization application.',
                    'tag' => 'Client Success',
                    'accent' => 'from-[#004DEB] to-[#00D0F4]',
                    'link_text' => 'Explore project details',
                    'link_url' => '/contact-us',
                    'tech_stack' => ['Next.js', 'WebRTC', 'Tailwind CSS'],
                    'is_featured' => false,
                    'is_active' => true,
                    'sort_order' => 4,
                ],
            ];

            foreach ($projects as $project) {
                Project::create($project);
            }
        }

        if (ServiceItem::count() === 0) {
            $services = [
                [
                    'title' => 'Custom Software Development',
                    'description' => 'Tailored enterprise and web solutions engineered for high performance, modularity, and scalability.',
                    'icon' => 'Code',
                    'is_featured' => false,
                    'tag' => null,
                    'link_text' => 'Learn more',
                    'link_url' => '/contact-us',
                    'sort_order' => 1,
                ],
                [
                    'title' => 'Cloud Architecture & DevOps',
                    'description' => 'Automated CI/CD pipelines, container orchestration, and high-availability cloud infrastructure.',
                    'icon' => 'Cpu',
                    'is_featured' => true,
                    'tag' => 'Popular',
                    'link_text' => 'Learn more',
                    'link_url' => '/contact-us',
                    'sort_order' => 2,
                ],
                [
                    'title' => 'Web & Mobile Engineering',
                    'description' => 'Full-stack responsive web applications and cross-platform mobile apps with seamless UX.',
                    'icon' => 'Globe',
                    'is_featured' => false,
                    'tag' => null,
                    'link_text' => 'Learn more',
                    'link_url' => '/contact-us',
                    'sort_order' => 3,
                ],
                [
                    'title' => 'System Modernization',
                    'description' => 'Refactor legacy codebases into modern decoupled microservices with minimal downtime.',
                    'icon' => 'Layers',
                    'is_featured' => false,
                    'tag' => null,
                    'link_text' => 'Learn more',
                    'link_url' => '/contact-us',
                    'sort_order' => 4,
                ],
                [
                    'title' => 'Security & Compliance',
                    'description' => 'End-to-end vulnerability audits, data encryption, and compliance-driven architecture.',
                    'icon' => 'ShieldCheck',
                    'is_featured' => false,
                    'tag' => null,
                    'link_text' => 'Learn more',
                    'link_url' => '/contact-us',
                    'sort_order' => 5,
                ],
                [
                    'title' => 'AI & Data Integration',
                    'description' => 'Deploy intelligent automation, LLM pipelines, and actionable predictive data models.',
                    'icon' => 'Sparkles',
                    'is_featured' => true,
                    'tag' => 'Enterprise',
                    'link_text' => 'Learn more',
                    'link_url' => '/contact-us',
                    'sort_order' => 6,
                ],
            ];

            foreach ($services as $svc) {
                ServiceItem::create($svc);
            }
        }

        if (CareerJob::count() === 0) {
            $jobs = [
                [
                    'title' => 'Senior Laravel Developer',
                    'department' => 'Engineering',
                    'location' => 'Dhaka, Bangladesh / Remote',
                    'type' => 'Full-time',
                    'experience' => '2–4 years',
                    'req_code' => 'REQ-109',
                    'description' => 'Architect scalable backend systems, develop robust REST/GraphQL APIs, and lead database optimization using modern Laravel ecosystems.',
                    'skills' => ['Laravel', 'PHP 8.2+', 'MySQL', 'Redis', 'Docker'],
                    'is_active' => true,
                    'sort_order' => 1,
                ],
                [
                    'title' => 'Full Stack React & Inertia Engineer',
                    'department' => 'Engineering',
                    'location' => 'Remote',
                    'type' => 'Full-time',
                    'experience' => '1–3 years',
                    'req_code' => 'REQ-209',
                    'description' => 'Craft responsive, accessible user interfaces using React, TypeScript, Tailwind CSS, and Inertia.js with ultra-fast page transitions.',
                    'skills' => ['React', 'TypeScript', 'Tailwind CSS', 'Inertia.js'],
                    'is_active' => true,
                    'sort_order' => 2,
                ],
                [
                    'title' => 'Senior UI/UX & Product Designer',
                    'department' => 'Design',
                    'location' => 'Remote',
                    'type' => 'Full-time',
                    'experience' => '2–4 years',
                    'req_code' => 'REQ-309',
                    'description' => 'Design intuitive digital interfaces, micro-animations, and complete design systems for enterprise SaaS and high-growth mobile applications.',
                    'skills' => ['Figma', 'Prototyping', 'Design Systems', 'Micro-interactions'],
                    'is_active' => true,
                    'sort_order' => 3,
                ],
                [
                    'title' => 'Cloud DevOps & Infrastructure Engineer',
                    'department' => 'Operations',
                    'location' => 'Remote',
                    'type' => 'Full-time',
                    'experience' => '2+ years',
                    'req_code' => 'REQ-409',
                    'description' => 'Manage automated CI/CD deployment pipelines, container orchestration, AWS/DigitalOcean cloud infrastructure, and security hardening.',
                    'skills' => ['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Linux'],
                    'is_active' => true,
                    'sort_order' => 4,
                ],
            ];

            foreach ($jobs as $job) {
                CareerJob::create($job);
            }
        }
    }
}
