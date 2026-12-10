import { Link } from '@inertiajs/react';
import SiteNavbar from '@/components/site-navbar';
import SiteFooter from '@/components/site-footer';
import FooterContent from '@/components/footer-content';
import Seo from '@/components/seo';
import { DynamicCmsIcon } from '@/lib/cms-icons';
import { resolveImageUrl } from '@/lib/image-url';
import { ArrowRight } from 'lucide-react';

export interface ServiceRecord {
    id?: number;
    title: string;
    description: string;
    icon?: string;
    image?: string | null;
    tag?: string | null;
    is_featured?: boolean;
    link_text?: string;
    link_url?: string;
}

export default function Services({
    content,
    services = [],
}: {
    content?: any;
    services?: ServiceRecord[];
}) {
    const seoTitle =
        content?.seo_title ?? 'Software Engineering & Cloud Services | CODLEXA';
    const seoDescription =
        content?.seo_description ??
        'Discover our full-suite services: custom software engineering, modern web app development, UI/UX design, cloud architecture, and strategic IT consulting.';
    const heading = content?.heading ?? 'High-Impact Digital Solutions';
    const subtitle =
        content?.subtitle ??
        'We build robust, elegant, and future-ready technology products aligned with your strategic objectives.';
    const ctaHeading =
        content?.cta_heading ?? 'Ready to accelerate your project?';
    const ctaDescription =
        content?.cta_description ??
        'Partner with our dedicated team to turn technical complexity into a competitive advantage.';
    const ctaButtonText = content?.cta_button_text ?? 'Start a Conversation';
    const ctaButtonHref = content?.cta_button_href ?? '/contact-us';

    return (
        <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
            <Seo title={seoTitle} description={seoDescription} />
            <SiteNavbar />

            <main className="mx-auto max-w-7xl px-6 py-24 sm:py-32">
                <div className="mx-auto max-w-3xl text-center">
                    <h1 className="text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
                        {heading}
                    </h1>
                    <p className="mt-4 text-lg text-[#64748B]">{subtitle}</p>
                </div>

                <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {services.map((svc, i) => (
                        <div
                            key={svc.id ?? i}
                            className={`relative flex flex-col justify-between rounded-2xl border bg-white p-8 shadow-xs transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                                svc.is_featured
                                    ? 'border-[#00D0F4] ring-1 ring-[#00D0F4]/40'
                                    : 'border-[#DCE4F0]'
                            }`}
                        >
                            {svc.tag && (
                                <span className="absolute top-6 right-6 z-10 inline-block rounded-full bg-[#EAB308] px-3 py-1 text-xs font-bold text-[#0F172A] shadow-xs">
                                    {svc.tag}
                                </span>
                            )}
                            <div>
                                {svc.image && (
                                    <div className="mb-6 h-44 w-full overflow-hidden rounded-xl border border-[#DCE4F0] bg-slate-100">
                                        <img
                                            src={resolveImageUrl(svc.image)}
                                            alt={svc.title}
                                            referrerPolicy="no-referrer"
                                            loading="lazy"
                                            className="h-full w-full object-cover"
                                        />
                                    </div>
                                )}
                                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#004DEB]">
                                    <DynamicCmsIcon
                                        name={svc.icon}
                                        className="h-6 w-6"
                                    />
                                </div>
                                <h3 className="text-xl font-bold text-[#0F172A]">
                                    {svc.title}
                                </h3>
                                <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                                    {svc.description}
                                </p>
                            </div>
                            <div className="mt-8 pt-4 border-t border-[#DCE4F0]">
                                <Link
                                    href={svc.link_url || '/contact-us'}
                                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#004DEB] transition-colors hover:text-[#0038B8]"
                                >
                                    {svc.link_text || 'Learn more'}{' '}
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom CTA Banner */}
                <div className="mt-20 overflow-hidden rounded-3xl bg-linear-to-r from-[#004DEB] via-[#007FF5] to-[#00D0F4] p-10 text-white shadow-xl sm:p-14">
                    <div className="mx-auto max-w-2xl text-center">
                        <h2 className="text-3xl font-extrabold sm:text-4xl text-white">
                            {ctaHeading}
                        </h2>
                        <p className="mt-4 text-white/90 text-base">
                            {ctaDescription}
                        </p>
                        {ctaButtonText && (
                            <div className="mt-8 flex flex-wrap justify-center gap-4">
                                <Link
                                    href={ctaButtonHref}
                                    className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-sm font-bold text-[#0F172A] transition-colors hover:bg-[#EAF2FF] shadow-md"
                                >
                                    {ctaButtonText}
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            <FooterContent />
            <SiteFooter />
        </div>
    );
}
