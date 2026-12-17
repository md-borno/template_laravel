import { Link } from '@inertiajs/react';
import Seo from '@/components/seo';
import SiteNavbar from '@/components/site-navbar';
import SiteFooter from '@/components/site-footer';

interface IndustryItem {
    name: string;
    challenge: string;
    solution: string;
    cta_href: string;
    cta_label: string;
}

export default function Industries({
    content,
}: {
    content?: {
        seo_title?: string;
        seo_description?: string;
        heading?: string;
        subtitle?: string;
        items?: IndustryItem[];
    };
}) {
    const items = content?.items ?? [];

    return (
        <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
            <Seo
                title={content?.seo_title ?? 'Industries & Solutions | Codlexa'}
                description={
                    content?.seo_description ??
                    'How Codlexa supports 8 target industries with practical software and products.'
                }
            />
            <SiteNavbar />

            <main className="mx-auto w-full max-w-6xl flex-1 px-6 pt-28 pb-20">
                <div className="text-center max-w-3xl mx-auto">
                    <span className="inline-flex rounded-full bg-[#EAF2FF] px-4 py-1 text-xs font-bold tracking-widest text-[#004DEB] uppercase border border-[#DCE4F0]">
                        Industries &amp; Solutions
                    </span>
                    <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
                        {content?.heading ??
                            'Industries We Build Practical Systems For'}
                    </h1>
                    <p className="mt-4 text-lg text-[#64748B]">
                        {content?.subtitle ??
                            'Practical software and products tailored to real operational bottlenecks.'}
                    </p>
                </div>

                <div className="mt-14 grid gap-6 md:grid-cols-2">
                    {items.map((ind) => (
                        <div
                            key={ind.name}
                            className="flex flex-col justify-between rounded-2xl border border-[#DCE4F0] bg-white p-6 shadow-sm"
                        >
                            <div>
                                <h2 className="text-xl font-bold text-[#0F172A]">
                                    {ind.name}
                                </h2>
                                <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                                    Common Challenge
                                </p>
                                <p className="mt-1 text-sm text-[#475569]">
                                    {ind.challenge}
                                </p>
                                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#004DEB]">
                                    How Codlexa Helps
                                </p>
                                <p className="mt-1 text-sm text-[#475569]">
                                    {ind.solution}
                                </p>
                            </div>

                            <div className="mt-6 pt-4 border-t border-[#DCE4F0]">
                                <Link
                                    href={ind.cta_href || '/contact-us'}
                                    className="text-sm font-semibold text-[#004DEB] hover:underline"
                                >
                                    {ind.cta_label || 'Get a Free Consultation'} →
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </main>

            <SiteFooter />
        </div>
    );
}
