import { Head } from '@inertiajs/react';
import { Plus, Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import {
    CmsCard,
    CmsField,
    CmsImageInput,
    cmsInputClass,
    CmsPageHeader,
    CmsTabs,
    saveCmsPageContent,
} from '@/components/cms/cms-fields';

export default function SiteSettings({ content }: { content: any }) {
    const [form, setForm] = useState<any>(() => ({
        ...content,
        navbar: {
            ...(content?.navbar ?? {}),
            col1_links: content?.navbar?.col1_links ?? [],
            col1_bottom_links: content?.navbar?.col1_bottom_links ?? [],
            col2_links: content?.navbar?.col2_links ?? [],
            socials: content?.navbar?.socials ?? {},
            promo: content?.navbar?.promo ?? {},
        },
        footer: {
            ...(content?.footer ?? {}),
            columns: content?.footer?.columns ?? [],
            bottom_links: content?.footer?.bottom_links ?? [],
        },
    }));

    const [tab, setTab] = useState('branding');
    const [saving, setSaving] = useState(false);

    const save = () => saveCmsPageContent('global', form, setSaving);

    const updateNav = (patch: any) =>
        setForm((prev: any) => ({
            ...prev,
            navbar: { ...prev.navbar, ...patch },
        }));

    const updateFooter = (patch: any) =>
        setForm((prev: any) => ({
            ...prev,
            footer: { ...prev.footer, ...patch },
        }));

    return (
        <>
            <Head title="Site Branding, Navbar & Footer" />

            <div className="p-6 max-w-6xl">
                <CmsPageHeader
                    title="Branding, Navbar & Footer Settings"
                    subtitle="Control your global website logo, brand name, navigation menu links, mega-menu promo card, footer columns, and default SEO."
                    liveHref="/"
                    targets={[
                        {
                            label: 'All Public Pages (Global Header, Footer & Meta)',
                            url: '/',
                            note: 'Logo, Navbar, Footer & Default SEO',
                        },
                    ]}
                    saving={saving}
                    onSave={save}
                />

                <CmsTabs
                    active={tab}
                    onChange={setTab}
                    tabs={[
                        { id: 'branding', label: 'Branding & Global SEO' },
                        { id: 'navbar', label: 'Navbar & Mega Menu' },
                        { id: 'footer', label: 'Footer & Links' },
                    ]}
                />

                {tab === 'branding' && (
                    <CmsCard
                        title="Brand Identity & Default SEO"
                        description="Logo image, site name, and fallback meta tags used across the website."
                    >
                        <div className="grid gap-4 sm:grid-cols-2">
                            <CmsField label="Site / Brand Name">
                                <input
                                    type="text"
                                    className={cmsInputClass}
                                    value={form.site_name || ''}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            site_name: e.target.value,
                                        })
                                    }
                                />
                            </CmsField>
                            <CmsField label="Logo Alt Text">
                                <input
                                    type="text"
                                    className={cmsInputClass}
                                    value={form.logo_alt || ''}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            logo_alt: e.target.value,
                                        })
                                    }
                                />
                            </CmsField>
                        </div>

                        <CmsImageInput
                            label="Navbar Brand Logo"
                            value={form.logo_url || ''}
                            onChange={(url) =>
                                setForm({ ...form, logo_url: url })
                            }
                            folder="branding"
                            hint="Recommended: transparent PNG or SVG (e.g. 340×64 px)."
                        />

                        <CmsImageInput
                            label="Default Social Share (OpenGraph) Image"
                            value={form.og_image || ''}
                            onChange={(url) =>
                                setForm({ ...form, og_image: url })
                            }
                            folder="branding"
                        />

                        <CmsField label="Default SEO Title">
                            <input
                                type="text"
                                className={cmsInputClass}
                                value={form.default_seo_title || ''}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        default_seo_title: e.target.value,
                                    })
                                }
                            />
                        </CmsField>

                        <CmsField label="Default SEO Description">
                            <textarea
                                rows={3}
                                className={cmsInputClass}
                                value={form.default_seo_description || ''}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        default_seo_description: e.target.value,
                                    })
                                }
                            />
                        </CmsField>
                    </CmsCard>
                )}

                {tab === 'navbar' && (
                    <>
                        <CmsCard
                            title="Top Bar Controls"
                            description="Menu toggle button label and primary right-side CTA button."
                        >
                            <div className="grid gap-4 sm:grid-cols-3">
                                <CmsField label="Menu Button Label">
                                    <input
                                        type="text"
                                        className={cmsInputClass}
                                        value={form.navbar.menu_label || ''}
                                        onChange={(e) =>
                                            updateNav({
                                                menu_label: e.target.value,
                                            })
                                        }
                                    />
                                </CmsField>
                                <CmsField label="CTA Button Text">
                                    <input
                                        type="text"
                                        className={cmsInputClass}
                                        value={form.navbar.cta_text || ''}
                                        onChange={(e) =>
                                            updateNav({
                                                cta_text: e.target.value,
                                            })
                                        }
                                    />
                                </CmsField>
                                <CmsField label="CTA Button Link">
                                    <input
                                        type="text"
                                        className={cmsInputClass}
                                        value={form.navbar.cta_href || ''}
                                        onChange={(e) =>
                                            updateNav({
                                                cta_href: e.target.value,
                                            })
                                        }
                                    />
                                </CmsField>
                            </div>
                        </CmsCard>

                        <CmsCard
                            title="Mega Menu — Column 1 Links"
                            action={
                                <button
                                    type="button"
                                    onClick={() =>
                                        updateNav({
                                            col1_links: [
                                                ...form.navbar.col1_links,
                                                {
                                                    label: 'New Link',
                                                    href: '/',
                                                    badge: '',
                                                },
                                            ],
                                        })
                                    }
                                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#EAF2FF] px-3 py-1.5 text-xs font-bold text-[#004DEB] hover:bg-[#004DEB] hover:text-white"
                                >
                                    <Plus className="h-3.5 w-3.5" /> Add Link
                                </button>
                            }
                        >
                            <CmsField label="Column 1 Heading">
                                <input
                                    type="text"
                                    className={cmsInputClass}
                                    value={form.navbar.col1_title || ''}
                                    onChange={(e) =>
                                        updateNav({
                                            col1_title: e.target.value,
                                        })
                                    }
                                />
                            </CmsField>

                            <div className="space-y-3">
                                {form.navbar.col1_links.map(
                                    (item: any, idx: number) => (
                                        <div
                                            key={idx}
                                            className="grid gap-2 rounded-xl border border-[#DCE4F0] bg-[#F8FAFC] p-3 sm:grid-cols-[1fr_1fr_130px_auto]"
                                        >
                                            <input
                                                type="text"
                                                placeholder="Label"
                                                className={cmsInputClass}
                                                value={item.label || ''}
                                                onChange={(e) => {
                                                    const next = [
                                                        ...form.navbar
                                                            .col1_links,
                                                    ];
                                                    next[idx] = {
                                                        ...next[idx],
                                                        label: e.target.value,
                                                    };
                                                    updateNav({
                                                        col1_links: next,
                                                    });
                                                }}
                                            />
                                            <input
                                                type="text"
                                                placeholder="URL (e.g. /services)"
                                                className={cmsInputClass}
                                                value={item.href || ''}
                                                onChange={(e) => {
                                                    const next = [
                                                        ...form.navbar
                                                            .col1_links,
                                                    ];
                                                    next[idx] = {
                                                        ...next[idx],
                                                        href: e.target.value,
                                                    };
                                                    updateNav({
                                                        col1_links: next,
                                                    });
                                                }}
                                            />
                                            <input
                                                type="text"
                                                placeholder="Badge (opt)"
                                                className={cmsInputClass}
                                                value={item.badge || ''}
                                                onChange={(e) => {
                                                    const next = [
                                                        ...form.navbar
                                                            .col1_links,
                                                    ];
                                                    next[idx] = {
                                                        ...next[idx],
                                                        badge: e.target.value,
                                                    };
                                                    updateNav({
                                                        col1_links: next,
                                                    });
                                                }}
                                            />
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    updateNav({
                                                        col1_links:
                                                            form.navbar.col1_links.filter(
                                                                (_: any, i: number) =>
                                                                    i !== idx,
                                                            ),
                                                    })
                                                }
                                                className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-red-600 hover:bg-red-100"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>
                                    ),
                                )}
                            </div>

                            <div className="pt-3 border-t border-[#DCE4F0]">
                                <div className="mb-2 flex items-center justify-between">
                                    <span className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                                        Column 1 Bottom Quick Links
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            updateNav({
                                                col1_bottom_links: [
                                                    ...form.navbar
                                                        .col1_bottom_links,
                                                    {
                                                        label: 'Link',
                                                        href: '/',
                                                    },
                                                ],
                                            })
                                        }
                                        className="text-xs font-bold text-[#004DEB] hover:underline"
                                    >
                                        + Add Quick Link
                                    </button>
                                </div>
                                <div className="space-y-2">
                                    {form.navbar.col1_bottom_links.map(
                                        (bl: any, idx: number) => (
                                            <div
                                                key={idx}
                                                className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]"
                                            >
                                                <input
                                                    type="text"
                                                    placeholder="Label"
                                                    className={cmsInputClass}
                                                    value={bl.label || ''}
                                                    onChange={(e) => {
                                                        const next = [
                                                            ...form.navbar
                                                                .col1_bottom_links,
                                                        ];
                                                        next[idx] = {
                                                            ...next[idx],
                                                            label: e.target
                                                                .value,
                                                        };
                                                        updateNav({
                                                            col1_bottom_links:
                                                                next,
                                                        });
                                                    }}
                                                />
                                                <input
                                                    type="text"
                                                    placeholder="URL"
                                                    className={cmsInputClass}
                                                    value={bl.href || ''}
                                                    onChange={(e) => {
                                                        const next = [
                                                            ...form.navbar
                                                                .col1_bottom_links,
                                                        ];
                                                        next[idx] = {
                                                            ...next[idx],
                                                            href: e.target
                                                                .value,
                                                        };
                                                        updateNav({
                                                            col1_bottom_links:
                                                                next,
                                                        });
                                                    }}
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        updateNav({
                                                            col1_bottom_links:
                                                                form.navbar.col1_bottom_links.filter(
                                                                    (
                                                                        _: any,
                                                                        i: number,
                                                                    ) =>
                                                                        i !==
                                                                        idx,
                                                                ),
                                                        })
                                                    }
                                                    className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-red-600"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                        ),
                                    )}
                                </div>
                            </div>
                        </CmsCard>

                        <CmsCard
                            title="Mega Menu — Column 2 Links & Social Icons"
                            action={
                                <button
                                    type="button"
                                    onClick={() =>
                                        updateNav({
                                            col2_links: [
                                                ...form.navbar.col2_links,
                                                {
                                                    label: 'New Link',
                                                    href: '/',
                                                    badge: '',
                                                    show_count: false,
                                                },
                                            ],
                                        })
                                    }
                                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#EAF2FF] px-3 py-1.5 text-xs font-bold text-[#004DEB] hover:bg-[#004DEB] hover:text-white"
                                >
                                    <Plus className="h-3.5 w-3.5" /> Add Link
                                </button>
                            }
                        >
                            <CmsField label="Column 2 Heading">
                                <input
                                    type="text"
                                    className={cmsInputClass}
                                    value={form.navbar.col2_title || ''}
                                    onChange={(e) =>
                                        updateNav({
                                            col2_title: e.target.value,
                                        })
                                    }
                                />
                            </CmsField>

                            <div className="space-y-3">
                                {form.navbar.col2_links.map(
                                    (item: any, idx: number) => (
                                        <div
                                            key={idx}
                                            className="grid gap-2 items-center rounded-xl border border-[#DCE4F0] bg-[#F8FAFC] p-3 sm:grid-cols-[1fr_1fr_120px_auto_auto]"
                                        >
                                            <input
                                                type="text"
                                                placeholder="Label"
                                                className={cmsInputClass}
                                                value={item.label || ''}
                                                onChange={(e) => {
                                                    const next = [
                                                        ...form.navbar
                                                            .col2_links,
                                                    ];
                                                    next[idx] = {
                                                        ...next[idx],
                                                        label: e.target.value,
                                                    };
                                                    updateNav({
                                                        col2_links: next,
                                                    });
                                                }}
                                            />
                                            <input
                                                type="text"
                                                placeholder="URL"
                                                className={cmsInputClass}
                                                value={item.href || ''}
                                                onChange={(e) => {
                                                    const next = [
                                                        ...form.navbar
                                                            .col2_links,
                                                    ];
                                                    next[idx] = {
                                                        ...next[idx],
                                                        href: e.target.value,
                                                    };
                                                    updateNav({
                                                        col2_links: next,
                                                    });
                                                }}
                                            />
                                            <input
                                                type="text"
                                                placeholder="Badge"
                                                className={cmsInputClass}
                                                value={item.badge || ''}
                                                onChange={(e) => {
                                                    const next = [
                                                        ...form.navbar
                                                            .col2_links,
                                                    ];
                                                    next[idx] = {
                                                        ...next[idx],
                                                        badge: e.target.value,
                                                    };
                                                    updateNav({
                                                        col2_links: next,
                                                    });
                                                }}
                                            />
                                            <label className="flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] px-2">
                                                <input
                                                    type="checkbox"
                                                    checked={!!item.show_count}
                                                    onChange={(e) => {
                                                        const next = [
                                                            ...form.navbar
                                                                .col2_links,
                                                        ];
                                                        next[idx] = {
                                                            ...next[idx],
                                                            show_count:
                                                                e.target
                                                                    .checked,
                                                        };
                                                        updateNav({
                                                            col2_links: next,
                                                        });
                                                    }}
                                                />
                                                Project #
                                            </label>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    updateNav({
                                                        col2_links:
                                                            form.navbar.col2_links.filter(
                                                                (_: any, i: number) =>
                                                                    i !== idx,
                                                            ),
                                                    })
                                                }
                                                className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-red-600"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>
                                    ),
                                )}
                            </div>

                            <div className="grid gap-4 pt-3 border-t border-[#DCE4F0] sm:grid-cols-3">
                                <CmsField label="LinkedIn URL">
                                    <input
                                        type="text"
                                        className={cmsInputClass}
                                        value={
                                            form.navbar.socials?.linkedin || ''
                                        }
                                        onChange={(e) =>
                                            updateNav({
                                                socials: {
                                                    ...form.navbar.socials,
                                                    linkedin: e.target.value,
                                                },
                                            })
                                        }
                                    />
                                </CmsField>
                                <CmsField label="Instagram URL">
                                    <input
                                        type="text"
                                        className={cmsInputClass}
                                        value={
                                            form.navbar.socials?.instagram || ''
                                        }
                                        onChange={(e) =>
                                            updateNav({
                                                socials: {
                                                    ...form.navbar.socials,
                                                    instagram: e.target.value,
                                                },
                                            })
                                        }
                                    />
                                </CmsField>
                                <CmsField label="X / Twitter URL">
                                    <input
                                        type="text"
                                        className={cmsInputClass}
                                        value={
                                            form.navbar.socials?.twitter || ''
                                        }
                                        onChange={(e) =>
                                            updateNav({
                                                socials: {
                                                    ...form.navbar.socials,
                                                    twitter: e.target.value,
                                                },
                                            })
                                        }
                                    />
                                </CmsField>
                            </div>
                        </CmsCard>

                        <CmsCard
                            title="Mega Menu — Column 3 Featured Promo Card"
                            description="Featured card shown on the right side of the expanded menu."
                        >
                            <div className="grid gap-4 sm:grid-cols-3">
                                <CmsField label="Kicker Text">
                                    <input
                                        type="text"
                                        className={cmsInputClass}
                                        value={form.navbar.promo?.kicker || ''}
                                        onChange={(e) =>
                                            updateNav({
                                                promo: {
                                                    ...form.navbar.promo,
                                                    kicker: e.target.value,
                                                },
                                            })
                                        }
                                    />
                                </CmsField>
                                <CmsField label="Badge Text">
                                    <input
                                        type="text"
                                        className={cmsInputClass}
                                        value={form.navbar.promo?.badge || ''}
                                        onChange={(e) =>
                                            updateNav({
                                                promo: {
                                                    ...form.navbar.promo,
                                                    badge: e.target.value,
                                                },
                                            })
                                        }
                                    />
                                </CmsField>
                                <CmsField label="Card Heading">
                                    <input
                                        type="text"
                                        className={cmsInputClass}
                                        value={form.navbar.promo?.title || ''}
                                        onChange={(e) =>
                                            updateNav({
                                                promo: {
                                                    ...form.navbar.promo,
                                                    title: e.target.value,
                                                },
                                            })
                                        }
                                    />
                                </CmsField>
                            </div>

                            <CmsImageInput
                                label="Promo Preview Image (leave blank for gradient)"
                                value={form.navbar.promo?.image || ''}
                                onChange={(url) =>
                                    updateNav({
                                        promo: {
                                            ...form.navbar.promo,
                                            image: url,
                                        },
                                    })
                                }
                                folder="navbar"
                            />

                            <div className="grid gap-4 sm:grid-cols-2">
                                <CmsField label="Button Text">
                                    <input
                                        type="text"
                                        className={cmsInputClass}
                                        value={
                                            form.navbar.promo?.button_text || ''
                                        }
                                        onChange={(e) =>
                                            updateNav({
                                                promo: {
                                                    ...form.navbar.promo,
                                                    button_text: e.target.value,
                                                },
                                            })
                                        }
                                    />
                                </CmsField>
                                <CmsField label="Button Link">
                                    <input
                                        type="text"
                                        className={cmsInputClass}
                                        value={
                                            form.navbar.promo?.button_href || ''
                                        }
                                        onChange={(e) =>
                                            updateNav({
                                                promo: {
                                                    ...form.navbar.promo,
                                                    button_href: e.target.value,
                                                },
                                            })
                                        }
                                    />
                                </CmsField>
                            </div>
                        </CmsCard>
                    </>
                )}

                {tab === 'footer' && (
                    <>
                        <CmsCard title="Footer Brand, Tagline & Contact">
                            <div className="grid gap-4 sm:grid-cols-3">
                                <CmsField label="Large Curved Footer Brand Name">
                                    <input
                                        type="text"
                                        className={cmsInputClass}
                                        value={form.footer.brand_name || ''}
                                        onChange={(e) =>
                                            updateFooter({
                                                brand_name: e.target.value,
                                            })
                                        }
                                    />
                                </CmsField>
                                <CmsField label="Contact Email">
                                    <input
                                        type="text"
                                        className={cmsInputClass}
                                        value={form.footer.email || ''}
                                        onChange={(e) =>
                                            updateFooter({
                                                email: e.target.value,
                                            })
                                        }
                                    />
                                </CmsField>
                                <CmsField label="Copyright Text">
                                    <input
                                        type="text"
                                        className={cmsInputClass}
                                        value={form.footer.copyright_text || ''}
                                        onChange={(e) =>
                                            updateFooter({
                                                copyright_text: e.target.value,
                                            })
                                        }
                                    />
                                </CmsField>
                            </div>

                            <CmsField label="About Tagline Paragraph">
                                <textarea
                                    rows={2}
                                    className={cmsInputClass}
                                    value={form.footer.tagline || ''}
                                    onChange={(e) =>
                                        updateFooter({
                                            tagline: e.target.value,
                                        })
                                    }
                                />
                            </CmsField>
                        </CmsCard>

                        <CmsCard
                            title="Footer Link Columns"
                            action={
                                <button
                                    type="button"
                                    onClick={() =>
                                        updateFooter({
                                            columns: [
                                                ...form.footer.columns,
                                                {
                                                    title: 'New Column',
                                                    links: [
                                                        {
                                                            label: 'Link',
                                                            href: '/',
                                                            external: false,
                                                        },
                                                    ],
                                                },
                                            ],
                                        })
                                    }
                                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#EAF2FF] px-3 py-1.5 text-xs font-bold text-[#004DEB] hover:bg-[#004DEB] hover:text-white"
                                >
                                    <Plus className="h-3.5 w-3.5" /> Add Column
                                </button>
                            }
                        >
                            <div className="space-y-4">
                                {form.footer.columns.map(
                                    (col: any, cIdx: number) => (
                                        <div
                                            key={cIdx}
                                            className="rounded-2xl border border-[#DCE4F0] bg-[#F8FAFC] p-4 space-y-3"
                                        >
                                            <div className="flex items-center justify-between gap-3">
                                                <input
                                                    type="text"
                                                    placeholder="Column Title"
                                                    className={`${cmsInputClass} font-bold`}
                                                    value={col.title || ''}
                                                    onChange={(e) => {
                                                        const next = [
                                                            ...form.footer
                                                                .columns,
                                                        ];
                                                        next[cIdx] = {
                                                            ...next[cIdx],
                                                            title: e.target
                                                                .value,
                                                        };
                                                        updateFooter({
                                                            columns: next,
                                                        });
                                                    }}
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        updateFooter({
                                                            columns:
                                                                form.footer.columns.filter(
                                                                    (
                                                                        _: any,
                                                                        i: number,
                                                                    ) =>
                                                                        i !==
                                                                        cIdx,
                                                                ),
                                                        })
                                                    }
                                                    className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-600"
                                                >
                                                    Delete Column
                                                </button>
                                            </div>

                                            <div className="space-y-2">
                                                {(col.links || []).map(
                                                    (
                                                        lnk: any,
                                                        lIdx: number,
                                                    ) => (
                                                        <div
                                                            key={lIdx}
                                                            className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]"
                                                        >
                                                            <input
                                                                type="text"
                                                                placeholder="Label"
                                                                className={
                                                                    cmsInputClass
                                                                }
                                                                value={
                                                                    lnk.label ||
                                                                    ''
                                                                }
                                                                onChange={(
                                                                    e,
                                                                ) => {
                                                                    const cols =
                                                                        [
                                                                            ...form
                                                                                .footer
                                                                                .columns,
                                                                        ];
                                                                    const lnks =
                                                                        [
                                                                            ...(cols[
                                                                                cIdx
                                                                            ]
                                                                                .links ||
                                                                                []),
                                                                        ];
                                                                    lnks[lIdx] =
                                                                        {
                                                                            ...lnks[
                                                                                lIdx
                                                                            ],
                                                                            label: e
                                                                                .target
                                                                                .value,
                                                                        };
                                                                    cols[cIdx] =
                                                                        {
                                                                            ...cols[
                                                                                cIdx
                                                                            ],
                                                                            links: lnks,
                                                                        };
                                                                    updateFooter(
                                                                        {
                                                                            columns:
                                                                                cols,
                                                                        },
                                                                    );
                                                                }}
                                                            />
                                                            <input
                                                                type="text"
                                                                placeholder="URL (/services or https://...)"
                                                                className={
                                                                    cmsInputClass
                                                                }
                                                                value={
                                                                    lnk.href ||
                                                                    ''
                                                                }
                                                                onChange={(
                                                                    e,
                                                                ) => {
                                                                    const cols =
                                                                        [
                                                                            ...form
                                                                                .footer
                                                                                .columns,
                                                                        ];
                                                                    const lnks =
                                                                        [
                                                                            ...(cols[
                                                                                cIdx
                                                                            ]
                                                                                .links ||
                                                                                []),
                                                                        ];
                                                                    lnks[lIdx] =
                                                                        {
                                                                            ...lnks[
                                                                                lIdx
                                                                            ],
                                                                            href: e
                                                                                .target
                                                                                .value,
                                                                        };
                                                                    cols[cIdx] =
                                                                        {
                                                                            ...cols[
                                                                            cIdx
                                                                            ],
                                                                            links: lnks,
                                                                        };
                                                                    updateFooter(
                                                                        {
                                                                            columns:
                                                                                cols,
                                                                        },
                                                                    );
                                                                }}
                                                            />
                                                            <button
                                                                type="button"
                                                                onClick={() => {
                                                                    const cols =
                                                                        [
                                                                            ...form
                                                                                .footer
                                                                                .columns,
                                                                        ];
                                                                    cols[cIdx] =
                                                                        {
                                                                            ...cols[
                                                                                cIdx
                                                                            ],
                                                                            links: (
                                                                                cols[
                                                                                    cIdx
                                                                                ]
                                                                                    .links ||
                                                                                []
                                                                            ).filter(
                                                                                (
                                                                                    _: any,
                                                                                    i: number,
                                                                                ) =>
                                                                                    i !==
                                                                                    lIdx,
                                                                            ),
                                                                        };
                                                                    updateFooter(
                                                                        {
                                                                            columns:
                                                                                cols,
                                                                        },
                                                                    );
                                                                }}
                                                                className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-red-600"
                                                            >
                                                                <Trash2 className="h-4 w-4" />
                                                            </button>
                                                        </div>
                                                    ),
                                                )}
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() => {
                                                    const cols = [
                                                        ...form.footer.columns,
                                                    ];
                                                    cols[cIdx] = {
                                                        ...cols[cIdx],
                                                        links: [
                                                            ...(cols[cIdx]
                                                                .links || []),
                                                            {
                                                                label: 'New Link',
                                                                href: '/',
                                                            },
                                                        ],
                                                    };
                                                    updateFooter({
                                                        columns: cols,
                                                    });
                                                }}
                                                className="text-xs font-bold text-[#004DEB] hover:underline"
                                            >
                                                + Add Link to {col.title || 'Column'}
                                            </button>
                                        </div>
                                    ),
                                )}
                            </div>
                        </CmsCard>

                        <CmsCard
                            title="Bottom Bar Legal Links"
                            action={
                                <button
                                    type="button"
                                    onClick={() =>
                                        updateFooter({
                                            bottom_links: [
                                                ...form.footer.bottom_links,
                                                {
                                                    label: 'New Link',
                                                    href: '/',
                                                },
                                            ],
                                        })
                                    }
                                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#EAF2FF] px-3 py-1.5 text-xs font-bold text-[#004DEB]"
                                >
                                    <Plus className="h-3.5 w-3.5" /> Add Link
                                </button>
                            }
                        >
                            <div className="space-y-2">
                                {form.footer.bottom_links.map(
                                    (bl: any, idx: number) => (
                                        <div
                                            key={idx}
                                            className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]"
                                        >
                                            <input
                                                type="text"
                                                placeholder="Label (e.g. Privacy)"
                                                className={cmsInputClass}
                                                value={bl.label || ''}
                                                onChange={(e) => {
                                                    const next = [
                                                        ...form.footer
                                                            .bottom_links,
                                                    ];
                                                    next[idx] = {
                                                        ...next[idx],
                                                        label: e.target.value,
                                                    };
                                                    updateFooter({
                                                        bottom_links: next,
                                                    });
                                                }}
                                            />
                                            <input
                                                type="text"
                                                placeholder="URL"
                                                className={cmsInputClass}
                                                value={bl.href || ''}
                                                onChange={(e) => {
                                                    const next = [
                                                        ...form.footer
                                                            .bottom_links,
                                                    ];
                                                    next[idx] = {
                                                        ...next[idx],
                                                        href: e.target.value,
                                                    };
                                                    updateFooter({
                                                        bottom_links: next,
                                                    });
                                                }}
                                            />
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    updateFooter({
                                                        bottom_links:
                                                            form.footer.bottom_links.filter(
                                                                (
                                                                    _: any,
                                                                    i: number,
                                                                ) => i !== idx,
                                                            ),
                                                    })
                                                }
                                                className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-red-600"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>
                                    ),
                                )}
                            </div>
                        </CmsCard>
                    </>
                )}
            </div>
        </>
    );
}
