import { Link } from '@inertiajs/react';
import { useState } from 'react';
import SiteNavbar from '@/components/site-navbar';
import SiteFooter from '@/components/site-footer';
import Seo from '@/components/seo';
import { resolveImageUrl } from '@/lib/image-url';
import { ArrowUpRight, Play } from 'lucide-react';

export interface ProjectItem {
    id?: number;
    title: string;
    category?: string | null;
    description: string;
    image?: string | null;
    video_url?: string | null;
    tag?: string | null;
    accent?: string;
    link_text?: string;
    link_url?: string;
    client_name?: string | null;
    tech_stack?: string[] | null;
}

type VideoEmbed =
    | { kind: 'iframe'; src: string }
    | { kind: 'video'; src: string }
    | { kind: 'link'; src: string };

function resolveVideoEmbed(raw?: string | null): VideoEmbed | null {
    if (!raw) return null;
    const url = raw.trim();
    if (!url) return null;

    // YouTube: watch?v=, youtu.be/, shorts/, embed/
    const ytMatch = url.match(
        /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/,
    );
    if (ytMatch?.[1]) {
        return {
            kind: 'iframe',
            src: `https://www.youtube.com/embed/${ytMatch[1]}?rel=0`,
        };
    }

    // Vimeo
    const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (vimeoMatch?.[1]) {
        return {
            kind: 'iframe',
            src: `https://player.vimeo.com/video/${vimeoMatch[1]}`,
        };
    }

    // Google Drive public file preview
    const driveMatch =
        url.match(/drive\.google\.com\/file\/(?:u\/\d+\/)?d\/([\w-]+)/) ||
        url.match(/drive\.google\.com\/(?:open|uc)\?(?:.*&)?id=([\w-]+)/);
    if (driveMatch?.[1]) {
        return {
            kind: 'iframe',
            src: `https://drive.google.com/file/d/${driveMatch[1]}/preview`,
        };
    }

    // Direct HTML5 video file
    if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url)) {
        return { kind: 'video', src: url };
    }

    return { kind: 'link', src: url };
}

export default function Portfolio({
    content,
    projects = [],
}: {
    content?: any;
    projects?: ProjectItem[];
}) {
    const [playingVideos, setPlayingVideos] = useState<Record<string, boolean>>({});
    const projectList = Array.isArray(projects) ? projects : [];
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
                        <span className="inline-block rounded-full bg-[#EAF2FF] px-4 py-1 text-xs font-bold tracking-wider text-[#004DEB] uppercase border border-[#DCE4F0] mb-4">
                            {badge}
                        </span>
                    )}
                    <h1 className="text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
                        {heading}
                    </h1>
                    <p className="mt-4 text-lg text-[#64748B]">{subtitle}</p>
                </div>

                {projectList.length === 0 ? (
                    <div className="mt-16 rounded-3xl border border-[#DCE4F0] bg-white p-12 text-center text-[#64748B]">
                        No projects published yet. Add projects from the Admin
                        Dashboard.
                    </div>
                ) : (
                    <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
                        {projectList.map((project, i) => {
                            const accent =
                                project.accent || 'from-[#004DEB] to-[#007FF5]';
                            const linkUrl = project.link_url || '/contact-us';
                            const linkText =
                                project.link_text || 'Explore project details';
                            const isExternal = /^https?:\/\//.test(linkUrl);
                            const videoEmbed = resolveVideoEmbed(
                                project.video_url,
                            );
                            const cardKey = String(project.id ?? i);
                            const showVideo =
                                !!videoEmbed &&
                                (!project.image || !!playingVideos[cardKey]);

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
                                            <span className="rounded-full bg-[#EAF2FF] border border-[#DCE4F0] px-3 py-1 text-xs font-bold text-[#004DEB]">
                                                {project.tag}
                                            </span>
                                        )}
                                    </div>

                                    {/* Project Video, Image, or Gradient Preview Box */}
                                    {showVideo && videoEmbed ? (
                                        <div className="mb-6 relative">
                                            <div className="h-56 w-full overflow-hidden rounded-2xl border border-[#DCE4F0] bg-slate-950">
                                                {videoEmbed.kind === 'iframe' ? (
                                                    <iframe
                                                        src={videoEmbed.src}
                                                        title={`${project.title} video`}
                                                        loading="lazy"
                                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                        allowFullScreen
                                                        className="h-full w-full border-0"
                                                    />
                                                ) : videoEmbed.kind === 'video' ? (
                                                    <video
                                                        src={videoEmbed.src}
                                                        controls
                                                        playsInline
                                                        preload="metadata"
                                                        className="h-full w-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="flex h-full w-full items-center justify-center p-6">
                                                        <a
                                                            href={videoEmbed.src}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="inline-flex items-center gap-2 rounded-xl bg-[#004DEB] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#0038B8]"
                                                        >
                                                            <Play className="h-4 w-4" />
                                                            Watch Project Video
                                                        </a>
                                                    </div>
                                                )}
                                            </div>
                                            {project.image && (
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setPlayingVideos((prev) => ({
                                                            ...prev,
                                                            [cardKey]: false,
                                                        }))
                                                    }
                                                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#004DEB] hover:underline"
                                                >
                                                    Show cover image
                                                </button>
                                            )}
                                        </div>
                                    ) : project.image ? (
                                        <div className="mb-6 h-56 w-full overflow-hidden rounded-2xl border border-[#DCE4F0] bg-slate-100 relative">
                                            <img
                                                src={resolveImageUrl(project.image)}
                                                alt={project.title}
                                                referrerPolicy="no-referrer"
                                                loading="lazy"
                                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                            {videoEmbed && (
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setPlayingVideos((prev) => ({
                                                            ...prev,
                                                            [cardKey]: true,
                                                        }))
                                                    }
                                                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#0F172A]/85 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur-sm transition hover:bg-[#004DEB]"
                                                >
                                                    <Play className="h-3.5 w-3.5 fill-current" />
                                                    Watch Video
                                                </button>
                                            )}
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
                                                    {project.category || 'Codlexa Product'}
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    <div>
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

            <SiteFooter />
        </div>
    );
}
