import { Link } from '@inertiajs/react';
import SiteNavbar from '@/components/site-navbar';
import SiteFooter from '@/components/site-footer';
import SiteHero3D from '@/components/site-hero-3d';
import SiteCard, { type SiteIndustriesData } from '@/components/site-card';
import SiteMovingIcon from '@/components/site-movingicon';
import SiteGrowth, { type SiteGrowthData } from '@/components/site-growth';
import SiteFounded, { type SiteFoundedData } from '@/components/site-founded';
import SiteProcess, { type SiteProcessData } from '@/components/site-process';
import FooterContent from '@/components/footer-content';
import Seo from '@/components/seo';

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

export default function Home({
    content,
}: {
    homePage?: { title: string };
    content?: HomeContent;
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

    return (
        <>
            <Seo title={seoTitle} description={seoDescription} />
            <SiteNavbar />
            <SiteHero3D />
            <SiteGrowth data={content?.growth} />
            <SiteCard data={content?.industries} />
            <div className="bg-[#F8FAFC] pt-16">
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
            <SiteFounded data={content?.founded} />
            <SiteProcess data={content?.process} />

            {/* Approved FAQs Teaser & Consultation CTA (§8 & §14) */}
            <section className="bg-white border-t border-[#DCE4F0] py-16 px-6">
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

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                        <div className="rounded-2xl border border-[#DCE4F0] bg-[#F8FAFC] p-6">
                            <h3 className="text-base font-bold text-[#0F172A]">
                                How much does it cost?
                            </h3>
                            <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                                Codlexa Doctor starts at ৳1,999/month (Solo Doctor), with Clinic and Multi-Chamber plans. Custom software and Camview are quoted after consultation.
                            </p>
                        </div>
                        <div className="rounded-2xl border border-[#DCE4F0] bg-[#F8FAFC] p-6">
                            <h3 className="text-base font-bold text-[#0F172A]">
                                Is our data safe?
                            </h3>
                            <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                                We use HTTPS, role-based access control, audit logs, scheduled daily backups, and chamber/branch data separation. Clients own their data.
                            </p>
                        </div>
                        <div className="rounded-2xl border border-[#DCE4F0] bg-[#F8FAFC] p-6">
                            <h3 className="text-base font-bold text-[#0F172A]">
                                Do we need new hardware?
                            </h3>
                            <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                                Codlexa Doctor runs on any computer, tablet, or smartphone with internet. For Camview, existing cameras and network setup are checked first.
                            </p>
                        </div>
                    </div>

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
                                href="/portfolio"
                                className="rounded-xl border border-slate-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                            >
                                See Our Products
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <FooterContent />
            <SiteFooter />
        </>
    );
}
