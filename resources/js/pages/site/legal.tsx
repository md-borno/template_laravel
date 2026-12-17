import { Link } from '@inertiajs/react';
import Seo from '@/components/seo';
import SiteNavbar from '@/components/site-navbar';
import SiteFooter from '@/components/site-footer';

type LegalKey =
    | 'privacy'
    | 'cookies'
    | 'terms'
    | 'refund'
    | 'disclaimer'
    | 'acceptable-use'
    | 'ip-notice';

interface LegalSection {
    heading: string;
    body: string[];
}

interface LegalDoc {
    title: string;
    subtitle: string;
    description: string;
    sections: LegalSection[];
}

export default function Legal({
    doc = 'privacy',
    content,
}: {
    doc?: LegalKey;
    content?: {
        effective_date?: string;
        review_note?: string;
        docs?: Record<string, LegalDoc>;
    };
}) {
    const docs = content?.docs ?? {};
    const page: LegalDoc = docs[doc] ??
        docs.privacy ?? {
            title: 'Privacy Policy',
            subtitle: 'How Codlexa collects, uses, retains, and protects information.',
            description: 'Codlexa legal policy.',
            sections: [],
        };

    return (
        <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
            <Seo title={`${page.title} | Codlexa`} description={page.description} />
            <SiteNavbar />

            <main className="mx-auto w-full max-w-4xl flex-1 px-6 pt-28 pb-20">
                <span className="inline-flex rounded-full bg-[#EAF2FF] px-4 py-1 text-xs font-bold tracking-widest text-[#004DEB] uppercase border border-[#DCE4F0]">
                    Legal &amp; Policies
                </span>
                <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#0F172A]">
                    {page.title}
                </h1>
                <p className="mt-3 text-base text-[#64748B]">{page.subtitle}</p>
                {content?.effective_date && (
                    <p className="mt-2 text-xs font-medium text-[#64748B]">
                        Effective date: {content.effective_date}
                    </p>
                )}

                <div className="mt-6 flex flex-wrap gap-2">
                    {[
                        { label: 'Privacy', href: '/privacy', key: 'privacy' },
                        { label: 'Cookies', href: '/cookies', key: 'cookies' },
                        { label: 'Terms', href: '/terms', key: 'terms' },
                        { label: 'Refunds', href: '/refund-policy', key: 'refund' },
                        { label: 'Disclaimer', href: '/disclaimer', key: 'disclaimer' },
                        { label: 'Acceptable Use', href: '/acceptable-use', key: 'acceptable-use' },
                        { label: 'IP & Copyright', href: '/ip-notice', key: 'ip-notice' },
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

                {content?.review_note && (
                    <div className="mt-6 rounded-xl border border-[#DCE4F0] bg-[#EAF2FF]/60 px-4 py-3 text-xs text-[#0F172A]">
                        {content.review_note}
                    </div>
                )}

                <div className="mt-8 space-y-6">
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

            <SiteFooter />
        </div>
    );
}
