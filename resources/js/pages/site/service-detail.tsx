import { Link } from '@inertiajs/react';
import Seo from '@/components/seo';
import SiteNavbar from '@/components/site-navbar';
import SiteFooter from '@/components/site-footer';
import { CheckCircle2 } from 'lucide-react';

interface ServiceDetailData {
    slug: string;
    title: string;
    audience: string;
    painPoints: string[];
    deliverables: string[];
    approach: string;
    benefits: string[];
    proof: string;
    faqs: { q: string; a: string }[];
}

const SERVICE_CATALOG: Record<string, ServiceDetailData> = {
    'custom-software-development': {
        slug: 'custom-software-development',
        title: 'Custom Software Development',
        audience: 'Businesses replacing paper registers, spreadsheets, and disconnected tools with one clear digital system.',
        painPoints: [
            'Manual data entry across notebooks, Excel sheets, and phone calls',
            'Lost customer or patient records and no real-time owner visibility',
            'Repetitive billing, booking, and reporting errors',
        ],
        deliverables: [
            'Custom business software and web applications',
            'Admin panels and role-based management dashboards',
            'Online booking, billing, and payment integrations',
            'Operational reports, analytics, and audit logs',
        ],
        approach: 'We follow our 8-step delivery process: discovery, scope & architecture planning, UI/UX prototyping, Laravel/React engineering, QA testing, production deployment, handover training, and ongoing support.',
        benefits: [
            'Faster daily team workflows with fewer manual handoffs',
            'Clear visibility for owners and management from one screen',
            'Maintainable codebase built around your actual process',
        ],
        proof: 'Proven across Codlexa Doctor, Camview, and Balcony Garden.',
        faqs: [
            { q: 'How is custom software priced?', a: 'After a free consultation, we define the scope and provide a clear custom quotation.' },
            { q: 'Do we own our data?', a: 'Yes. Clients retain full ownership of their data, records, and content.' },
        ],
    },
    'ai-intelligent-automation': {
        slug: 'ai-intelligent-automation',
        title: 'AI & Intelligent Automation',
        audience: 'Clinics and growing businesses looking to automate repetitive manual work without losing human control.',
        painPoints: [
            'Time spent manually reading, summarising, or re-typing documents',
            'Missed follow-ups and manual SMS, email, or WhatsApp reminders',
            'Lack of automated activity alerts across operations',
        ],
        deliverables: [
            'Practical AI feature integration with human review & consent',
            'Business process and notification automation (SMS, email, WhatsApp)',
            'Activity analytics and assistive document summaries',
        ],
        approach: 'We integrate AI only where it solves a real operational bottleneck—always with human oversight and QA rather than hype.',
        benefits: [
            'Less repetitive manual work for staff and operators',
            'Consistent, timely notifications for customers and patients',
            'Human-confirmed AI outputs without exaggerated accuracy claims',
        ],
        proof: 'Assistive, doctor-confirmed lab-report summaries in Codlexa Doctor; person detection and activity alerts in Camview.',
        faqs: [
            { q: 'Does AI replace human decision-making?', a: 'No. In Codlexa Doctor, AI output is assistive only and always reviewed and confirmed by the doctor.' },
        ],
    },
    'saas-product-development': {
        slug: 'saas-product-development',
        title: 'SaaS & Product Development',
        audience: 'Founders and healthcare/business operators building subscription software products.',
        painPoints: [
            'Unclear product scope and bloated feature roadmaps',
            'Multi-tenant access control and subscription billing complexity',
            'Poor user adoption from overly complicated interfaces',
        ],
        deliverables: [
            'Product strategy, scope definition, and MVP architecture',
            'Multi-tenant SaaS build with role-based access control',
            'Subscription workflows, launch setup, and iterative improvements',
        ],
        approach: 'We apply the exact lessons from building and operating Codlexa Doctor, Camview, and Balcony Garden.',
        benefits: [
            'Practical product decisions informed by real live SaaS operations',
            'Clean separation of tenant/chamber/branch data',
            'Founder-to-founder communication and fast iteration',
        ],
        proof: 'Codlexa Doctor (doctor.codlexa.com), Camview, and Balcony Garden (garden.codlexa.com).',
        faqs: [
            { q: 'Can we start with a focused first release?', a: 'Yes. We scope a clear initial release and iterate based on real user feedback.' },
        ],
    },
    'websites-e-commerce': {
        slug: 'websites-e-commerce',
        title: 'Websites & E-commerce',
        audience: 'Businesses, nurseries, and brands needing fast, conversion-focused websites or online stores.',
        painPoints: [
            'Outdated websites that cannot be updated without a developer',
            'Slow mobile pages and unclear service/product messaging',
            'Manual order tracking via phone calls and chat messages',
        ],
        deliverables: [
            'Company websites and high-clarity landing pages',
            'E-commerce stores and online marketplaces (including COD / WhatsApp flows)',
            'Admin-editable CMS panels for updating text, services, and posts',
        ],
        approach: 'We build clean, fast, SEO-ready web platforms using Laravel, React, and Tailwind CSS with full admin panel control.',
        benefits: [
            'Update pages, projects, and articles directly from the admin panel',
            'Clear conversion paths leading visitors to consultation or ordering',
            'Fast mobile reading and structured SEO metadata',
        ],
        proof: 'Balcony Garden marketplace (garden.codlexa.com) and the Codlexa company CMS.',
        faqs: [
            { q: 'Can we edit all website content ourselves?', a: 'Yes. Our CMS architecture lets you manage pages, services, products, and blog posts from the admin panel.' },
        ],
    },
    'ui-ux-digital-product-design': {
        slug: 'ui-ux-digital-product-design',
        title: 'UI/UX & Digital Product Design',
        audience: 'Teams whose software feels cluttered, hard to learn, or visually dated.',
        painPoints: [
            'Staff needing long training just to complete basic tasks',
            'Inconsistent screens across modules',
            'Interfaces that fail on mobile or tablet screens',
        ],
        deliverables: [
            'User journey mapping and clean wireframes',
            'Consistent component design systems and Tailwind UI kits',
            'Interactive prototypes for early stakeholder feedback',
        ],
        approach: 'People should not work around technology—technology should work for people. We design simple, readable interfaces before writing production code.',
        benefits: [
            'Faster onboarding for clinic assistants, admins, and customers',
            'Consistent visual language across desktop and mobile',
            'Reduced rework during engineering',
        ],
        proof: 'Product interfaces across Codlexa Doctor, Camview, and the interactive Codlexa hero.',
        faqs: [
            { q: 'Do you design before coding?', a: 'Yes. Step 3 of our delivery process covers UI/UX design and prototyping before full engineering.' },
        ],
    },
    'cloud-deployment-support': {
        slug: 'cloud-deployment-support',
        title: 'Cloud, Deployment & Support',
        audience: 'Businesses that need reliable hosting setup, backups, updates, and responsive post-launch support.',
        painPoints: [
            'Unmaintained production servers and missing backups',
            'Slow response when bugs or configuration issues arise',
            'Unclear credential handover after a project finishes',
        ],
        deliverables: [
            'Production deployment with HTTPS and security headers',
            'Scheduled daily backups and database maintenance',
            'Bug fixing, software/security updates, and performance optimisation',
            'Guidance via phone, WhatsApp, and email',
        ],
        approach: 'We treat launch as Step 6, followed by documented handover (Step 7) and ongoing support per agreed plan (Step 8).',
        benefits: [
            'Predictable, documented maintenance instead of ad-hoc fixes',
            'Direct support via phone, WhatsApp (+880 1706-144654), and email',
            'Honest support scope without fake 24/7 claims',
        ],
        proof: 'Live hosted products at codlexa.com, doctor.codlexa.com, and garden.codlexa.com.',
        faqs: [
            { q: 'Do you provide training after launch?', a: 'Yes — setup guidance and user training are included so your team starts confidently.' },
        ],
    },
};

export default function ServiceDetail({ slug }: { slug: string }) {
    const service =
        SERVICE_CATALOG[slug] ?? SERVICE_CATALOG['custom-software-development'];

    return (
        <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
            <Seo
                title={`${service.title} | Codlexa`}
                description={service.audience}
            />
            <SiteNavbar />

            <main className="mx-auto w-full max-w-5xl flex-1 px-6 pt-28 pb-20">
                <Link
                    href="/services"
                    className="text-sm font-semibold text-[#004DEB] hover:underline"
                >
                    ← Back to all 6 services
                </Link>

                <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
                    {service.title}
                </h1>
                <p className="mt-4 text-lg text-[#475569]">{service.audience}</p>

                <div className="mt-10 grid gap-6 md:grid-cols-2">
                    <div className="rounded-2xl border border-[#DCE4F0] bg-white p-6 shadow-sm">
                        <h2 className="text-lg font-bold text-[#0F172A]">
                            Pain Points It Removes
                        </h2>
                        <ul className="mt-4 space-y-2.5 text-sm text-[#475569]">
                            {service.painPoints.map((p) => (
                                <li key={p} className="flex items-start gap-2">
                                    <CheckCircle2 className="h-4 w-4 text-[#004DEB] shrink-0 mt-0.5" />
                                    <span>{p}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="rounded-2xl border border-[#DCE4F0] bg-white p-6 shadow-sm">
                        <h2 className="text-lg font-bold text-[#0F172A]">
                            What Codlexa Delivers
                        </h2>
                        <ul className="mt-4 space-y-2.5 text-sm text-[#475569]">
                            {service.deliverables.map((d) => (
                                <li key={d} className="flex items-start gap-2">
                                    <CheckCircle2 className="h-4 w-4 text-[#004DEB] shrink-0 mt-0.5" />
                                    <span>{d}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <div className="rounded-2xl border border-[#DCE4F0] bg-white p-6 shadow-sm">
                        <h2 className="text-lg font-bold text-[#0F172A]">
                            Our Approach
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                            {service.approach}
                        </p>
                        <p className="mt-4 text-xs font-semibold text-[#004DEB]">
                            Evidence: {service.proof}
                        </p>
                    </div>

                    <div className="rounded-2xl border border-[#DCE4F0] bg-white p-6 shadow-sm">
                        <h2 className="text-lg font-bold text-[#0F172A]">
                            Business Benefits
                        </h2>
                        <ul className="mt-3 space-y-2.5 text-sm text-[#475569]">
                            {service.benefits.map((b) => (
                                <li key={b} className="flex items-start gap-2">
                                    <CheckCircle2 className="h-4 w-4 text-[#004DEB] shrink-0 mt-0.5" />
                                    <span>{b}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="mt-10 rounded-2xl border border-[#DCE4F0] bg-white p-6 shadow-sm">
                    <h2 className="text-lg font-bold text-[#0F172A]">
                        Service FAQs
                    </h2>
                    <div className="mt-4 space-y-4">
                        {service.faqs.map((faq) => (
                            <div key={faq.q}>
                                <h3 className="text-sm font-bold text-[#0F172A]">
                                    {faq.q}
                                </h3>
                                <p className="mt-1 text-sm text-[#475569]">
                                    {faq.a}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-12 rounded-3xl bg-[#0F172A] p-8 text-center text-white">
                    <h2 className="text-2xl font-bold">
                        Discuss {service.title} for Your Business
                    </h2>
                    <p className="mt-2 text-sm text-slate-300">
                        Get a clear scope and custom quotation after a free consultation.
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                        <Link
                            href="/contact-us"
                            className="rounded-xl bg-[#004DEB] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0038B8]"
                        >
                            Get a Free Consultation
                        </Link>
                        <Link
                            href="/products"
                            className="rounded-xl border border-slate-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                        >
                            See Our Products
                        </Link>
                    </div>
                </div>
            </main>

            <SiteFooter />
        </div>
    );
}
