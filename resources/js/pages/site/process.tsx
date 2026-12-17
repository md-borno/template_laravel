import { Link } from '@inertiajs/react';
import Seo from '@/components/seo';
import SiteNavbar from '@/components/site-navbar';
import SiteFooter from '@/components/site-footer';
import SiteProcess, { type SiteProcessData } from '@/components/site-process';
import { CheckCircle2 } from 'lucide-react';

export default function Process({
    content,
    processSteps,
}: {
    content?: {
        seo_title?: string;
        seo_description?: string;
        heading?: string;
        subtitle?: string;
        expectations?: string[];
        support_items?: string[];
    };
    processSteps?: SiteProcessData;
}) {
    const expectations = content?.expectations ?? [];
    const supportItems = content?.support_items ?? [];

    return (
        <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
            <Seo
                title={
                    content?.seo_title ??
                    'Our 8-Step Delivery Process | Codlexa'
                }
                description={
                    content?.seo_description ??
                    'Transparent 8-step software delivery process and ongoing support model.'
                }
            />
            <SiteNavbar />

            <main className="pt-16">
                <SiteProcess data={processSteps} />

                <section className="mx-auto max-w-5xl px-6 pb-20 grid gap-6 md:grid-cols-2">
                    <div className="rounded-2xl border border-[#DCE4F0] bg-white p-6 shadow-sm">
                        <h2 className="text-xl font-bold text-[#0F172A]">
                            What Clients Can Expect
                        </h2>
                        <ul className="mt-4 space-y-2.5 text-sm text-[#475569]">
                            {expectations.map((item) => (
                                <li key={item} className="flex items-start gap-2">
                                    <CheckCircle2 className="h-4 w-4 text-[#004DEB] shrink-0 mt-0.5" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="rounded-2xl border border-[#DCE4F0] bg-white p-6 shadow-sm">
                        <h2 className="text-xl font-bold text-[#0F172A]">
                            Ongoing Support &amp; Maintenance
                        </h2>
                        <ul className="mt-4 space-y-2.5 text-sm text-[#475569]">
                            {supportItems.map((item) => (
                                <li key={item} className="flex items-start gap-2">
                                    <CheckCircle2 className="h-4 w-4 text-[#004DEB] shrink-0 mt-0.5" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-6">
                            <Link
                                href="/contact-us"
                                className="inline-block rounded-xl bg-[#004DEB] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0038B8]"
                            >
                                Get a Free Consultation
                            </Link>
                        </div>
                    </div>
                </section>
            </main>

            <SiteFooter />
        </div>
    );
}
