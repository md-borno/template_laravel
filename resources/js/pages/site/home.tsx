import { Link } from '@inertiajs/react';
import { lazy, Suspense } from 'react';
import SiteNavbar from '@/components/site-navbar';
import SiteFooter from '@/components/site-footer';
import SiteHero3D from '@/components/site-hero-3d';
import SiteCard, { type SiteIndustriesData } from '@/components/site-card';
import SiteMovingIcon from '@/components/site-movingicon';
import SiteGrowth, { type SiteGrowthData } from '@/components/site-growth';
import SiteFounded, { type SiteFoundedData } from '@/components/site-founded';
import type { SiteProcessData } from '@/components/site-process';
import Seo from '@/components/seo';
import { DynamicCmsIcon } from '@/lib/cms-icons';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

const SiteProcess = lazy(() => import('@/components/site-process'));
const UfoTour = lazy(() => import('@/components/ufo-tour'));

interface HomeServiceItem {
    id: number;
    title: string;
    description: string;
    icon?: string;
    tag?: string | null;
}

interface HomeProjectItem {
    id: number;
    title: string;
    category?: string | null;
    description: string;
    tag?: string | null;
    link_text?: string | null;
    link_url?: string | null;
    tech_stack?: string[] | null;
}

interface FaqItem {
    q: string;
    a: string;
}

interface HomeContent {
    seo_title?: string;
    seo_description?: string;
    growth?: SiteGrowthData;
    industries?: SiteIndustriesData;
    tech_ecosystem?: {
        heading?: string;
        description?: string;
        row1_icons?: string[];
        row2_icons?: string[];
    };
    founded?: SiteFoundedData;
    process?: SiteProcessData;
}

function slugify(text: string): string {
    return text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
}

export default function Home({
    content,
    services = [],
    projects = [],
    faqs,
}: {
    content?: HomeContent;
    services?: HomeServiceItem[];
    projects?: HomeProjectItem[];
    faqs?: { groups?: { group: string; items: FaqItem[] }[] };
}) {
    const seoTitle =
        content?.seo_title ??
        'Codlexa | AI-Powered Business Software & Practical Products';
    const seoDescription =
        content?.seo_description ??
        'We turn messy manual processes into simple digital systems. Explore Codlexa Doctor, Camview, Balcony Garden, and custom software development.';

    const techHeading =
        content?.tech_ecosystem?.heading ?? 'Our Engineering Stack';
    const techDescription =
        content?.tech_ecosystem?.description ??
        'We build primarily with Laravel/PHP, React + TypeScript, Tailwind CSS, and modern tooling—choosing technology per project for reliability, security, and maintainability.';
    const row1Icons = content?.tech_ecosystem?.row1_icons;
    const row2Icons = content?.tech_ecosystem?.row2_icons;

    const teaserFaqs: FaqItem[] = (faqs?.groups ?? [])
        .flatMap((g) => g.items ?? [])
        .slice(0, 6);

    return (
        <>
            <Seo title={seoTitle} description={seoDescription} />
            <SiteNavbar />
            <Suspense fallback={null}>
                <UfoTour />
            </Suspense>

            {/* 1. Hero */}
            <div id="tour-hero">
                <SiteHero3D />
            </div>

            {/* 2. Problem Strip & Why Codlexa */}
            <div id="tour-why">
                <SiteGrowth data={content?.growth} />
            </div>

            {/* 3. Services Overview (6 Core Services) */}
            {services.length > 0 && (
                <section id="tour-services" className="bg-white border-y border-[#DCE4F0] py-16 px-6">
                    <div className="mx-auto max-w-7xl">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                            <div>
                                <span className="inline-flex rounded-full bg-[#EAF2FF] px-3.5 py-1 text-xs font-bold tracking-wider text-[#004DEB] uppercase border border-[#DCE4F0]">
                                    Services Overview
                                </span>
                                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
                                    Six Focused Services Built Around Outcomes
                                </h2>
                            </div>
                            <Link
                                href="/services"
                                className="text-sm font-semibold text-[#004DEB] hover:underline"
                            >
                                Explore all services →
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {services.map((svc) => (
                                <Link
                                    key={svc.id}
                                    href={`/services/${slugify(svc.title)}`}
                                    className="group rounded-2xl border border-[#DCE4F0] bg-[#F8FAFC] p-6 transition hover:border-[#004DEB] hover:bg-white hover:shadow-md"
                                >
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#004DEB]">
                                            <DynamicCmsIcon
                                                name={svc.icon}
                                                className="h-5 w-5"
                                            />
                                        </div>
                                        <ArrowRight className="h-4 w-4 text-[#64748B] transition group-hover:translate-x-1 group-hover:text-[#004DEB]" />
                                    </div>
                                    <h3 className="text-lg font-bold text-[#0F172A]">
                                        {svc.title}
                                    </h3>
                                    <p className="mt-2 text-sm text-[#475569] leading-relaxed line-clamp-3">
                                        {svc.description}
                                    </p>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* 4. Products & Portfolio Proof (3 Real Products) */}
            {projects.length > 0 && (
                <section id="tour-products" className="bg-[#F8FAFC] py-16 px-6">
                    <div className="mx-auto max-w-7xl">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                            <div>
                                <span className="inline-flex rounded-full bg-[#EAF2FF] px-3.5 py-1 text-xs font-bold tracking-wider text-[#004DEB] uppercase border border-[#DCE4F0]">
                                    Our Products &amp; Proof
                                </span>
                                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
                                    Real Products Built &amp; Operated by Codlexa
                                </h2>
                            </div>
                            <Link
                                href="/products"
                                className="text-sm font-semibold text-[#004DEB] hover:underline"
                            >
                                See all products →
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                            {projects.map((proj) => (
                                <div
                                    key={proj.id}
                                    className="flex flex-col justify-between rounded-2xl border border-[#DCE4F0] bg-white p-6 shadow-sm"
                                >
                                    <div>
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="text-xs font-semibold uppercase tracking-wider text-[#004DEB]">
                                                {proj.category || 'Product'}
                                            </span>
                                            {proj.tag && (
                                                <span className="rounded-full bg-[#EAF2FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#004DEB]">
                                                    {proj.tag}
                                                </span>
                                            )}
                                        </div>
                                        <h3 className="mt-3 text-xl font-bold text-[#0F172A]">
                                            {proj.title}
                                        </h3>
                                        <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                                            {proj.description}
                                        </p>
                                    </div>

                                    <div className="mt-6 flex items-center justify-between border-t border-[#DCE4F0] pt-4">
                                        <Link
                                            href={`/products/${slugify(proj.title)}`}
                                            className="text-sm font-semibold text-[#0F172A] hover:text-[#004DEB]"
                                        >
                                            Case Study →
                                        </Link>
                                        {proj.link_url && (
                                            <a
                                                href={proj.link_url}
                                                target={
                                                    proj.link_url.startsWith('http')
                                                        ? '_blank'
                                                        : undefined
                                                }
                                                rel={
                                                    proj.link_url.startsWith('http')
                                                        ? 'noopener noreferrer'
                                                        : undefined
                                                }
                                                className="inline-flex items-center gap-1 text-xs font-semibold text-[#004DEB] hover:underline"
                                            >
                                                {proj.link_text || 'Learn more'}
                                                <ArrowUpRight className="h-3.5 w-3.5" />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* 5. Target Industries (8) */}
            <div id="tour-industries">
                <SiteCard data={content?.industries} />
            </div>

            {/* 6. Engineering Stack */}
            <div id="tour-stack" className="bg-[#F8FAFC] pt-16">
                <div className="mx-auto max-w-3xl text-center px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
                        {techHeading}
                    </h2>
                    <p className="mt-4 text-lg text-[#64748B]">
                        {techDescription}
                    </p>
                </div>

                <SiteMovingIcon
                    row1Icons={
                        row1Icons && row1Icons.length > 0
                            ? row1Icons
                            : undefined
                    }
                    row2Icons={
                        row2Icons && row2Icons.length > 0
                            ? row2Icons
                            : undefined
                    }
                />
            </div>

            {/* 7. Story / Founded */}
            <div id="tour-story">
                <SiteFounded data={content?.founded} />
            </div>

            {/* 8. 8-Step Delivery Process */}
            <div id="tour-process">
                <Suspense fallback={null}>
                    <SiteProcess data={content?.process} showUfo={false} />
                </Suspense>
            </div>

            {/* 9. Approved FAQs Teaser (5-6) & 10. Final Consultation CTA */}
            <section id="tour-faq" className="bg-white border-t border-[#DCE4F0] py-16 px-6">
                <div className="mx-auto max-w-6xl">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                        <div>
                            <span className="inline-flex rounded-full bg-[#EAF2FF] px-3.5 py-1 text-xs font-bold tracking-wider text-[#004DEB] uppercase border border-[#DCE4F0]">
                                Common Questions
                            </span>
                            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0F172A]">
                                Clear Answers Before You Start
                            </h2>
                        </div>
                        <Link
                            href="/faqs"
                            className="text-sm font-semibold text-[#004DEB] hover:underline"
                        >
                            View all FAQs →
                        </Link>
                    </div>

                    {teaserFaqs.length > 0 && (
                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                            {teaserFaqs.map((item) => (
                                <div
                                    key={item.q}
                                    className="rounded-2xl border border-[#DCE4F0] bg-[#F8FAFC] p-6"
                                >
                                    <h3 className="text-base font-bold text-[#0F172A]">
                                        {item.q}
                                    </h3>
                                    <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                                        {item.a}
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="mt-10 rounded-3xl bg-[#0F172A] px-8 py-10 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                        <div>
                            <h3 className="text-2xl font-bold">
                                Ready to simplify manual work?
                            </h3>
                            <p className="mt-2 text-sm text-slate-300">
                                Contact codlexa.info@gmail.com or +880 1706-144654 (phone / WhatsApp).
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <Link
                                href="/contact-us"
                                className="rounded-xl bg-[#004DEB] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0038B8]"
                            >
                                Get a Free Consultation
                            </Link>
                            <Link
                                href="/products"
                                className="rounded-xl border border-slate-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                            >
                                See Our Products
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <SiteFooter />
        </>
    );
}
