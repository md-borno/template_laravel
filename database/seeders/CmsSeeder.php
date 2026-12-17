<?php

namespace Database\Seeders;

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

        // Insert missing CMS keys only — never overwrite existing admin edits
        foreach ($cms->allDefaults() as $key => $defaults) {
            PageContent::firstOrCreate(
                ['key' => $key],
                ['content' => $defaults]
            );
        }

        if (Project::count() === 0) {
            $projects = [
                [
                    'title' => 'Codlexa Doctor',
                    'category' => 'Healthcare SaaS',
                    'description' => 'Clinic and doctor practice management software replacing paper serials and registers: appointments, live patient queue, QR-verified digital prescriptions, EMR, billing, pharmacy, lab reports, online consultation, and patient-owned records. Assistive AI lab-report summaries are doctor-reviewed and consent-recorded. Plans: Solo Doctor ৳1,999/mo · Clinic ৳4,999/mo · Multi-Chamber ৳12,999/mo (yearly billing = 2 months free).',
                    'tag' => 'Live Product',
                    'accent' => 'from-[#004DEB] to-[#00D0F4]',
                    'link_text' => 'Visit doctor.codlexa.com',
                    'link_url' => 'https://doctor.codlexa.com',
                    'tech_stack' => ['Laravel', 'React', 'TypeScript', 'MySQL', 'QR Verification'],
                    'is_featured' => true,
                    'is_active' => true,
                    'sort_order' => 1,
                ],
                [
                    'title' => 'Camview',
                    'category' => 'Multi-Branch CCTV & AI Surveillance',
                    'description' => 'All branches’ cameras on one screen for owners and admins managing 10–100 cameras across locations: live grid, camera map, person detection, cross-camera appearance-based visitor tracking, staff activity & presence reports, recording & playback, zone alerts, and audit logs. Built with strict privacy: no face recognition and no biometric identification.',
                    'tag' => 'In-House Product',
                    'accent' => 'from-[#0038B8] to-[#004DEB]',
                    'link_text' => 'Request a Demo',
                    'link_url' => '/contact-us',
                    'tech_stack' => ['RTSP / Existing Cameras', 'Person Detection', 'RBAC', 'Audit Logs'],
                    'is_featured' => true,
                    'is_active' => true,
                    'sort_order' => 2,
                ],
                [
                    'title' => 'Balcony Garden',
                    'category' => 'Community & E-Commerce',
                    'description' => 'Community gardening platform and online marketplace for urban balcony and rooftop gardeners—featuring gardening stories and guides, plants, soil, tubs and grow bags, cash-on-delivery / WhatsApp online ordering, and seller & advertiser capabilities.',
                    'tag' => 'Live Product',
                    'accent' => 'from-[#007FF5] to-[#00D0F4]',
                    'link_text' => 'Visit garden.codlexa.com',
                    'link_url' => 'https://garden.codlexa.com',
                    'tech_stack' => ['Laravel', 'Tailwind CSS', 'E-Commerce', 'Community'],
                    'is_featured' => true,
                    'is_active' => true,
                    'sort_order' => 3,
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
                    'description' => 'Custom business software, web applications, admin panels, management dashboards, online booking, billing & payment systems, and operational reporting—proven in Codlexa Doctor, Camview, and Balcony Garden.',
                    'icon' => 'Code',
                    'is_featured' => true,
                    'tag' => 'Core Service',
                    'link_text' => 'Get a Free Consultation',
                    'link_url' => '/contact-us',
                    'sort_order' => 1,
                ],
                [
                    'title' => 'AI & Intelligent Automation',
                    'description' => 'Practical AI feature integration, business process automation, and SMS, email & WhatsApp notifications—such as assistive doctor-confirmed lab-report summaries and Camview person detection.',
                    'icon' => 'Sparkles',
                    'is_featured' => true,
                    'tag' => 'Core Service',
                    'link_text' => 'Get a Free Consultation',
                    'link_url' => '/contact-us',
                    'sort_order' => 2,
                ],
                [
                    'title' => 'SaaS & Product Development',
                    'description' => 'End-to-end SaaS product strategy, architecture, build, launch, and iteration—backed by our experience building and operating our own healthcare, surveillance, and marketplace products.',
                    'icon' => 'Layers',
                    'is_featured' => true,
                    'tag' => 'Core Service',
                    'link_text' => 'Get a Free Consultation',
                    'link_url' => '/contact-us',
                    'sort_order' => 3,
                ],
                [
                    'title' => 'Websites & E-commerce',
                    'description' => 'Fast, clear company websites, landing pages, e-commerce stores, and online marketplaces with admin-editable CMS control—like Balcony Garden and codlexa.com.',
                    'icon' => 'Globe',
                    'is_featured' => true,
                    'tag' => 'Core Service',
                    'link_text' => 'Get a Free Consultation',
                    'link_url' => '/contact-us',
                    'sort_order' => 4,
                ],
                [
                    'title' => 'UI/UX & Digital Product Design',
                    'description' => 'Clean interface design, reusable design systems, and interactive prototypes focused on clarity for real users—demonstrated across our product interfaces.',
                    'icon' => 'LayoutGrid',
                    'is_featured' => true,
                    'tag' => 'Core Service',
                    'link_text' => 'Get a Free Consultation',
                    'link_url' => '/contact-us',
                    'sort_order' => 5,
                ],
                [
                    'title' => 'Cloud, Deployment & Support',
                    'description' => 'Production deployment, maintenance, technical support, database backups, performance optimisation, and direct guidance via phone, WhatsApp, and email.',
                    'icon' => 'ShieldCheck',
                    'is_featured' => true,
                    'tag' => 'Core Service',
                    'link_text' => 'Get a Free Consultation',
                    'link_url' => '/contact-us',
                    'sort_order' => 6,
                ],
            ];

            foreach ($services as $svc) {
                ServiceItem::create($svc);
            }
        }
    }
}
