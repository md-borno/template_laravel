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
        'CODLEXA | Modern Software & Digital Engineering Solutions';
    const seoDescription =
        content?.seo_description ??
        'Empowering businesses with custom software development, modern web applications, scalable cloud architecture, and high-performance engineering from CODLEXA.';

    const techHeading =
        content?.tech_ecosystem?.heading ?? 'Our Technology Ecosystem';
    const techDescription =
        content?.tech_ecosystem?.description ??
        'Leveraging modern, industry-leading frameworks and tools to build scalable, high-performance solutions.';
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
            <FooterContent />
            <SiteFooter />
        </>
    );
}
