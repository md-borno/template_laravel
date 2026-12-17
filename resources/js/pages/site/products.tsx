import { Link } from '@inertiajs/react';
import Seo from '@/components/seo';
import SiteNavbar from '@/components/site-navbar';
import SiteFooter from '@/components/site-footer';
import { ArrowUpRight } from 'lucide-react';

interface ProductEntry {
    slug: string;
    name: string;
    category: string;
    status: string;
    url: string;
    background: string;
    challenge: string;
    solution: string;
    technology: string;
    outcome: string;
    pricing?: { plan: string; price: string; note?: string }[];
}

export default function Products({
    content,
    activeSlug,
}: {
    content?: {
        seo_title?: string;
        seo_description?: string;
        heading?: string;
        subtitle?: string;
        items?: ProductEntry[];
    };
    activeSlug?: string;
}) {
    const items = content?.items ?? [];
    const selected = activeSlug
        ? items.find((i) => i.slug === activeSlug)
        : undefined;
    const list = selected ? [selected] : items;

    return (
        <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
            <Seo
                title={
                    selected
                        ? `${selected.name} | Codlexa Products`
                        : content?.seo_title ??
                          'Products & Case Studies | Codlexa'
                }
                description={
                    selected
                        ? selected.background
                        : content?.seo_description ??
                          'Explore Codlexa Doctor, Camview, and Balcony Garden.'
                }
            />
            <SiteNavbar />

            <main className="mx-auto w-full max-w-6xl flex-1 px-6 pt-28 pb-20">
                {selected && (
                    <Link
                        href="/products"
                        className="text-sm font-semibold text-[#004DEB] hover:underline"
                    >
                        ← All Codlexa Products
                    </Link>
                )}

                <div className="mt-4 max-w-3xl">
                    <span className="inline-flex rounded-full bg-[#EAF2FF] px-4 py-1 text-xs font-bold tracking-widest text-[#004DEB] uppercase border border-[#DCE4F0]">
                        {selected ? selected.category : 'Real Products & Proof'}
                    </span>
                    <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
                        {selected
                            ? selected.name
                            : content?.heading ??
                              'Products Built & Operated by Codlexa'}
                    </h1>
                    <p className="mt-4 text-lg text-[#64748B]">
                        {selected
                            ? selected.status
                            : content?.subtitle ??
                              'Real products built for healthcare, multi-branch surveillance, and community e-commerce.'}
                    </p>
                </div>

                <div className="mt-12 space-y-10">
                    {list.map((prod) => (
                        <article
                            key={prod.slug}
                            className="rounded-3xl border border-[#DCE4F0] bg-white p-8 shadow-sm"
                        >
                            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCE4F0] pb-6">
                                <div>
                                    <span className="text-xs font-bold uppercase tracking-wider text-[#004DEB]">
                                        {prod.category} · {prod.status}
                                    </span>
                                    <h2 className="mt-1 text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                                        {prod.name}
                                    </h2>
                                </div>
                                {prod.url.startsWith('http') ? (
                                    <a
                                        href={prod.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#004DEB] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0038B8]"
                                    >
                                        Visit Live Product
                                        <ArrowUpRight className="h-4 w-4" />
                                    </a>
                                ) : (
                                    <Link
                                        href={prod.url}
                                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#004DEB] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0038B8]"
                                    >
                                        Request a Demo
                                    </Link>
                                )}
                            </div>

                            <div className="mt-6 grid gap-6 md:grid-cols-2">
                                <div>
                                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#0F172A]">
                                        1. Background
                                    </h3>
                                    <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                                        {prod.background}
                                    </p>
                                    <h3 className="mt-5 text-sm font-bold uppercase tracking-wider text-[#0F172A]">
                                        2. Challenge
                                    </h3>
                                    <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                                        {prod.challenge}
                                    </p>
                                </div>
                                <div>
                                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#0F172A]">
                                        3. Solution
                                    </h3>
                                    <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                                        {prod.solution}
                                    </p>
                                    <h3 className="mt-5 text-sm font-bold uppercase tracking-wider text-[#0F172A]">
                                        4. Technology &amp; Controls
                                    </h3>
                                    <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                                        {prod.technology}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-6 rounded-2xl bg-[#F8FAFC] border border-[#DCE4F0] p-5">
                                <h3 className="text-sm font-bold uppercase tracking-wider text-[#0F172A]">
                                    5. What the System Makes Possible
                                </h3>
                                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                                    {prod.outcome}
                                </p>
                            </div>

                            {Array.isArray(prod.pricing) &&
                                prod.pricing.length > 0 && (
                                    <div className="mt-6">
                                        <h3 className="text-sm font-bold uppercase tracking-wider text-[#0F172A] mb-3">
                                            Published Pricing
                                        </h3>
                                        <div className="grid gap-4 sm:grid-cols-3">
                                            {prod.pricing.map((p) => (
                                                <div
                                                    key={p.plan}
                                                    className="rounded-xl border border-[#DCE4F0] bg-[#EAF2FF]/40 p-4"
                                                >
                                                    <div className="text-sm font-bold text-[#0F172A]">
                                                        {p.plan}
                                                    </div>
                                                    <div className="mt-1 text-xl font-extrabold text-[#004DEB]">
                                                        {p.price}
                                                    </div>
                                                    {p.note && (
                                                        <div className="mt-1 text-xs text-[#475569]">
                                                            {p.note}
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                        </article>
                    ))}
                </div>
            </main>

            <SiteFooter />
        </div>
    );
}
