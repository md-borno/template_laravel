import { Link } from '@inertiajs/react';
import Seo from '@/components/seo';
import SiteNavbar from '@/components/site-navbar';
import SiteFooter from '@/components/site-footer';
import FooterContent from '@/components/footer-content';

type LegalKey = 'privacy' | 'terms' | 'cookies' | 'refund' | 'disclaimer';

interface LegalSection {
    heading: string;
    body: string[];
}

const LEGAL_DOCS: Record<
    LegalKey,
    { title: string; subtitle: string; description: string; sections: LegalSection[] }
> = {
    privacy: {
        title: 'Privacy Policy',
        subtitle: 'How Codlexa collects, uses, retains, and protects information.',
        description:
            'Codlexa Privacy Policy covering website inquiries, Codlexa Doctor clinic/patient records, Camview events, careers CVs, retention, and user rights.',
        sections: [
            {
                heading: '1. Data We Collect',
                body: [
                    'Website & Inquiries: Name, email address, phone number, company name, project requirements, and newsletter email where submitted.',
                    'Careers: Applicant name, contact details, portfolio links, and uploaded CVs.',
                    'Product Data: Where applicable, patient and clinic records in Codlexa Doctor, camera footage and AI events in Camview, and payment details handled by payment gateways.',
                    'Technical Data: Essential session cookies and analytics identifiers where enabled.',
                ],
            },
            {
                heading: '2. Service Providers & Processing',
                body: [
                    'Codlexa uses infrastructure and service providers including hosting, DNS/CDN security (Cloudflare), video-consultation infrastructure (LiveKit Cloud), analytics, and clinic-connected SMS/email providers. AI features in Codlexa Doctor run only when a clinic enables AI with recorded patient consent. Camview processing runs on the client’s own server wherever possible.',
                    'Personal data is never sold.',
                ],
            },
            {
                heading: '3. Data Retention',
                body: [
                    'Codlexa Doctor records are retained while a clinic account is active (default medical-record retention setting: 10 years; earlier deletion on valid request unless legal or medical duties require keeping).',
                    'Camview recordings follow client-configured retention and are then auto-deleted; AI events are retained up to 30 days and AI snapshots up to 7 days by default.',
                    'Account and contact data are deleted or anonymised after closure subject to legal, tax, and security obligations.',
                ],
            },
            {
                heading: '4. Your Rights & Contact',
                body: [
                    'You may request access, correction, copy/export, restriction, consent withdrawal, or deletion by contacting codlexa.info@gmail.com or +880 1706-144654 (identity is verified first). Patients may revoke doctor access to Personal Health records at any time.',
                ],
            },
        ],
    },
    cookies: {
        title: 'Cookie Policy',
        subtitle: 'Essential, analytics, and preference cookies used on Codlexa.',
        description:
            'Cookie Policy for Codlexa explaining essential session cookies and optional analytics identifiers.',
        sections: [
            {
                heading: '1. Essential Cookies',
                body: [
                    'Essential cookies keep sessions, CSRF security tokens, and admin authentication working reliably. The site cannot function properly without them.',
                ],
            },
            {
                heading: '2. Analytics & Measurement',
                body: [
                    'Where enabled, analytics tools (such as Google Analytics) help us understand page visits and improve navigation. You can manage or clear cookies anytime in your browser settings.',
                ],
            },
        ],
    },
    terms: {
        title: 'Terms of Service',
        subtitle: 'Terms governing use of Codlexa websites, software, and subscriptions.',
        description:
            'Terms of Service for Codlexa products and custom software engagements.',
        sections: [
            {
                heading: '1. Acceptable & Lawful Use',
                body: [
                    'Codlexa services and products are provided for lawful business use only. Clients are responsible for keeping account credentials secure and ensuring data accuracy.',
                    'No misuse, unauthorised access, copying, reselling, or reverse-engineering of Codlexa products or code is permitted.',
                ],
            },
            {
                heading: '2. Subscriptions & Payments',
                body: [
                    'Subscription fees are billed in advance. Access may be suspended or limited for overdue payments after notice.',
                    'Codlexa may update features, pricing, or terms with notice; continued use after updates take effect constitutes acceptance.',
                ],
            },
            {
                heading: '3. Intellectual Property & Ownership',
                body: [
                    'Codlexa retains ownership of its products, code, designs, trademarks, and underlying technology. Subscription clients receive a limited, non-exclusive, non-transferable licence during active subscription.',
                    'Clients retain ownership of their own data, records, and content. For custom development projects, deliverable ownership transfers after full payment unless agreed otherwise, while Codlexa retains pre-existing tools, libraries, and reusable components.',
                ],
            },
        ],
    },
    refund: {
        title: 'Refund & Cancellation Policy',
        subtitle: 'Clear cancellation and refund rules for subscriptions and custom work.',
        description:
            'Codlexa Refund and Cancellation Policy for monthly/yearly subscriptions and custom software projects.',
        sections: [
            {
                heading: '1. Subscriptions',
                body: [
                    'You may cancel a subscription anytime; cancellation takes effect at the end of the current billing period.',
                    'Monthly subscription fees are non-refundable once the billing period starts.',
                    'Yearly plans qualify for a pro-rata refund for unused full months only if cancelled within the first 30 days.',
                ],
            },
            {
                heading: '2. Setup & Custom Development',
                body: [
                    'Setup, customisation, training, and custom-development fees are non-refundable once work has started.',
                    'If Codlexa discontinues a paid service, any unused prepaid period is refunded via the original or agreed payment method.',
                ],
            },
        ],
    },
    disclaimer: {
        title: 'Disclaimer & Acceptable Use',
        subtitle: 'Important scope boundaries for Codlexa Doctor, Camview, and general services.',
        description:
            'Product disclaimers and acceptable use boundaries for Codlexa software products.',
        sections: [
            {
                heading: '1. General Service Disclaimer',
                body: [
                    'Services are provided on an “as is / as available” basis without an uninterrupted or error-free guarantee unless covered by a separate written SLA.',
                    'To the extent permitted by law, liability is capped at fees paid in the previous three months, with no indirect or consequential loss liability.',
                ],
            },
            {
                heading: '2. Product-Specific Boundaries',
                body: [
                    'Codlexa Doctor is practice-management software and is not medical advice. Doctors remain solely responsible for clinical decisions, including reviewing any assistive AI output.',
                    'Camview provides multi-branch camera visibility and person detection (without face recognition or biometric identification) and does not guarantee prevention of theft, crime, accidents, or losses.',
                ],
            },
        ],
    },
};

export default function Legal({ doc = 'privacy' }: { doc?: LegalKey }) {
    const page = LEGAL_DOCS[doc] ?? LEGAL_DOCS.privacy;

    return (
        <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
            <Seo
                title={`${page.title} | Codlexa`}
                description={page.description}
            />
            <SiteNavbar />

            <main className="mx-auto w-full max-w-4xl flex-1 px-6 pt-28 pb-20">
                <span className="inline-flex rounded-full bg-[#EAF2FF] px-4 py-1 text-xs font-bold tracking-widest text-[#004DEB] uppercase border border-[#DCE4F0]">
                    Legal & Policies
                </span>
                <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#0F172A]">
                    {page.title}
                </h1>
                <p className="mt-3 text-base text-[#64748B]">{page.subtitle}</p>

                <div className="mt-6 flex flex-wrap gap-2">
                    {[
                        { label: 'Privacy', href: '/privacy', key: 'privacy' },
                        { label: 'Cookies', href: '/cookies', key: 'cookies' },
                        { label: 'Terms', href: '/terms', key: 'terms' },
                        { label: 'Refunds', href: '/refund-policy', key: 'refund' },
                        { label: 'Disclaimer', href: '/disclaimer', key: 'disclaimer' },
                    ].map((tab) => (
                        <Link
                            key={tab.key}
                            href={tab.href}
                            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold border transition ${
                                doc === tab.key
                                    ? 'bg-[#004DEB] text-white border-[#004DEB]'
                                    : 'bg-white text-[#475569] border-[#DCE4F0] hover:border-[#004DEB]'
                            }`}
                        >
                            {tab.label}
                        </Link>
                    ))}
                </div>

                <div className="mt-10 space-y-6">
                    {page.sections.map((section) => (
                        <section
                            key={section.heading}
                            className="rounded-2xl border border-[#DCE4F0] bg-white p-6 shadow-sm"
                        >
                            <h2 className="text-lg font-bold text-[#0F172A]">
                                {section.heading}
                            </h2>
                            <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#475569]">
                                {section.body.map((p, i) => (
                                    <p key={i}>{p}</p>
                                ))}
                            </div>
                        </section>
                    ))}
                </div>

                <p className="mt-8 text-xs text-[#64748B]">
                    Questions regarding these policies? Contact{' '}
                    <a
                        href="mailto:codlexa.info@gmail.com"
                        className="font-semibold text-[#004DEB] hover:underline"
                    >
                        codlexa.info@gmail.com
                    </a>{' '}
                    or +880 1706-144654.
                </p>
            </main>

            <FooterContent />
            <SiteFooter />
        </div>
    );
}
