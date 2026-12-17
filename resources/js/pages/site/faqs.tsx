import { Link } from '@inertiajs/react';
import Seo from '@/components/seo';
import SiteNavbar from '@/components/site-navbar';
import SiteFooter from '@/components/site-footer';
import FooterContent from '@/components/footer-content';

const FAQ_GROUPS = [
    {
        group: 'Pricing, Setup & Hardware',
        items: [
            {
                q: 'How much does it cost?',
                a: 'It depends on the product or scope. Codlexa Doctor starts at ৳1,999/month (Solo Doctor), with Clinic (৳4,999/month) and Multi-Chamber (৳12,999/month) plans (yearly billing includes 2 months free). Custom software and Camview are quoted after consultation.',
            },
            {
                q: 'How long does setup take?',
                a: 'Standard products are usually quick after account creation and basic configuration. Custom software projects follow an agreed, scope-based timeline.',
            },
            {
                q: 'Do we need new hardware?',
                a: 'Codlexa Doctor needs only a computer, tablet, or smartphone with internet access. For Camview, existing cameras and network setup are checked before any new hardware is recommended.',
            },
            {
                q: 'How can we pay?',
                a: 'Payment methods are agreed at purchase — bank transfer, mobile banking, or online payment where available.',
            },
            {
                q: 'Can we cancel anytime?',
                a: 'Yes. You can cancel anytime, and the subscription stays active until the end of the current billing period.',
            },
        ],
    },
    {
        group: 'Security, Customisation, Integrations & Support',
        items: [
            {
                q: 'Is our data safe?',
                a: 'We use HTTPS encryption in transit, role-based access control (RBAC), audit logs, scheduled daily backups, and chamber/branch-level data separation. Clients own their data.',
            },
            {
                q: 'Can it be customised?',
                a: 'Yes — features, workflows, reports, and design can be tailored to follow your business process.',
            },
            {
                q: 'Can you integrate with our existing systems?',
                a: 'In many cases, yes — SMS, email, payment, and other services can be connected via available integrations and APIs.',
            },
            {
                q: 'Do you provide training?',
                a: 'Yes — we provide setup guidance and user training so your team can start confidently.',
            },
            {
                q: 'What support is included?',
                a: 'Bug fixing, software and security updates, feature improvements, hosting/deployment support, and guidance by phone, WhatsApp (+880 1706-144654), and email (codlexa.info@gmail.com).',
            },
        ],
    },
];

export default function Faqs() {
    return (
        <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
            <Seo
                title="Frequently Asked Questions | Codlexa"
                description="Answers about Codlexa Doctor pricing, Camview camera compatibility, custom software setup, data security, training, support, and cancellation."
            />
            <SiteNavbar />

            <main className="mx-auto w-full max-w-5xl flex-1 px-6 pt-28 pb-20">
                <div className="text-center max-w-3xl mx-auto">
                    <span className="inline-flex rounded-full bg-[#EAF2FF] px-4 py-1 text-xs font-bold tracking-widest text-[#004DEB] uppercase border border-[#DCE4F0]">
                        FAQs
                    </span>
                    <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
                        Frequently Asked Questions
                    </h1>
                    <p className="mt-4 text-lg text-[#64748B]">
                        Clear answers about Codlexa products, custom software projects, security, and support.
                    </p>
                </div>

                <div className="mt-14 space-y-12">
                    {FAQ_GROUPS.map((group) => (
                        <section key={group.group}>
                            <h2 className="text-xl font-bold text-[#0F172A] mb-5">
                                {group.group}
                            </h2>
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                {group.items.map((item) => (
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
                            href="/portfolio"
                            className="rounded-xl border border-slate-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                        >
                            See Our Products
                        </Link>
                    </div>
                </div>
            </main>

            <FooterContent />
            <SiteFooter />
        </div>
    );
}
