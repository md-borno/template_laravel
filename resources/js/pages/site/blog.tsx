import { useState } from 'react';
import { Link } from '@inertiajs/react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Seo from '@/components/seo';
import SiteNavbar from '@/components/site-navbar';
import SiteFooter from '@/components/site-footer';
import FooterContent from '@/components/footer-content';
import { resolveImageUrl } from '@/lib/image-url';

interface Post {
    id: number;
    title: string;
    category?: string | null;
    author_name?: string | null;
    body: string;
    image: string | null;
}

export default function Blog({
    posts,
    content,
}: {
    posts: Post[];
    content?: any;
}) {
    const [copied, setCopied] = useState(false);

    const featuredPost = posts.length > 0 ? posts[0] : null;
    const sidebarPosts = posts.length > 1 ? posts.slice(1) : [];

    const handleShare = (postId: number) => {
        const url = `${window.location.origin}/blog/${postId}`;
        navigator.clipboard.writeText(url).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };

    return (
        <div className="flex min-h-screen flex-col bg-[#F8FAFC]">
            <Seo
                title={
                    content?.seo_title ||
                    'Tech Blog & Engineering Insights | CODLEXA'
                }
                description={
                    content?.seo_description ||
                    'Stay ahead with in-depth articles on software architecture, modern web development, engineering practices, and digital technology trends from CODLEXA.'
                }
            />
            <SiteNavbar />

            <main className="mx-auto mt-24 w-full max-w-7xl flex-1 px-6 py-12 font-sans">
                <div className="mb-12 text-left">
                    <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
                        {content?.heading || 'Our Latest Articles'}
                    </h1>
                </div>

                {posts.length === 0 ? (
                    <div className="rounded-2xl border border-[#DCE4F0] bg-white p-12 text-center text-[#64748B]">
                        {content?.empty_text || 'No blog posts published yet.'}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
                        {/* Left Column: Featured Post */}
                        {featuredPost && (
                            <div className="lg:col-span-7 xl:col-span-8">
                                <article className="group relative rounded-3xl border border-[#DCE4F0] bg-white p-6 shadow-xs transition-all duration-300 hover:border-[#00D0F4] hover:shadow-xl">
                                    <Link
                                        href={`/blog/${featuredPost.id}`}
                                        className="group/image block"
                                    >
                                        <div className="overflow-hidden rounded-2xl border border-[#DCE4F0] bg-white mb-6 aspect-[16/10] md:aspect-video relative">
                                            {featuredPost.image ? (
                                                <img
                                                    src={resolveImageUrl(
                                                        featuredPost.image,
                                                    )}
                                                    alt={featuredPost.title}
                                                    referrerPolicy="no-referrer"
                                                    loading="lazy"
                                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                />
                                            ) : (
                                                <div className="h-full w-full bg-slate-200 flex items-center justify-center text-slate-400">
                                                    No Image
                                                </div>
                                            )}
                                        </div>

                                        {featuredPost.category && (
                                            <span className="mb-3 inline-block rounded-full bg-[#E0FAFF] px-3 py-1 text-xs font-bold text-[#009FCE]">
                                                {featuredPost.category}
                                            </span>
                                        )}

                                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#0F172A] mb-4 group-hover:text-[#004DEB] transition-colors">
                                            {featuredPost.title}
                                        </h2>
                                    </Link>

                                    <div className="mb-6 line-clamp-3 break-words text-base leading-relaxed text-[#64748B] [&_a]:font-medium [&_a]:text-[#004DEB] [&_a]:underline [&_a]:underline-offset-2 [&_blockquote]:border-l-2 [&_blockquote]:border-[#00D0F4] [&_blockquote]:pl-3 [&_h1]:inline [&_h1]:font-bold [&_h2]:inline [&_h2]:font-bold [&_h3]:inline [&_h3]:font-bold [&_li]:inline [&_li]:after:content-['_'] [&_ol]:inline [&_p]:inline [&_strong]:font-bold [&_ul]:inline">
                                        <ReactMarkdown
                                            remarkPlugins={[remarkGfm]}
                                        >
                                            {featuredPost.body}
                                        </ReactMarkdown>
                                    </div>

                                    <div className="flex items-center justify-between flex-wrap gap-4 pt-4 border-t border-[#DCE4F0] text-sm text-[#64748B]">
                                        <div className="flex items-center gap-3">
                                            <span className="bg-[#EAF2FF] text-[#004DEB] px-3 py-1 rounded-full font-bold text-xs">
                                                {content?.featured_badge ||
                                                    'Featured'}
                                            </span>
                                            <Link
                                                href={`/blog/${featuredPost.id}`}
                                                className="text-xs font-bold text-[#004DEB] hover:text-[#0038B8]"
                                            >
                                                Read Article →
                                            </Link>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleShare(featuredPost.id)
                                            }
                                            className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE4F0] bg-[#F8FAFC] px-3.5 py-1.5 text-xs font-semibold text-[#0F172A] transition hover:border-[#00D0F4] hover:bg-[#E0FAFF] hover:text-[#009FCE]"
                                        >
                                            <svg
                                                className="h-3.5 w-3.5"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                                                />
                                            </svg>
                                            {copied
                                                ? 'Link Copied!'
                                                : 'Share Link'}
                                        </button>
                                    </div>
                                </article>
                            </div>
                        )}

                        {/* Right Column: Trending / Sidebar Posts */}
                        <div className="lg:col-span-5 xl:col-span-4 flex flex-col gap-6">
                            <div className="relative overflow-hidden rounded-2xl bg-[#0F172A] p-8 min-h-[140px] flex items-center shadow-lg text-white">
                                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#004DEB]/25 blur-2xl"></div>
                                <h3 className="relative z-10 text-2xl font-extrabold tracking-tight text-white leading-tight">
                                    {content?.sidebar_heading ||
                                        'Trending Articles & Updates'}
                                </h3>
                            </div>

                            <div className="flex flex-col gap-4">
                                {sidebarPosts.map((p) => (
                                    <div
                                        key={p.id}
                                        className="group rounded-2xl border border-[#DCE4F0] bg-white p-4 shadow-xs transition-all hover:border-[#00D0F4] hover:shadow-md"
                                    >
                                        <Link
                                            href={`/blog/${p.id}`}
                                            className="flex gap-4"
                                        >
                                            <div className="h-20 w-24 md:h-24 md:w-32 flex-shrink-0 overflow-hidden rounded-xl border border-[#DCE4F0] bg-slate-100">
                                                {p.image ? (
                                                    <img
                                                        src={resolveImageUrl(
                                                            p.image,
                                                        )}
                                                        alt={p.title}
                                                        referrerPolicy="no-referrer"
                                                        loading="lazy"
                                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                    />
                                                ) : (
                                                    <div className="h-full w-full flex items-center justify-center text-slate-400 text-xs">
                                                        No Image
                                                    </div>
                                                )}
                                            </div>

                                            <div className="flex flex-col justify-between py-0.5 flex-1 min-w-0">
                                                <div>
                                                    {p.category && (
                                                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#009FCE]">
                                                            {p.category}
                                                        </span>
                                                    )}
                                                    <h4 className="font-bold text-[#0F172A] leading-snug line-clamp-2 group-hover:text-[#004DEB] transition-colors text-sm sm:text-base">
                                                        {p.title}
                                                    </h4>
                                                </div>

                                                <div className="mt-2 flex items-center justify-between text-xs text-[#64748B]">
                                                    <span className="font-semibold text-[#004DEB]">
                                                        Read article →
                                                    </span>
                                                </div>
                                            </div>
                                        </Link>

                                        <div className="mt-3 pt-2 border-t border-[#DCE4F0] flex justify-end">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleShare(p.id)
                                                }
                                                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#64748B] hover:text-[#004DEB]"
                                            >
                                                <svg
                                                    className="h-3 w-3"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                                                    />
                                                </svg>
                                                {copied
                                                    ? 'Copied!'
                                                    : 'Share Link'}
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </main>

            <FooterContent />
            <SiteFooter />
        </div>
    );
}
