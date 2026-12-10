import { Link } from '@inertiajs/react';
import SiteNavbar from '@/components/site-navbar';
import SiteFooter from '@/components/site-footer';
import FooterContent from '@/components/footer-content';
import Seo from '@/components/seo';
import { resolveImageUrl } from '@/lib/image-url';
import { ArrowUpRight } from 'lucide-react';

export interface ProjectItem {
    id?: number;
    title: string;
    category?: string | null;
    description: string;
    image?: string | null;
    tag?: string | null;
    accent?: string;
    link_text?: string;
    link_url?: string;
    client_name?: string | null;
    tech_stack?: string[] | null;
}

export default function Portfolio({
    content,
    projects = [],
}: {
    content?: any;
    projects?: ProjectItem[];
}) {
    const seoTitle =
        content?.seo_title ??
        'Client Projects & Engineering Portfolio | CODLEXA';
    const seoDescription =
        content?.seo_description ??
        'Explore our featured case studies, enterprise applications, and modern digital products built with scalable architecture and precision engineering.';
    const badge = content?.badge ?? 'Selected Works';
    const heading = content?.heading ?? 'Engineered for Real-World Impact';
    const subtitle =
        content?.subtitle ??
        'Explore our portfolio of scalable web applications, enterprise platforms, and digital products.';

    return (
        <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
            <Seo title={seoTitle} description={seoDescription} />
            <SiteNavbar />

            <main className="mx-auto max-w-7xl px-6 py-24 sm:py-32">
                <div className="mx-auto max-w-3xl text-center">
                    {badge && (
                        <span className="inline-block rounded-full bg-[#FFFBEB] px-4 py-1 text-xs font-bold tracking-wider text-[#713F12] uppercase border border-[#EAB308]/40 mb-4">
                            {badge}
                        </span>
                    )}
                    <h1 className="text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
                        {heading}
                    </h1>
                    <p className="mt-4 text-lg text-[#64748B]">{subtitle}</p>
                </div>

                {projects.length === 0 ? (
                    <div className="mt-16 rounded-3xl border border-[#DCE4F0] bg-white p-12 text-center text-[#64748B]">
                        No projects published yet. Add projects from the Admin
                        Dashboard.
                    </div>
                ) : (
                    <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
                        {projects.map((project, i) => {
                            const accent =
                                project.accent || 'from-[#004DEB] to-[#007FF5]';
                            const linkUrl = project.link_url || '/contact-us';
                            const linkText =
                                project.link_text || 'Explore project details';
                            const isExternal = /^https?:\/\//.test(linkUrl);

                            return (
                                <div
                                    key={project.id ?? i}
                                    className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#DCE4F0] bg-white p-8 shadow-xs transition-all duration-300 hover:shadow-xl hover:border-[#00D0F4]/60 hover:-translate-y-1"
                                >
                                    <div className="mb-6 flex items-center justify-between gap-2">
                                        {project.category ? (
                                            <span className="rounded-full bg-[#E0FAFF] px-3.5 py-1 text-xs font-bold text-[#009FCE]">
                                                {project.category}
                                            </span>
                                        ) : (
                                            <span />
                                        )}
                                        {project.tag && (
                                            <span className="rounded-full bg-[#EAB308] px-3 py-1 text-xs font-bold text-[#0F172A] shadow-xs">
                                                {project.tag}
                                            </span>
                                        )}
                                    </div>

                                    {/* Project Image or Gradient Preview Box */}
                                    {project.image ? (
                                        <div className="mb-6 h-56 w-full overflow-hidden rounded-2xl border border-[#DCE4F0] bg-slate-100 relative">
                                            <img
                                                src={resolveImageUrl(project.image)}
                                                alt={project.title}
                                                referrerPolicy="no-referrer"
                                                loading="lazy"
                                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                        </div>
                                    ) : (
                                        <div
                                            className={`mb-6 h-56 w-full rounded-2xl bg-gradient-to-br ${accent} flex items-center justify-center p-6 text-white shadow-inner relative overflow-hidden group-hover:scale-[1.01] transition-transform`}
                                        >
                                            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                                            <div className="text-center">
                                                <div className="font-extrabold text-2xl tracking-tight drop-shadow-sm">
                                                    {project.title}
                                                </div>
                                                <div className="text-xs uppercase tracking-widest text-white/80 mt-1">
                                                    {project.client_name ||
                                                        'Live Case Study'}
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    <div>
                                        {project.client_name && project.image && (
                                            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#004DEB]">
                                                Client: {project.client_name}
                                            </p>
                                        )}
                                        <h3 className="text-2xl font-bold text-[#0F172A] group-hover:text-[#004DEB] transition-colors">
                                            {project.title}
                                        </h3>
                                        <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                                            {project.description}
                                        </p>

                                        {Array.isArray(project.tech_stack) &&
                                            project.tech_stack.length > 0 && (
                                                <div className="mt-4 flex flex-wrap gap-1.5">
                                                    {project.tech_stack.map(
                                                        (tech, tIdx) => (
                                                            <span
                                                                key={`${tech}-${tIdx}`}
                                                                className="rounded-md border border-[#DCE4F0] bg-[#F8FAFC] px-2.5 py-0.5 text-xs font-semibold text-[#0F172A]"
                                                            >
                                                                {tech}
                                                            </span>
                                                        ),
                                                    )}
                                                </div>
                                            )}
                                    </div>

                                    <div className="mt-8 pt-4 border-t border-[#DCE4F0]">
                                        {isExternal ? (
                                            <a
                                                href={linkUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 text-sm font-semibold text-[#004DEB] transition-colors group-hover:text-[#0038B8]"
                                            >
                                                {linkText}{' '}
                                                <ArrowUpRight className="h-4 w-4" />
                                            </a>
                                        ) : (
                                            <Link
                                                href={linkUrl}
                                                className="inline-flex items-center gap-2 text-sm font-semibold text-[#004DEB] transition-colors group-hover:text-[#0038B8]"
                                            >
                                                {linkText}{' '}
                                                <ArrowUpRight className="h-4 w-4" />
                                            </Link>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </main>

            <FooterContent />
            <SiteFooter />
        </div>
    );
}
