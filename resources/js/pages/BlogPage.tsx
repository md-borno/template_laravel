import { Head, router, useForm } from '@inertiajs/react';
import { Edit3, Eye, ImagePlus, Plus, Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { toast } from 'sonner';
import {
    CmsCard,
    CmsField,
    cmsInputClass,
    CmsPageHeader,
    CmsTabs,
    saveCmsPageContent,
} from '@/components/cms/cms-fields';
import { resolveImageUrl } from '@/lib/image-url';

interface Post {
    id: number;
    title: string;
    category?: string | null;
    author_name?: string | null;
    author_role?: string | null;
    is_published?: boolean;
    body: string;
    image: string | null;
    created_at?: string;
}

export default function BlogPage({
    posts,
    content,
}: {
    posts: Post[];
    content?: any;
}) {
    const [tab, setTab] = useState('posts');
    const [pageForm, setPageForm] = useState<any>(content ?? {});
    const [savingPage, setSavingPage] = useState(false);

    const [editId, setEditId] = useState<number | null>(null);
    const [existingImage, setExistingImage] = useState<string | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [showPreview, setShowPreview] = useState(false);

    const { data, setData, post, reset, processing, errors, transform } =
        useForm<{
            title: string;
            category: string;
            author_name: string;
            author_role: string;
            is_published: boolean;
            body: string;
            image: File | null;
            image_url: string;
            remove_image: boolean;
        }>({
            title: '',
            category: '',
            author_name: '',
            author_role: '',
            is_published: true,
            body: '',
            image: null,
            image_url: '',
            remove_image: false,
        });

    const clear = () => {
        reset();
        setEditId(null);
        setExistingImage(null);
        setPreview(null);
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const url = editId ? `/dashboard/blog/${editId}` : '/dashboard/blog';
        transform((formData) => ({
            ...formData,
            ...(editId ? { _method: 'put' } : {}),
        }));
        post(url, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                toast.success(
                    editId ? 'Blog post updated!' : 'Blog post published!',
                );
                clear();
            },
        });
    };

    const edit = (p: Post) => {
        setEditId(p.id);
        setExistingImage(p.image);
        setPreview(null);
        setData({
            title: p.title,
            category: p.category || '',
            author_name: p.author_name || '',
            author_role: p.author_role || '',
            is_published: p.is_published !== false,
            body: p.body,
            image: null,
            image_url: '',
            remove_image: false,
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] ?? null;
        setData((prev) => ({
            ...prev,
            image: file,
            remove_image: false,
        }));
        setPreview(file ? URL.createObjectURL(file) : null);
    };

    const activePreviewSrc =
        preview ||
        (data.image_url ? resolveImageUrl(data.image_url) : '') ||
        (!data.remove_image && existingImage
            ? resolveImageUrl(existingImage)
            : '');

    return (
        <>
            <Head title="Blog Posts CMS" />

            <div className="p-6 max-w-6xl">
                <CmsPageHeader
                    title="Blog & Articles Manager"
                    subtitle="Write, edit, upload cover images, and publish Markdown articles, or customize Blog page headings & SEO."
                    liveHref="/blog"
                    targets={[
                        {
                            label: 'Blog Index',
                            url: '/blog',
                            note: 'Published articles list & page SEO',
                        },
                        {
                            label: 'Article Detail Pages',
                            url: '/blog/1',
                            note: 'Individual /blog/{id} article view',
                        },
                    ]}
                    saving={tab === 'settings' ? savingPage : undefined}
                    onSave={
                        tab === 'settings'
                            ? () =>
                                  saveCmsPageContent(
                                      'blog',
                                      pageForm,
                                      setSavingPage,
                                  )
                            : undefined
                    }
                />

                <CmsTabs
                    active={tab}
                    onChange={setTab}
                    tabs={[
                        {
                            id: 'posts',
                            label: 'Articles & Posts',
                            badge: posts.length,
                        },
                        { id: 'settings', label: 'Blog Page Headings & SEO' },
                    ]}
                />

                {tab === 'posts' && (
                    <>
                        <CmsCard
                            title={
                                editId
                                    ? `Editing Article #${editId}`
                                    : 'Write New Blog Post'
                            }
                            action={
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPreview((prev) => !prev)
                                    }
                                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE4F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-bold text-[#0F172A] hover:border-[#004DEB]"
                                >
                                    <Eye className="h-3.5 w-3.5 text-[#004DEB]" />
                                    {showPreview
                                        ? 'Hide Markdown Preview'
                                        : 'Live Markdown Preview'}
                                </button>
                            }
                        >
                            <form onSubmit={submit} className="space-y-4">
                                <div className="grid gap-4 sm:grid-cols-[2fr_1fr]">
                                    <CmsField label="Article Title *">
                                        <input
                                            type="text"
                                            required
                                            placeholder="Enter an engaging headline..."
                                            value={data.title}
                                            onChange={(e) =>
                                                setData('title', e.target.value)
                                            }
                                            className={cmsInputClass}
                                        />
                                        {errors.title && (
                                            <p className="mt-1 text-xs font-bold text-red-600">
                                                {errors.title}
                                            </p>
                                        )}
                                    </CmsField>

                                    <CmsField label="Category Badge (Optional)">
                                        <input
                                            type="text"
                                            placeholder="e.g. Architecture, AI, Engineering"
                                            value={data.category}
                                            onChange={(e) =>
                                                setData(
                                                    'category',
                                                    e.target.value,
                                                )
                                            }
                                            className={cmsInputClass}
                                        />
                                    </CmsField>
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <CmsField label="Author Name (Optional)">
                                        <input
                                            type="text"
                                            placeholder={
                                                pageForm.default_author_name ||
                                                'CODLEXA Engineering'
                                            }
                                            value={data.author_name}
                                            onChange={(e) =>
                                                setData(
                                                    'author_name',
                                                    e.target.value,
                                                )
                                            }
                                            className={cmsInputClass}
                                        />
                                    </CmsField>
                                    <CmsField label="Author Role / Title (Optional)">
                                        <input
                                            type="text"
                                            placeholder={
                                                pageForm.default_author_role ||
                                                'Software Architecture & Design'
                                            }
                                            value={data.author_role}
                                            onChange={(e) =>
                                                setData(
                                                    'author_role',
                                                    e.target.value,
                                                )
                                            }
                                            className={cmsInputClass}
                                        />
                                    </CmsField>
                                </div>

                                <div
                                    className={
                                        showPreview
                                            ? 'grid gap-4 lg:grid-cols-2'
                                            : ''
                                    }
                                >
                                    <CmsField
                                        label="Article Body (Markdown supported) *"
                                        hint="Supports **bold**, *italic*, # headings, - bullet lists, ```code blocks```, and [links](https://...)."
                                    >
                                        <textarea
                                            rows={14}
                                            required
                                            value={data.body}
                                            onChange={(e) =>
                                                setData('body', e.target.value)
                                            }
                                            className={cmsInputClass}
                                        />
                                        {errors.body && (
                                            <p className="mt-1 text-xs font-bold text-red-600">
                                                {errors.body}
                                            </p>
                                        )}
                                    </CmsField>

                                    {showPreview && (
                                        <div>
                                            <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                                                Live Preview
                                            </span>
                                            <div className="h-[330px] overflow-y-auto rounded-xl border border-[#DCE4F0] bg-[#F8FAFC] p-4 text-sm text-[#334155] [&_h1]:text-xl [&_h1]:font-bold [&_h1]:mb-2 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:mb-2 [&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-5">
                                                <ReactMarkdown
                                                    remarkPlugins={[remarkGfm]}
                                                >
                                                    {data.body ||
                                                        '*Start typing to preview your Markdown...*'}
                                                </ReactMarkdown>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Cover Image */}
                                <div className="rounded-2xl border border-[#DCE4F0] bg-[#F8FAFC] p-4 space-y-3">
                                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                                        Featured Cover Image
                                    </label>
                                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                                        {activePreviewSrc ? (
                                            <img
                                                src={activePreviewSrc}
                                                alt=""
                                                referrerPolicy="no-referrer"
                                                className="h-28 w-44 rounded-xl object-cover border border-[#DCE4F0] bg-white"
                                            />
                                        ) : (
                                            <div className="flex h-28 w-44 items-center justify-center rounded-xl border border-dashed border-[#DCE4F0] bg-white text-xs text-[#94A3B8]">
                                                No Cover Image
                                            </div>
                                        )}

                                        <div className="flex-1 space-y-2">
                                            <div className="flex flex-wrap gap-2">
                                                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#004DEB] px-4 py-2 text-xs font-bold text-white hover:bg-[#0038B8]">
                                                    <ImagePlus className="h-4 w-4" />
                                                    <span>
                                                        Upload Cover Image
                                                    </span>
                                                    <input
                                                        type="file"
                                                        accept="image/*"
                                                        onChange={onFile}
                                                        className="hidden"
                                                    />
                                                </label>
                                                {activePreviewSrc && (
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            setPreview(null);
                                                            setData((prev) => ({
                                                                ...prev,
                                                                image: null,
                                                                image_url: '',
                                                                remove_image: true,
                                                            }));
                                                        }}
                                                        className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-600"
                                                    >
                                                        Remove Image
                                                    </button>
                                                )}
                                            </div>
                                            <input
                                                type="text"
                                                placeholder="Or paste cover image URL (https://...)"
                                                className={cmsInputClass}
                                                value={data.image_url}
                                                onChange={(e) =>
                                                    setData((prev) => ({
                                                        ...prev,
                                                        image_url:
                                                            e.target.value,
                                                        remove_image: false,
                                                    }))
                                                }
                                            />
                                            {errors.image && (
                                                <p className="text-xs font-bold text-red-600">
                                                    {errors.image}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <label className="flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
                                    <input
                                        type="checkbox"
                                        checked={data.is_published}
                                        onChange={(e) =>
                                            setData(
                                                'is_published',
                                                e.target.checked,
                                            )
                                        }
                                    />
                                    Published (Uncheck to save as hidden draft)
                                </label>

                                <div className="flex items-center gap-3 pt-2">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="inline-flex items-center gap-2 rounded-xl bg-[#004DEB] px-6 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#0038B8] disabled:opacity-60"
                                    >
                                        <Plus className="h-4 w-4" />
                                        {processing
                                            ? 'Saving...'
                                            : editId
                                              ? 'Update Article'
                                              : 'Publish Article'}
                                    </button>

                                    {editId && (
                                        <button
                                            type="button"
                                            onClick={clear}
                                            className="rounded-xl border border-[#DCE4F0] bg-white px-5 py-2.5 text-sm font-semibold text-[#64748B] hover:bg-[#F8FAFC]"
                                        >
                                            Cancel Edit
                                        </button>
                                    )}
                                </div>
                            </form>
                        </CmsCard>

                        <CmsCard title={`All Articles (${posts.length})`}>
                            {posts.length === 0 ? (
                                <p className="py-6 text-center text-sm text-[#64748B]">
                                    No blog posts created yet.
                                </p>
                            ) : (
                                <div className="space-y-3">
                                    {posts.map((p) => (
                                        <div
                                            key={p.id}
                                            className="flex flex-col justify-between gap-4 rounded-2xl border border-[#DCE4F0] bg-[#F8FAFC] p-4 sm:flex-row sm:items-center"
                                        >
                                            <div className="flex items-center gap-4">
                                                {p.image ? (
                                                    <img
                                                        src={resolveImageUrl(
                                                            p.image,
                                                        )}
                                                        alt=""
                                                        referrerPolicy="no-referrer"
                                                        className="h-14 w-20 shrink-0 rounded-xl object-cover border border-[#DCE4F0]"
                                                    />
                                                ) : (
                                                    <div className="flex h-14 w-20 shrink-0 items-center justify-center rounded-xl border border-[#DCE4F0] bg-white text-[10px] text-[#94A3B8]">
                                                        No Img
                                                    </div>
                                                )}
                                                <div>
                                                    <div className="flex items-center gap-2">
                                                        {p.category && (
                                                            <span className="rounded-full bg-[#E0FAFF] px-2.5 py-0.5 text-[10px] font-bold text-[#009FCE]">
                                                                {p.category}
                                                            </span>
                                                        )}
                                                        <span
                                                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                                                p.is_published !==
                                                                false
                                                                    ? 'bg-emerald-100 text-emerald-700'
                                                                    : 'bg-amber-100 text-amber-800'
                                                            }`}
                                                        >
                                                            {p.is_published !==
                                                            false
                                                                ? 'Published'
                                                                : 'Draft'}
                                                        </span>
                                                    </div>
                                                    <h3 className="mt-1 font-bold text-[#0F172A]">
                                                        {p.title}
                                                    </h3>
                                                </div>
                                            </div>
                                            <div className="flex shrink-0 items-center gap-2">
                                                <a
                                                    href={`/blog/${p.id}`}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="rounded-lg border border-[#DCE4F0] bg-white px-3 py-1.5 text-xs font-bold text-[#64748B] hover:text-[#004DEB]"
                                                >
                                                    View
                                                </a>
                                                <button
                                                    type="button"
                                                    onClick={() => edit(p)}
                                                    className="inline-flex items-center gap-1 rounded-lg bg-[#EAF2FF] px-3 py-1.5 text-xs font-bold text-[#004DEB]"
                                                >
                                                    <Edit3 className="h-3.5 w-3.5" />{' '}
                                                    Edit
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        confirm(
                                                            'Delete this post?',
                                                        ) &&
                                                        router.delete(
                                                            `/dashboard/blog/${p.id}`,
                                                            {
                                                                preserveScroll: true,
                                                                onSuccess: () =>
                                                                    toast.success(
                                                                        'Post deleted',
                                                                    ),
                                                            },
                                                        )
                                                    }
                                                    className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600"
                                                >
                                                    <Trash2 className="h-3.5 w-3.5" />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CmsCard>
                    </>
                )}

                {tab === 'settings' && (
                    <CmsCard title="Blog Page Headings, Author Defaults & SEO">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <CmsField label="Main Blog Page Heading">
                                <input
                                    type="text"
                                    className={cmsInputClass}
                                    value={pageForm.heading || ''}
                                    onChange={(e) =>
                                        setPageForm({
                                            ...pageForm,
                                            heading: e.target.value,
                                        })
                                    }
                                />
                            </CmsField>
                            <CmsField label="Sidebar Banner Heading">
                                <input
                                    type="text"
                                    className={cmsInputClass}
                                    value={pageForm.sidebar_heading || ''}
                                    onChange={(e) =>
                                        setPageForm({
                                            ...pageForm,
                                            sidebar_heading: e.target.value,
                                        })
                                    }
                                />
                            </CmsField>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-3">
                            <CmsField label="Featured Badge Label">
                                <input
                                    type="text"
                                    className={cmsInputClass}
                                    value={pageForm.featured_badge || ''}
                                    onChange={(e) =>
                                        setPageForm({
                                            ...pageForm,
                                            featured_badge: e.target.value,
                                        })
                                    }
                                />
                            </CmsField>
                            <CmsField label="Default Author Name">
                                <input
                                    type="text"
                                    className={cmsInputClass}
                                    value={pageForm.default_author_name || ''}
                                    onChange={(e) =>
                                        setPageForm({
                                            ...pageForm,
                                            default_author_name: e.target.value,
                                        })
                                    }
                                />
                            </CmsField>
                            <CmsField label="Default Author Role">
                                <input
                                    type="text"
                                    className={cmsInputClass}
                                    value={pageForm.default_author_role || ''}
                                    onChange={(e) =>
                                        setPageForm({
                                            ...pageForm,
                                            default_author_role: e.target.value,
                                        })
                                    }
                                />
                            </CmsField>
                        </div>

                        <CmsField label="Empty State Message">
                            <input
                                type="text"
                                className={cmsInputClass}
                                value={pageForm.empty_text || ''}
                                onChange={(e) =>
                                    setPageForm({
                                        ...pageForm,
                                        empty_text: e.target.value,
                                    })
                                }
                            />
                        </CmsField>

                        <CmsField label="SEO Title">
                            <input
                                type="text"
                                className={cmsInputClass}
                                value={pageForm.seo_title || ''}
                                onChange={(e) =>
                                    setPageForm({
                                        ...pageForm,
                                        seo_title: e.target.value,
                                    })
                                }
                            />
                        </CmsField>
                        <CmsField label="SEO Description">
                            <textarea
                                rows={3}
                                className={cmsInputClass}
                                value={pageForm.seo_description || ''}
                                onChange={(e) =>
                                    setPageForm({
                                        ...pageForm,
                                        seo_description: e.target.value,
                                    })
                                }
                            />
                        </CmsField>
                    </CmsCard>
                )}
            </div>
        </>
    );
}
