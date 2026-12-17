import { Link } from '@inertiajs/react';
import Seo from '@/components/seo';
import SiteNavbar from '@/components/site-navbar';
import SiteFooter from '@/components/site-footer';

interface FaqItem {
    q: string;
    a: string;
}

interface FaqGroup {
    group: string;
    items: FaqItem[];
}

export default function Faqs({
    content,
}: {
    content?: {
        seo_title?: string;
        seo_description?: string;
        heading?: string;
        subtitle?: string;
        groups?: FaqGroup[];
    };
}) {
    const groups = content?.groups ?? [];

    return (
        <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
            <Seo
                title={content?.seo_title ?? 'Frequently Asked Questions | Codlexa'}
                description={
                    content?.seo_description ??
                    'Answers about Codlexa Doctor pricing, Camview camera compatibility, custom software setup, data security, training, support, and cancellation.'
                }
            />
            <SiteNavbar />

            <main className="mx-auto w-full max-w-5xl flex-1 px-6 pt-28 pb-20">
                <div className="text-center max-w-3xl mx-auto">
                    <span className="inline-flex rounded-full bg-[#EAF2FF] px-4 py-1 text-xs font-bold tracking-widest text-[#004DEB] uppercase border border-[#DCE4F0]">
                        FAQs
                    </span>
                    <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
                        {content?.heading ?? 'Frequently Asked Questions'}
                    </h1>
                    <p className="mt-4 text-lg text-[#64748B]">
                        {content?.subtitle ??
                            'Clear answers about Codlexa products, custom software projects, security, and support.'}
                    </p>
                </div>

                <div className="mt-14 space-y-12">
                    {groups.map((group) => (
                        <section key={group.group}>
                            <h2 className="text-xl font-bold text-[#0F172A] mb-5">
                                {group.group}
                            </h2>
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                {(group.items ?? []).map((item) => (
                                    <div
                                        key={item.q}
                                        className="rounded-2xl border border-[#DCE4F0] bg-white p-6 shadow-sm"
                                    >
                                        <h3 className="text-base font-bold text-[#0F172A]">
                                            {item.q}
                                        </h3>
                                        <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                                            {item.a}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    ))}
                </div>

                <div className="mt-16 rounded-3xl border border-[#DCE4F0] bg-[#0F172A] p-8 sm:p-10 text-center text-white">
                    <h2 className="text-2xl font-bold sm:text-3xl">
                        Still have a question about your workflow?
                    </h2>
                    <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
                        Reach us at codlexa.info@gmail.com or +880 1706-144654 (phone / WhatsApp).
                    </p>
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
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
