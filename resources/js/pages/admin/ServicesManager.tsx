import { Head, router, useForm } from '@inertiajs/react';
import { Edit3, ImagePlus, Plus, Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import { toast } from 'sonner';
import {
    CmsCard,
    CmsField,
    CmsIconSelect,
    cmsInputClass,
    CmsPageHeader,
    CmsTabs,
    saveCmsPageContent,
} from '@/components/cms/cms-fields';
import { DynamicCmsIcon } from '@/lib/cms-icons';
import { resolveImageUrl } from '@/lib/image-url';

interface ServiceItemRecord {
    id: number;
    title: string;
    description: string;
    icon: string;
    image: string | null;
    tag: string | null;
    is_featured: boolean;
    is_active: boolean;
    link_text: string;
    link_url: string;
    sort_order: number;
}

export default function ServicesManager({
    content,
    services,
}: {
    content: any;
    services: ServiceItemRecord[];
}) {
    const [tab, setTab] = useState('services');
    const [pageForm, setPageForm] = useState<any>(content ?? {});
    const [savingPage, setSavingPage] = useState(false);

    const [editId, setEditId] = useState<number | null>(null);
    const [existingImage, setExistingImage] = useState<string | null>(null);
    const [preview, setPreview] = useState<string | null>(null);

    const { data, setData, post, processing, errors, reset, transform } =
        useForm<{
            title: string;
            description: string;
            icon: string;
            tag: string;
            link_text: string;
            link_url: string;
            sort_order: number;
            is_featured: boolean;
            is_active: boolean;
            image: File | null;
            image_url: string;
            remove_image: boolean;
        }>({
            title: '',
            description: '',
            icon: 'Code',
            tag: '',
            link_text: 'Learn more',
            link_url: '/contact-us',
            sort_order: services.length + 1,
            is_featured: false,
            is_active: true,
            image: null,
            image_url: '',
            remove_image: false,
        });

    const clearForm = () => {
        reset();
        setEditId(null);
        setExistingImage(null);
        setPreview(null);
    };

    const startEdit = (s: ServiceItemRecord) => {
        setEditId(s.id);
        setExistingImage(s.image);
        setPreview(null);
        setData({
            title: s.title,
            description: s.description,
            icon: s.icon || 'Code',
            tag: s.tag || '',
            link_text: s.link_text || 'Learn more',
            link_url: s.link_url || '/contact-us',
            sort_order: s.sort_order ?? 0,
            is_featured: !!s.is_featured,
            is_active: s.is_active !== false,
            image: null,
            image_url: '',
            remove_image: false,
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const submitService = (e: React.FormEvent) => {
        e.preventDefault();
        const url = editId
            ? `/dashboard/services/${editId}`
            : '/dashboard/services';
        transform((fd) => ({
            ...fd,
            ...(editId ? { _method: 'put' } : {}),
        }));
        post(url, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                toast.success(
                    editId ? 'Service updated!' : 'New service added!',
                );
                clearForm();
            },
        });
    };

    const activePreviewSrc =
        preview ||
        (data.image_url ? resolveImageUrl(data.image_url) : '') ||
        (!data.remove_image && existingImage
            ? resolveImageUrl(existingImage)
            : '');

    return (
        <>
            <Head title="Services CMS" />

            <div className="p-6 max-w-6xl">
                <CmsPageHeader
                    title="Services Manager"
                    subtitle="Manage your service offerings, icons, cover images, bottom CTA banner, and SEO."
                    liveHref="/services"
                    targets={[
                        {
                            label: 'Services Index',
                            url: '/services',
                            note: 'All service cards, header & CTA',
                        },
                        {
                            label: 'Service Detail Pages',
                            url: '/services/custom-software-development',
                            note: 'Individual /services/{slug} pages',
                        },
                        {
                            label: 'Home Page',
                            url: '/',
                            note: 'Featured Services overview',
                        },
                    ]}
                    saving={tab === 'settings' ? savingPage : undefined}
                    onSave={
                        tab === 'settings'
                            ? () =>
                                  saveCmsPageContent(
                                      'services',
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
                            id: 'services',
                            label: 'Service Cards',
                            badge: services.length,
                        },
                        { id: 'settings', label: 'Page Header, CTA & SEO' },
                    ]}
                />

                {tab === 'services' && (
                    <>
                        <CmsCard
                            title={
                                editId
                                    ? `Editing Service #${editId}`
                                    : 'Add New Service'
                            }
                        >
                            <form
                                onSubmit={submitService}
                                className="space-y-4"
                            >
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <CmsField label="Service Title *">
                                        <input
                                            type="text"
                                            required
                                            placeholder="e.g. Custom Software Development"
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

                                    <CmsIconSelect
                                        value={data.icon}
                                        onChange={(icon) =>
                                            setData('icon', icon)
                                        }
                                    />
                                </div>

                                <CmsField label="Description *">
                                    <textarea
                                        rows={3}
                                        required
                                        className={cmsInputClass}
                                        value={data.description}
                                        onChange={(e) =>
                                            setData(
                                                'description',
                                                e.target.value,
                                            )
                                        }
                                    />
                                </CmsField>

                                <div className="grid gap-4 sm:grid-cols-4">
                                    <CmsField label="Badge Tag (Optional)">
                                        <input
                                            type="text"
                                            placeholder="e.g. Popular, Enterprise"
                                            className={cmsInputClass}
                                            value={data.tag}
                                            onChange={(e) =>
                                                setData('tag', e.target.value)
                                            }
                                        />
                                    </CmsField>
                                    <CmsField label="Link Label">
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
                                    <CmsField label="Link URL">
                                        <input
                                            type="text"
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

                                {/* Optional Service Image */}
                                <div className="rounded-xl border border-[#DCE4F0] bg-[#F8FAFC] p-4 space-y-2">
                                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                                        Optional Service Cover Image
                                    </label>
                                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                                        {activePreviewSrc && (
                                            <img
                                                src={activePreviewSrc}
                                                alt=""
                                                referrerPolicy="no-referrer"
                                                className="h-20 w-32 rounded-xl object-cover border border-[#DCE4F0]"
                                            />
                                        )}
                                        <div className="flex-1 space-y-2">
                                            <div className="flex flex-wrap gap-2">
                                                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#EAF2FF] px-3.5 py-2 text-xs font-bold text-[#004DEB] hover:bg-[#004DEB] hover:text-white">
                                                    <ImagePlus className="h-3.5 w-3.5" />
                                                    <span>Upload Image</span>
                                                    <input
                                                        type="file"
                                                        accept="image/*"
                                                        onChange={(e) => {
                                                            const file =
                                                                e.target
                                                                    .files?.[0] ??
                                                                null;
                                                            setData((prev) => ({
                                                                ...prev,
                                                                image: file,
                                                                remove_image: false,
                                                            }));
                                                            setPreview(
                                                                file
                                                                    ? URL.createObjectURL(
                                                                          file,
                                                                      )
                                                                    : null,
                                                            );
                                                        }}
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
                                                placeholder="Or paste image URL"
                                                className={cmsInputClass}
                                                value={data.image_url}
                                                onChange={(e) =>
                                                    setData(
                                                        'image_url',
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-6">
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
                                        Highlight Card Border (Featured)
                                    </label>
                                </div>

                                <div className="flex items-center gap-3 pt-2">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="inline-flex items-center gap-2 rounded-xl bg-[#004DEB] px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#0038B8] disabled:opacity-60"
                                    >
                                        <Plus className="h-4 w-4" />
                                        {processing
                                            ? 'Saving...'
                                            : editId
                                              ? 'Update Service'
                                              : 'Add Service'}
                                    </button>
                                    {editId && (
                                        <button
                                            type="button"
                                            onClick={clearForm}
                                            className="rounded-xl border border-[#DCE4F0] bg-white px-5 py-2.5 text-sm font-semibold text-[#64748B]"
                                        >
                                            Cancel
                                        </button>
                                    )}
                                </div>
                            </form>
                        </CmsCard>

                        <CmsCard title={`All Services (${services.length})`}>
                            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                {services.map((s) => (
                                    <div
                                        key={s.id}
                                        className="flex flex-col justify-between rounded-2xl border border-[#DCE4F0] bg-[#F8FAFC] p-5"
                                    >
                                        <div>
                                            {s.image && (
                                                <img
                                                    src={resolveImageUrl(
                                                        s.image,
                                                    )}
                                                    alt={s.title}
                                                    referrerPolicy="no-referrer"
                                                    className="mb-3 h-28 w-full rounded-xl object-cover border border-[#DCE4F0]"
                                                />
                                            )}
                                            <div className="flex items-center justify-between">
                                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#004DEB]">
                                                    <DynamicCmsIcon
                                                        name={s.icon}
                                                        className="h-5 w-5"
                                                    />
                                                </div>
                                                <div className="flex items-center gap-1.5">
                                                    {s.tag && (
                                                        <span className="rounded-full bg-[#EAB308] px-2.5 py-0.5 text-[10px] font-bold text-[#0F172A]">
                                                            {s.tag}
                                                        </span>
                                                    )}
                                                    <span
                                                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                                            s.is_active
                                                                ? 'bg-emerald-100 text-emerald-700'
                                                                : 'bg-slate-200 text-slate-600'
                                                        }`}
                                                    >
                                                        {s.is_active
                                                            ? 'Active'
                                                            : 'Hidden'}
                                                    </span>
                                                </div>
                                            </div>

                                            <h3 className="mt-3 text-base font-bold text-[#0F172A]">
                                                {s.title}
                                            </h3>
                                            <p className="mt-1 line-clamp-3 text-xs text-[#64748B]">
                                                {s.description}
                                            </p>
                                        </div>

                                        <div className="mt-4 flex items-center justify-between border-t border-[#DCE4F0] pt-3">
                                            <span className="text-xs text-[#94A3B8]">
                                                Order: {s.sort_order}
                                            </span>
                                            <div className="flex gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => startEdit(s)}
                                                    className="inline-flex items-center gap-1 rounded-lg bg-[#EAF2FF] px-3 py-1.5 text-xs font-bold text-[#004DEB]"
                                                >
                                                    <Edit3 className="h-3.5 w-3.5" />{' '}
                                                    Edit
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        confirm(
                                                            `Delete "${s.title}"?`,
                                                        ) &&
                                                        router.delete(
                                                            `/dashboard/services/${s.id}`,
                                                            {
                                                                preserveScroll: true,
                                                                onSuccess: () =>
                                                                    toast.success(
                                                                        'Service deleted',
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
                                    </div>
                                ))}
                            </div>
                        </CmsCard>
                    </>
                )}

                {tab === 'settings' && (
                    <CmsCard title="Services Page Header, Bottom CTA & SEO">
                        <CmsField label="Main Heading">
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

                        <div className="grid gap-4 pt-2 border-t border-[#DCE4F0] sm:grid-cols-2">
                            <CmsField label="Bottom CTA Heading">
                                <input
                                    type="text"
                                    className={cmsInputClass}
                                    value={pageForm.cta_heading || ''}
                                    onChange={(e) =>
                                        setPageForm({
                                            ...pageForm,
                                            cta_heading: e.target.value,
                                        })
                                    }
                                />
                            </CmsField>
                            <CmsField label="Bottom CTA Button Text">
                                <input
                                    type="text"
                                    className={cmsInputClass}
                                    value={pageForm.cta_button_text || ''}
                                    onChange={(e) =>
                                        setPageForm({
                                            ...pageForm,
                                            cta_button_text: e.target.value,
                                        })
                                    }
                                />
                            </CmsField>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <CmsField label="Bottom CTA Description">
                                <textarea
                                    rows={2}
                                    className={cmsInputClass}
                                    value={pageForm.cta_description || ''}
                                    onChange={(e) =>
                                        setPageForm({
                                            ...pageForm,
                                            cta_description: e.target.value,
                                        })
                                    }
                                />
                            </CmsField>
                            <CmsField label="Bottom CTA Button URL">
                                <input
                                    type="text"
                                    className={cmsInputClass}
                                    value={pageForm.cta_button_href || ''}
                                    onChange={(e) =>
                                        setPageForm({
                                            ...pageForm,
                                            cta_button_href: e.target.value,
                                        })
                                    }
                                />
                            </CmsField>
                        </div>

                        <div className="space-y-4 pt-2 border-t border-[#DCE4F0]">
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
                        </div>
                    </CmsCard>
                )}
            </div>
        </>
    );
}
