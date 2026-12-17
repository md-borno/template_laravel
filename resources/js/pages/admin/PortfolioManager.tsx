import { Head, router, useForm } from '@inertiajs/react';
import {
    CheckCircle2,
    Edit3,
    FolderKanban,
    ImagePlus,
    Plus,
    Trash2,
} from 'lucide-react';
import React, { useState } from 'react';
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

interface ProjectRecord {
    id: number;
    title: string;
    category: string | null;
    tag: string | null;
    description: string;
    image: string | null;
    video_url: string | null;
    accent: string;
    link_text: string;
    link_url: string;
    client_name: string | null;
    tech_stack: string[] | null;
    is_featured: boolean;
    is_active: boolean;
    sort_order: number;
}

const ACCENT_PRESETS = [
    { label: 'Electric Blue → Sky', value: 'from-[#004DEB] to-[#007FF5]' },
    { label: 'Sky → Cyan', value: 'from-[#007FF5] to-[#00D0F4]' },
    { label: 'Cyan → Electric Blue', value: 'from-[#00D0F4] to-[#004DEB]' },
    { label: 'Electric Blue → Cyan', value: 'from-[#004DEB] to-[#00D0F4]' },
    { label: 'Dark Slate → Blue', value: 'from-[#0F172A] to-[#004DEB]' },
];

export default function PortfolioManager({
    content,
    projects,
}: {
    content: any;
    projects: ProjectRecord[];
}) {
    const [tab, setTab] = useState('projects');
    const [pageForm, setPageForm] = useState<any>(content ?? {});
    const [savingPage, setSavingPage] = useState(false);

    const [editId, setEditId] = useState<number | null>(null);
    const [existingImage, setExistingImage] = useState<string | null>(null);
    const [preview, setPreview] = useState<string | null>(null);

    const { data, setData, post, processing, errors, reset, transform } =
        useForm<{
            title: string;
            category: string;
            tag: string;
            client_name: string;
            description: string;
            tech_stack: string;
            accent: string;
            link_text: string;
            link_url: string;
            sort_order: number;
            is_featured: boolean;
            is_active: boolean;
            image: File | null;
            image_url: string;
            video_url: string;
            remove_image: boolean;
        }>({
            title: '',
            category: '',
            tag: 'Featured',
            client_name: '',
            description: '',
            tech_stack: '',
            accent: 'from-[#004DEB] to-[#007FF5]',
            link_text: 'Explore project details',
            link_url: '/contact-us',
            sort_order: projects.length + 1,
            is_featured: false,
            is_active: true,
            image: null,
            image_url: '',
            video_url: '',
            remove_image: false,
        });

    const clearForm = () => {
        reset();
        setEditId(null);
        setExistingImage(null);
        setPreview(null);
    };

    const startEdit = (p: ProjectRecord) => {
        setEditId(p.id);
        setExistingImage(p.image);
        setPreview(null);
        setData({
            title: p.title,
            category: p.category || '',
            tag: p.tag || '',
            client_name: p.client_name || '',
            description: p.description,
            tech_stack: Array.isArray(p.tech_stack)
                ? p.tech_stack.join(', ')
                : '',
            accent: p.accent || 'from-[#004DEB] to-[#007FF5]',
            link_text: p.link_text || 'Explore project details',
            link_url: p.link_url || '/contact-us',
            sort_order: p.sort_order ?? 0,
            is_featured: !!p.is_featured,
            is_active: p.is_active !== false,
            image: null,
            image_url: '',
            video_url: p.video_url || '',
            remove_image: false,
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const submitProject = (e: React.FormEvent) => {
        e.preventDefault();
        const url = editId
            ? `/dashboard/portfolio/${editId}`
            : '/dashboard/portfolio';
        transform((fd) => ({
            ...fd,
            ...(editId ? { _method: 'put' } : {}),
        }));
        post(url, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                toast.success(
                    editId ? 'Project updated!' : 'New project published!',
                );
                clearForm();
            },
        });
    };

    const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
            <Head title="Portfolio & Projects CMS" />

            <div className="p-6 max-w-6xl">
                <CmsPageHeader
                    title="Portfolio & Projects Manager"
                    subtitle="Add, edit, reorder, and upload project screenshots/images for your portfolio showcase."
                    liveHref="/portfolio"
                    targets={[
                        {
                            label: 'Portfolio Page',
                            url: '/portfolio',
                            note: 'All projects, case studies & SEO',
                        },
                        {
                            label: 'Home Page',
                            url: '/',
                            note: 'Featured portfolio showcase',
                        },
                    ]}
                    saving={tab === 'settings' ? savingPage : undefined}
                    onSave={
                        tab === 'settings'
                            ? () =>
                                  saveCmsPageContent(
                                      'portfolio',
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
                            id: 'projects',
                            label: 'Projects & Case Studies',
                            badge: projects.length,
                        },
                        { id: 'settings', label: 'Page Headings & SEO' },
                    ]}
                />

                {tab === 'projects' && (
                    <>
                        <CmsCard
                            title={
                                editId
                                    ? `Editing Project #${editId}`
                                    : 'Add New Project'
                            }
                            description="Upload a project screenshot/cover image (or leave blank to display a sleek gradient card)."
                        >
                            <form
                                onSubmit={submitProject}
                                className="space-y-4"
                            >
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <CmsField label="Project Title *">
                                        <input
                                            type="text"
                                            required
                                            placeholder="e.g. Nexus Cloud Enterprise Portal"
                                            className={cmsInputClass}
                                            value={data.title}
                                            onChange={(e) =>
                                                setData('title', e.target.value)
                                            }
                                        />
                                        {errors.title && (
                                            <p className="mt-1 text-xs font-bold text-red-600">
                                                {errors.title}
                                            </p>
                                        )}
                                    </CmsField>

                                    <CmsField label="Category Pill">
                                        <input
                                            type="text"
                                            placeholder="e.g. Web Architecture, Fintech, SaaS"
                                            className={cmsInputClass}
                                            value={data.category}
                                            onChange={(e) =>
                                                setData(
                                                    'category',
                                                    e.target.value,
                                                )
                                            }
                                        />
                                    </CmsField>
                                </div>

                                <div className="grid gap-4 sm:grid-cols-3">
                                    <CmsField label="Highlight Badge Tag">
                                        <input
                                            type="text"
                                            placeholder="e.g. Featured, High Impact"
                                            className={cmsInputClass}
                                            value={data.tag}
                                            onChange={(e) =>
                                                setData('tag', e.target.value)
                                            }
                                        />
                                    </CmsField>

                                    <CmsField label="Client / Subtitle (Optional)">
                                        <input
                                            type="text"
                                            placeholder="e.g. Global Retail Corp"
                                            className={cmsInputClass}
                                            value={data.client_name}
                                            onChange={(e) =>
                                                setData(
                                                    'client_name',
                                                    e.target.value,
                                                )
                                            }
                                        />
                                    </CmsField>

                                    <CmsField label="Display Order">
                                        <input
                                            type="number"
                                            className={cmsInputClass}
                                            value={data.sort_order}
                                            onChange={(e) =>
                                                setData(
                                                    'sort_order',
                                                    Number(e.target.value),
                                                )
                                            }
                                        />
                                    </CmsField>
                                </div>

                                <CmsField label="Project Description *">
                                    <textarea
                                        rows={3}
                                        required
                                        placeholder="Describe the project architecture, features, and business impact..."
                                        className={cmsInputClass}
                                        value={data.description}
                                        onChange={(e) =>
                                            setData(
                                                'description',
                                                e.target.value,
                                            )
                                        }
                                    />
                                    {errors.description && (
                                        <p className="mt-1 text-xs font-bold text-red-600">
                                            {errors.description}
                                        </p>
                                    )}
                                </CmsField>

                                <CmsField
                                    label="Tech Stack Tags (comma-separated)"
                                    hint="Example: Laravel, React, TypeScript, AWS, PostgreSQL"
                                >
                                    <input
                                        type="text"
                                        placeholder="Laravel, React, Docker, AWS"
                                        className={cmsInputClass}
                                        value={data.tech_stack}
                                        onChange={(e) =>
                                            setData(
                                                'tech_stack',
                                                e.target.value,
                                            )
                                        }
                                    />
                                </CmsField>

                                {/* Project Image Upload + URL */}
                                <div className="rounded-2xl border border-[#DCE4F0] bg-[#F8FAFC] p-4 space-y-3">
                                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                                        Project Image / Screenshot
                                    </label>
                                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                                        {activePreviewSrc ? (
                                            <div className="h-28 w-44 shrink-0 overflow-hidden rounded-xl border border-[#DCE4F0] bg-white">
                                                <img
                                                    src={activePreviewSrc}
                                                    alt="Project preview"
                                                    referrerPolicy="no-referrer"
                                                    className="h-full w-full object-cover"
                                                />
                                            </div>
                                        ) : (
                                            <div
                                                className={`flex h-28 w-44 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${data.accent} p-3 text-center text-xs font-bold text-white`}
                                            >
                                                {data.title || 'Gradient Fallback'}
                                            </div>
                                        )}

                                        <div className="flex-1 space-y-2">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#004DEB] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#0038B8]">
                                                    <ImagePlus className="h-4 w-4" />
                                                    <span>
                                                        Choose Project Image File
                                                    </span>
                                                    <input
                                                        type="file"
                                                        accept="image/*"
                                                        onChange={onFileChange}
                                                        className="hidden"
                                                    />
                                                </label>

                                                {(activePreviewSrc ||
                                                    existingImage) && (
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
                                                placeholder="Or paste external image URL (https://...)"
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

                                <CmsField
                                    label="Project Demo Video Link (YouTube, Vimeo, Google Drive, or MP4)"
                                    hint="Optional: paste a YouTube (youtube.com/watch?v=... or youtu.be/...), Vimeo, Google Drive share link, or direct .mp4 URL to embed a playable video on the Portfolio page."
                                >
                                    <input
                                        type="url"
                                        placeholder="https://www.youtube.com/watch?v=..."
                                        className={cmsInputClass}
                                        value={data.video_url}
                                        onChange={(e) =>
                                            setData('video_url', e.target.value)
                                        }
                                    />
                                    {errors.video_url && (
                                        <p className="mt-1 text-xs font-bold text-red-600">
                                            {errors.video_url}
                                        </p>
                                    )}
                                </CmsField>

                                <div className="grid gap-4 sm:grid-cols-3">
                                    <CmsField label="Fallback Gradient Style">
                                        <select
                                            className={cmsInputClass}
                                            value={data.accent}
                                            onChange={(e) =>
                                                setData(
                                                    'accent',
                                                    e.target.value,
                                                )
                                            }
                                        >
                                            {ACCENT_PRESETS.map((p) => (
                                                <option
                                                    key={p.value}
                                                    value={p.value}
                                                >
                                                    {p.label}
                                                </option>
                                            ))}
                                        </select>
                                    </CmsField>

                                    <CmsField label="Button Label">
                                        <input
                                            type="text"
                                            className={cmsInputClass}
                                            value={data.link_text}
                                            onChange={(e) =>
                                                setData(
                                                    'link_text',
                                                    e.target.value,
                                                )
                                            }
                                        />
                                    </CmsField>

                                    <CmsField label="Project / Demo URL">
                                        <input
                                            type="text"
                                            placeholder="/contact-us or https://live-demo.com"
                                            className={cmsInputClass}
                                            value={data.link_url}
                                            onChange={(e) =>
                                                setData(
                                                    'link_url',
                                                    e.target.value,
                                                )
                                            }
                                        />
                                    </CmsField>
                                </div>

                                <div className="flex flex-wrap items-center gap-6 pt-1">
                                    <label className="flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
                                        <input
                                            type="checkbox"
                                            checked={data.is_active}
                                            onChange={(e) =>
                                                setData(
                                                    'is_active',
                                                    e.target.checked,
                                                )
                                            }
                                        />
                                        Visible on Website
                                    </label>
                                    <label className="flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
                                        <input
                                            type="checkbox"
                                            checked={data.is_featured}
                                            onChange={(e) =>
                                                setData(
                                                    'is_featured',
                                                    e.target.checked,
                                                )
                                            }
                                        />
                                        Featured Project
                                    </label>
                                </div>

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
                                              ? 'Update Project'
                                              : 'Publish Project'}
                                    </button>
                                    {editId && (
                                        <button
                                            type="button"
                                            onClick={clearForm}
                                            className="rounded-xl border border-[#DCE4F0] bg-white px-5 py-2.5 text-sm font-semibold text-[#64748B] hover:bg-[#F8FAFC]"
                                        >
                                            Cancel Edit
                                        </button>
                                    )}
                                </div>
                            </form>
                        </CmsCard>

                        <CmsCard
                            title={`Existing Projects (${projects.length})`}
                            description="Click Edit to modify any project or replace its image."
                        >
                            {projects.length === 0 ? (
                                <p className="py-6 text-center text-sm text-[#64748B]">
                                    No projects added yet.
                                </p>
                            ) : (
                                <div className="grid gap-4 md:grid-cols-2">
                                    {projects.map((p) => (
                                        <div
                                            key={p.id}
                                            className="flex flex-col justify-between rounded-2xl border border-[#DCE4F0] bg-[#F8FAFC] p-4"
                                        >
                                            <div>
                                                <div className="mb-3 h-36 w-full overflow-hidden rounded-xl border border-[#DCE4F0] bg-white">
                                                    {p.image ? (
                                                        <img
                                                            src={resolveImageUrl(
                                                                p.image,
                                                            )}
                                                            alt={p.title}
                                                            referrerPolicy="no-referrer"
                                                            className="h-full w-full object-cover"
                                                        />
                                                    ) : (
                                                        <div
                                                            className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${p.accent || 'from-[#004DEB] to-[#007FF5]'} p-4 text-center font-bold text-white`}
                                                        >
                                                            {p.title}
                                                        </div>
                                                    )}
                                                </div>

                                                <div className="flex items-center justify-between gap-2">
                                                    <span className="text-xs font-bold text-[#004DEB]">
                                                        {p.category ||
                                                            'Uncategorized'}
                                                    </span>
                                                    <span
                                                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                                                            p.is_active
                                                                ? 'bg-emerald-100 text-emerald-700'
                                                                : 'bg-slate-200 text-slate-600'
                                                        }`}
                                                    >
                                                        {p.is_active
                                                            ? 'Published'
                                                            : 'Hidden'}
                                                    </span>
                                                </div>

                                                <h3 className="mt-1 text-base font-bold text-[#0F172A]">
                                                    {p.title}
                                                </h3>
                                                <p className="mt-1 line-clamp-2 text-xs text-[#64748B]">
                                                    {p.description}
                                                </p>
                                            </div>

                                            <div className="mt-4 flex items-center justify-between border-t border-[#DCE4F0] pt-3">
                                                <span className="text-xs text-[#94A3B8]">
                                                    Order: {p.sort_order}
                                                </span>
                                                <div className="flex items-center gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            startEdit(p)
                                                        }
                                                        className="inline-flex items-center gap-1 rounded-lg bg-[#EAF2FF] px-3 py-1.5 text-xs font-bold text-[#004DEB] hover:bg-[#004DEB] hover:text-white"
                                                    >
                                                        <Edit3 className="h-3.5 w-3.5" />{' '}
                                                        Edit
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            confirm(
                                                                `Delete "${p.title}"?`,
                                                            ) &&
                                                            router.delete(
                                                                `/dashboard/portfolio/${p.id}`,
                                                                {
                                                                    preserveScroll: true,
                                                                    onSuccess:
                                                                        () =>
                                                                            toast.success(
                                                                                'Project deleted',
                                                                            ),
                                                                },
                                                            )
                                                        }
                                                        className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-100"
                                                    >
                                                        <Trash2 className="h-3.5 w-3.5" />{' '}
                                                        Delete
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CmsCard>
                    </>
                )}

                {tab === 'settings' && (
                    <CmsCard title="Portfolio Page Headings & SEO">
                        <CmsField label="Top Pill Badge">
                            <input
                                type="text"
                                className={cmsInputClass}
                                value={pageForm.badge || ''}
                                onChange={(e) =>
                                    setPageForm({
                                        ...pageForm,
                                        badge: e.target.value,
                                    })
                                }
                            />
                        </CmsField>
                        <CmsField label="Main Page Heading">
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
                        <CmsField label="Page Subtitle">
                            <textarea
                                rows={2}
                                className={cmsInputClass}
                                value={pageForm.subtitle || ''}
                                onChange={(e) =>
                                    setPageForm({
                                        ...pageForm,
                                        subtitle: e.target.value,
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
