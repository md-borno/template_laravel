import { Head } from '@inertiajs/react';
import { Plus, Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import {
    CmsCard,
    CmsField,
    CmsIconSelect,
    CmsImageInput,
    cmsInputClass,
    CmsPageHeader,
    CmsTabs,
    saveCmsPageContent,
} from '@/components/cms/cms-fields';

export default function HomePage({ content }: { content: any }) {
    const [form, setForm] = useState<any>(() => ({
        ...content,
        banner: content?.banner ?? {},
        growth: {
            ...(content?.growth ?? {}),
            capabilities: content?.growth?.capabilities ?? [],
            images: content?.growth?.images ?? [],
        },
        industries: {
            ...(content?.industries ?? {}),
            cards: content?.industries?.cards ?? [],
        },
        tech_ecosystem: {
            ...(content?.tech_ecosystem ?? {}),
            row1_icons: content?.tech_ecosystem?.row1_icons ?? [],
            row2_icons: content?.tech_ecosystem?.row2_icons ?? [],
        },
        founded: {
            ...(content?.founded ?? {}),
            stats: content?.founded?.stats ?? [],
        },
        process: {
            ...(content?.process ?? {}),
            steps: content?.process?.steps ?? [],
        },
    }));

    const [tab, setTab] = useState('banner');
    const [saving, setSaving] = useState(false);

    const save = () => saveCmsPageContent('home', form, setSaving);

    return (
        <>
            <Head title="Home Page CMS" />

            <div className="p-6 max-w-6xl">
                <CmsPageHeader
                    title="Home Page Content Manager"
                    subtitle="Customize every section of the landing page: Hero Banner, Core Capabilities & Gallery, Industries Carousel, Tech Marquee, Founded Stats, Process Steps, and SEO."
                    liveHref="/"
                    targets={[
                        {
                            label: 'Home Page',
                            url: '/',
                            note: 'Hero, Capabilities, Industries, Tech, Stats, Process & SEO',
                        },
                        {
                            label: 'Process Page',
                            url: '/process',
                            note: 'Shares 8-Step Process items',
                        },
                    ]}
                    saving={saving}
                    onSave={save}
                />

                <CmsTabs
                    active={tab}
                    onChange={setTab}
                    tabs={[
                        { id: 'banner', label: '1. Hero Banner' },
                        { id: 'growth', label: '2. Capabilities & Images' },
                        {
                            id: 'industries',
                            label: '3. Industries Carousel',
                            badge: form.industries.cards.length,
                        },
                        { id: 'tech', label: '4. Tech Ecosystem' },
                        { id: 'founded', label: '5. Founded & Stats' },
                        {
                            id: 'process',
                            label: '6. Our Process',
                            badge: form.process.steps.length,
                        },
                        { id: 'seo', label: '7. Home SEO' },
                    ]}
                />

                {tab === 'banner' && (
                    <CmsCard
                        title="Top Hero Banner Section"
                        description="Main banner ribbon title, subtitle, description, and optional custom hero image."
                    >
                        <div className="grid gap-4 sm:grid-cols-2">
                            <CmsField label="Ribbon Main Title">
                                <input
                                    type="text"
                                    className={cmsInputClass}
                                    value={form.banner.ribbon_title || ''}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            banner: {
                                                ...form.banner,
                                                ribbon_title: e.target.value,
                                            },
                                        })
                                    }
                                />
                            </CmsField>
                            <CmsField label="Secondary Heading">
                                <input
                                    type="text"
                                    className={cmsInputClass}
                                    value={form.banner.heading || ''}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            banner: {
                                                ...form.banner,
                                                heading: e.target.value,
                                            },
                                        })
                                    }
                                />
                            </CmsField>
                        </div>

                        <CmsField label="Hero Description">
                            <textarea
                                rows={3}
                                className={cmsInputClass}
                                value={form.banner.description || ''}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        banner: {
                                            ...form.banner,
                                            description: e.target.value,
                                        },
                                    })
                                }
                            />
                        </CmsField>

                        <CmsImageInput
                            label="Custom Hero Illustration / Image (Optional)"
                            value={form.banner.hero_image || ''}
                            onChange={(url) =>
                                setForm({
                                    ...form,
                                    banner: {
                                        ...form.banner,
                                        hero_image: url,
                                    },
                                })
                            }
                            folder="home"
                            hint="Leave blank to keep the built-in animated 3D isometric workstation illustration."
                        />

                        <label className="flex items-center gap-2.5 text-sm font-semibold text-[#0F172A]">
                            <input
                                type="checkbox"
                                checked={form.banner.play_animation !== false}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        banner: {
                                            ...form.banner,
                                            play_animation: e.target.checked,
                                        },
                                    })
                                }
                            />
                            <span>
                                Enable smooth reveal animation on visitor's
                                first load
                            </span>
                        </label>
                    </CmsCard>
                )}

                {tab === 'growth' && (
                    <>
                        <CmsCard title="Section Heading">
                            <CmsField label="Capabilities Section Heading">
                                <input
                                    type="text"
                                    className={cmsInputClass}
                                    value={form.growth.heading || ''}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            growth: {
                                                ...form.growth,
                                                heading: e.target.value,
                                            },
                                        })
                                    }
                                />
                            </CmsField>
                        </CmsCard>

                        <CmsCard
                            title="Core Capability Items"
                            action={
                                <button
                                    type="button"
                                    onClick={() =>
                                        setForm({
                                            ...form,
                                            growth: {
                                                ...form.growth,
                                                capabilities: [
                                                    ...form.growth.capabilities,
                                                    {
                                                        title: 'New Capability',
                                                        description:
                                                            'Describe this capability...',
                                                        icon: 'Sparkles',
                                                    },
                                                ],
                                            },
                                        })
                                    }
                                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#EAF2FF] px-3 py-1.5 text-xs font-bold text-[#004DEB]"
                                >
                                    <Plus className="h-3.5 w-3.5" /> Add
                                    Capability
                                </button>
                            }
                        >
                            <div className="space-y-4">
                                {form.growth.capabilities.map(
                                    (cap: any, idx: number) => (
                                        <div
                                            key={idx}
                                            className="rounded-xl border border-[#DCE4F0] bg-[#F8FAFC] p-4 space-y-3"
                                        >
                                            <div className="flex items-start justify-between gap-3">
                                                <div className="grid flex-1 gap-3 sm:grid-cols-2">
                                                    <CmsField label="Title">
                                                        <input
                                                            type="text"
                                                            className={
                                                                cmsInputClass
                                                            }
                                                            value={
                                                                cap.title || ''
                                                            }
                                                            onChange={(e) => {
                                                                const next = [
                                                                    ...form
                                                                        .growth
                                                                        .capabilities,
                                                                ];
                                                                next[idx] = {
                                                                    ...next[
                                                                        idx
                                                                    ],
                                                                    title: e
                                                                        .target
                                                                        .value,
                                                                };
                                                                setForm({
                                                                    ...form,
                                                                    growth: {
                                                                        ...form.growth,
                                                                        capabilities:
                                                                            next,
                                                                    },
                                                                });
                                                            }}
                                                        />
                                                    </CmsField>
                                                    <CmsIconSelect
                                                        value={cap.icon}
                                                        onChange={(icon) => {
                                                            const next = [
                                                                ...form.growth
                                                                    .capabilities,
                                                            ];
                                                            next[idx] = {
                                                                ...next[idx],
                                                                icon,
                                                            };
                                                            setForm({
                                                                ...form,
                                                                growth: {
                                                                    ...form.growth,
                                                                    capabilities:
                                                                        next,
                                                                },
                                                            });
                                                        }}
                                                    />
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setForm({
                                                            ...form,
                                                            growth: {
                                                                ...form.growth,
                                                                capabilities:
                                                                    form.growth.capabilities.filter(
                                                                        (
                                                                            _: any,
                                                                            i: number,
                                                                        ) =>
                                                                            i !==
                                                                            idx,
                                                                    ),
                                                            },
                                                        })
                                                    }
                                                    className="mt-6 rounded-xl border border-red-200 bg-red-50 p-2.5 text-red-600"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                            <CmsField label="Description">
                                                <textarea
                                                    rows={2}
                                                    className={cmsInputClass}
                                                    value={
                                                        cap.description || ''
                                                    }
                                                    onChange={(e) => {
                                                        const next = [
                                                            ...form.growth
                                                                .capabilities,
                                                        ];
                                                        next[idx] = {
                                                            ...next[idx],
                                                            description:
                                                                e.target.value,
                                                        };
                                                        setForm({
                                                            ...form,
                                                            growth: {
                                                                ...form.growth,
                                                                capabilities:
                                                                    next,
                                                            },
                                                        });
                                                    }}
                                                />
                                            </CmsField>
                                        </div>
                                    ),
                                )}
                            </div>
                        </CmsCard>

                        <CmsCard
                            title="Interleaved Grid Photos"
                            description="Upload or replace the photos displayed between capability cards."
                            action={
                                <button
                                    type="button"
                                    onClick={() =>
                                        setForm({
                                            ...form,
                                            growth: {
                                                ...form.growth,
                                                images: [
                                                    ...form.growth.images,
                                                    {
                                                        url: '',
                                                        alt: 'Engineering photo',
                                                    },
                                                ],
                                            },
                                        })
                                    }
                                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#EAF2FF] px-3 py-1.5 text-xs font-bold text-[#004DEB]"
                                >
                                    <Plus className="h-3.5 w-3.5" /> Add Photo
                                </button>
                            }
                        >
                            <div className="space-y-4">
                                {form.growth.images.map(
                                    (img: any, idx: number) => (
                                        <div
                                            key={idx}
                                            className="rounded-xl border border-[#DCE4F0] bg-[#F8FAFC] p-4 space-y-3"
                                        >
                                            <div className="flex items-center justify-between">
                                                <span className="text-xs font-bold text-[#0F172A]">
                                                    Grid Photo #{idx + 1}
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setForm({
                                                            ...form,
                                                            growth: {
                                                                ...form.growth,
                                                                images: form.growth.images.filter(
                                                                    (
                                                                        _: any,
                                                                        i: number,
                                                                    ) =>
                                                                        i !==
                                                                        idx,
                                                                ),
                                                            },
                                                        })
                                                    }
                                                    className="text-xs font-bold text-red-600 hover:underline"
                                                >
                                                    Remove Photo
                                                </button>
                                            </div>
                                            <CmsImageInput
                                                label="Image"
                                                value={img.url || ''}
                                                onChange={(url) => {
                                                    const next = [
                                                        ...form.growth.images,
                                                    ];
                                                    next[idx] = {
                                                        ...next[idx],
                                                        url,
                                                    };
                                                    setForm({
                                                        ...form,
                                                        growth: {
                                                            ...form.growth,
                                                            images: next,
                                                        },
                                                    });
                                                }}
                                                folder="home"
                                            />
                                            <CmsField label="Alt Text">
                                                <input
                                                    type="text"
                                                    className={cmsInputClass}
                                                    value={img.alt || ''}
                                                    onChange={(e) => {
                                                        const next = [
                                                            ...form.growth
                                                                .images,
                                                        ];
                                                        next[idx] = {
                                                            ...next[idx],
                                                            alt: e.target.value,
                                                        };
                                                        setForm({
                                                            ...form,
                                                            growth: {
                                                                ...form.growth,
                                                                images: next,
                                                            },
                                                        });
                                                    }}
                                                />
                                            </CmsField>
                                        </div>
                                    ),
                                )}
                            </div>
                        </CmsCard>
                    </>
                )}

                {tab === 'industries' && (
                    <CmsCard
                        title="Industries Carousel Cards"
                        description="Manage the sliding industry cards and their cover images."
                        action={
                            <button
                                type="button"
                                onClick={() =>
                                    setForm({
                                        ...form,
                                        industries: {
                                            ...form.industries,
                                            cards: [
                                                ...form.industries.cards,
                                                {
                                                    title: 'New Industry',
                                                    description:
                                                        'Describe solutions for this industry...',
                                                    link_text: 'Learn More',
                                                    link_url: '/services',
                                                    image: '',
                                                },
                                            ],
                                        },
                                    })
                                }
                                className="inline-flex items-center gap-1.5 rounded-xl bg-[#EAF2FF] px-3 py-1.5 text-xs font-bold text-[#004DEB]"
                            >
                                <Plus className="h-3.5 w-3.5" /> Add Industry
                                Card
                            </button>
                        }
                    >
                        <div className="grid gap-4 sm:grid-cols-2">
                            <CmsField label="Heading Line 1">
                                <input
                                    type="text"
                                    className={cmsInputClass}
                                    value={form.industries.heading_line1 || ''}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            industries: {
                                                ...form.industries,
                                                heading_line1: e.target.value,
                                            },
                                        })
                                    }
                                />
                            </CmsField>
                            <CmsField label="Highlighted Line 2 (Blue)">
                                <input
                                    type="text"
                                    className={cmsInputClass}
                                    value={
                                        form.industries.heading_highlight || ''
                                    }
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            industries: {
                                                ...form.industries,
                                                heading_highlight:
                                                    e.target.value,
                                            },
                                        })
                                    }
                                />
                            </CmsField>
                        </div>

                        <div className="space-y-4 pt-3">
                            {form.industries.cards.map(
                                (card: any, idx: number) => (
                                    <div
                                        key={idx}
                                        className="rounded-xl border border-[#DCE4F0] bg-[#F8FAFC] p-4 space-y-3"
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm font-bold text-[#0F172A]">
                                                #{idx + 1} —{' '}
                                                {card.title || 'Untitled'}
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setForm({
                                                        ...form,
                                                        industries: {
                                                            ...form.industries,
                                                            cards: form.industries.cards.filter(
                                                                (
                                                                    _: any,
                                                                    i: number,
                                                                ) => i !== idx,
                                                            ),
                                                        },
                                                    })
                                                }
                                                className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-bold text-red-600"
                                            >
                                                <Trash2 className="h-3.5 w-3.5" />{' '}
                                                Remove
                                            </button>
                                        </div>

                                        <div className="grid gap-3 sm:grid-cols-3">
                                            <CmsField label="Title">
                                                <input
                                                    type="text"
                                                    className={cmsInputClass}
                                                    value={card.title || ''}
                                                    onChange={(e) => {
                                                        const next = [
                                                            ...form.industries
                                                                .cards,
                                                        ];
                                                        next[idx] = {
                                                            ...next[idx],
                                                            title: e.target
                                                                .value,
                                                        };
                                                        setForm({
                                                            ...form,
                                                            industries: {
                                                                ...form.industries,
                                                                cards: next,
                                                            },
                                                        });
                                                    }}
                                                />
                                            </CmsField>
                                            <CmsField label="Link Label">
                                                <input
                                                    type="text"
                                                    className={cmsInputClass}
                                                    value={card.link_text || ''}
                                                    onChange={(e) => {
                                                        const next = [
                                                            ...form.industries
                                                                .cards,
                                                        ];
                                                        next[idx] = {
                                                            ...next[idx],
                                                            link_text:
                                                                e.target.value,
                                                        };
                                                        setForm({
                                                            ...form,
                                                            industries: {
                                                                ...form.industries,
                                                                cards: next,
                                                            },
                                                        });
                                                    }}
                                                />
                                            </CmsField>
                                            <CmsField label="Link URL">
                                                <input
                                                    type="text"
                                                    className={cmsInputClass}
                                                    value={card.link_url || ''}
                                                    onChange={(e) => {
                                                        const next = [
                                                            ...form.industries
                                                                .cards,
                                                        ];
                                                        next[idx] = {
                                                            ...next[idx],
                                                            link_url:
                                                                e.target.value,
                                                        };
                                                        setForm({
                                                            ...form,
                                                            industries: {
                                                                ...form.industries,
                                                                cards: next,
                                                            },
                                                        });
                                                    }}
                                                />
                                            </CmsField>
                                        </div>

                                        <CmsField label="Description">
                                            <textarea
                                                rows={2}
                                                className={cmsInputClass}
                                                value={card.description || ''}
                                                onChange={(e) => {
                                                    const next = [
                                                        ...form.industries
                                                            .cards,
                                                    ];
                                                    next[idx] = {
                                                        ...next[idx],
                                                        description:
                                                            e.target.value,
                                                    };
                                                    setForm({
                                                        ...form,
                                                        industries: {
                                                            ...form.industries,
                                                            cards: next,
                                                        },
                                                    });
                                                }}
                                            />
                                        </CmsField>

                                        <CmsImageInput
                                            label="Card Cover Image"
                                            value={card.image || ''}
                                            onChange={(url) => {
                                                const next = [
                                                    ...form.industries.cards,
                                                ];
                                                next[idx] = {
                                                    ...next[idx],
                                                    image: url,
                                                };
                                                setForm({
                                                    ...form,
                                                    industries: {
                                                        ...form.industries,
                                                        cards: next,
                                                    },
                                                });
                                            }}
                                            folder="industries"
                                        />
                                    </div>
                                ),
                            )}
                        </div>
                    </CmsCard>
                )}

                {tab === 'tech' && (
                    <CmsCard
                        title="Technology Ecosystem Marquee"
                        description="Edit the section heading, subtitle, and Devicon CSS class names for the two scrolling icon rows."
                    >
                        <CmsField label="Section Heading">
                            <input
                                type="text"
                                className={cmsInputClass}
                                value={form.tech_ecosystem.heading || ''}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        tech_ecosystem: {
                                            ...form.tech_ecosystem,
                                            heading: e.target.value,
                                        },
                                    })
                                }
                            />
                        </CmsField>

                        <CmsField label="Section Description">
                            <textarea
                                rows={2}
                                className={cmsInputClass}
                                value={form.tech_ecosystem.description || ''}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        tech_ecosystem: {
                                            ...form.tech_ecosystem,
                                            description: e.target.value,
                                        },
                                    })
                                }
                            />
                        </CmsField>

                        <CmsField
                            label="Row 1 Devicon Classes (one per line)"
                            hint="Example: devicon-python-plain colored (from devicon.dev)"
                        >
                            <textarea
                                rows={6}
                                className={`${cmsInputClass} font-mono text-xs`}
                                value={(
                                    form.tech_ecosystem.row1_icons || []
                                ).join('\n')}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        tech_ecosystem: {
                                            ...form.tech_ecosystem,
                                            row1_icons: e.target.value
                                                .split('\n')
                                                .map((s) => s.trim())
                                                .filter(Boolean),
                                        },
                                    })
                                }
                            />
                        </CmsField>

                        <CmsField
                            label="Row 2 Devicon Classes (one per line)"
                            hint="Example: devicon-laravel-original colored"
                        >
                            <textarea
                                rows={6}
                                className={`${cmsInputClass} font-mono text-xs`}
                                value={(
                                    form.tech_ecosystem.row2_icons || []
                                ).join('\n')}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        tech_ecosystem: {
                                            ...form.tech_ecosystem,
                                            row2_icons: e.target.value
                                                .split('\n')
                                                .map((s) => s.trim())
                                                .filter(Boolean),
                                        },
                                    })
                                }
                            />
                        </CmsField>
                    </CmsCard>
                )}

                {tab === 'founded' && (
                    <CmsCard
                        title="Founded Story & Animated Stat Counters"
                        action={
                            <button
                                type="button"
                                onClick={() =>
                                    setForm({
                                        ...form,
                                        founded: {
                                            ...form.founded,
                                            stats: [
                                                ...form.founded.stats,
                                                {
                                                    from: 0,
                                                    to: 100,
                                                    suffix: '+',
                                                    label: 'New Metric',
                                                },
                                            ],
                                        },
                                    })
                                }
                                className="inline-flex items-center gap-1.5 rounded-xl bg-[#EAF2FF] px-3 py-1.5 text-xs font-bold text-[#004DEB]"
                            >
                                <Plus className="h-3.5 w-3.5" /> Add Counter
                            </button>
                        }
                    >
                        <div className="grid gap-4 sm:grid-cols-2">
                            <CmsField label="Heading Line 1">
                                <input
                                    type="text"
                                    className={cmsInputClass}
                                    value={form.founded.heading_line1 || ''}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            founded: {
                                                ...form.founded,
                                                heading_line1: e.target.value,
                                            },
                                        })
                                    }
                                />
                            </CmsField>
                            <CmsField label="Gradient Heading Line 2">
                                <input
                                    type="text"
                                    className={cmsInputClass}
                                    value={form.founded.heading_gradient || ''}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            founded: {
                                                ...form.founded,
                                                heading_gradient:
                                                    e.target.value,
                                            },
                                        })
                                    }
                                />
                            </CmsField>
                        </div>

                        <CmsField label="Story Paragraph">
                            <textarea
                                rows={4}
                                className={cmsInputClass}
                                value={form.founded.description || ''}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        founded: {
                                            ...form.founded,
                                            description: e.target.value,
                                        },
                                    })
                                }
                            />
                        </CmsField>

                        <div className="space-y-3 pt-2">
                            {form.founded.stats.map(
                                (stat: any, idx: number) => (
                                    <div
                                        key={idx}
                                        className="grid gap-2 items-end rounded-xl border border-[#DCE4F0] bg-[#F8FAFC] p-3 sm:grid-cols-[100px_100px_100px_1fr_auto]"
                                    >
                                        <CmsField label="Start #">
                                            <input
                                                type="number"
                                                className={cmsInputClass}
                                                value={stat.from ?? 0}
                                                onChange={(e) => {
                                                    const next = [
                                                        ...form.founded.stats,
                                                    ];
                                                    next[idx] = {
                                                        ...next[idx],
                                                        from: Number(
                                                            e.target.value,
                                                        ),
                                                    };
                                                    setForm({
                                                        ...form,
                                                        founded: {
                                                            ...form.founded,
                                                            stats: next,
                                                        },
                                                    });
                                                }}
                                            />
                                        </CmsField>
                                        <CmsField label="End #">
                                            <input
                                                type="number"
                                                className={cmsInputClass}
                                                value={stat.to ?? 0}
                                                onChange={(e) => {
                                                    const next = [
                                                        ...form.founded.stats,
                                                    ];
                                                    next[idx] = {
                                                        ...next[idx],
                                                        to: Number(
                                                            e.target.value,
                                                        ),
                                                    };
                                                    setForm({
                                                        ...form,
                                                        founded: {
                                                            ...form.founded,
                                                            stats: next,
                                                        },
                                                    });
                                                }}
                                            />
                                        </CmsField>
                                        <CmsField label="Suffix">
                                            <input
                                                type="text"
                                                placeholder="+, %, /7"
                                                className={cmsInputClass}
                                                value={stat.suffix || ''}
                                                onChange={(e) => {
                                                    const next = [
                                                        ...form.founded.stats,
                                                    ];
                                                    next[idx] = {
                                                        ...next[idx],
                                                        suffix: e.target.value,
                                                    };
                                                    setForm({
                                                        ...form,
                                                        founded: {
                                                            ...form.founded,
                                                            stats: next,
                                                        },
                                                    });
                                                }}
                                            />
                                        </CmsField>
                                        <CmsField label="Label">
                                            <input
                                                type="text"
                                                className={cmsInputClass}
                                                value={stat.label || ''}
                                                onChange={(e) => {
                                                    const next = [
                                                        ...form.founded.stats,
                                                    ];
                                                    next[idx] = {
                                                        ...next[idx],
                                                        label: e.target.value,
                                                    };
                                                    setForm({
                                                        ...form,
                                                        founded: {
                                                            ...form.founded,
                                                            stats: next,
                                                        },
                                                    });
                                                }}
                                            />
                                        </CmsField>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setForm({
                                                    ...form,
                                                    founded: {
                                                        ...form.founded,
                                                        stats: form.founded.stats.filter(
                                                            (
                                                                _: any,
                                                                i: number,
                                                            ) => i !== idx,
                                                        ),
                                                    },
                                                })
                                            }
                                            className="rounded-xl border border-red-200 bg-red-50 p-2.5 text-red-600"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                ),
                            )}
                        </div>
                    </CmsCard>
                )}

                {tab === 'process' && (
                    <CmsCard
                        title="Our Process Timeline Steps"
                        action={
                            <button
                                type="button"
                                onClick={() =>
                                    setForm({
                                        ...form,
                                        process: {
                                            ...form.process,
                                            steps: [
                                                ...form.process.steps,
                                                {
                                                    id: String(
                                                        form.process.steps
                                                            .length + 1,
                                                    ).padStart(2, '0'),
                                                    title: 'New Process Step',
                                                    subtitle: 'Key outcome',
                                                    items: ['Deliverable 1'],
                                                },
                                            ],
                                        },
                                    })
                                }
                                className="inline-flex items-center gap-1.5 rounded-xl bg-[#EAF2FF] px-3 py-1.5 text-xs font-bold text-[#004DEB]"
                            >
                                <Plus className="h-3.5 w-3.5" /> Add Step
                            </button>
                        }
                    >
                        <div className="grid gap-4 sm:grid-cols-2">
                            <CmsField label="Heading Line 1">
                                <input
                                    type="text"
                                    className={cmsInputClass}
                                    value={form.process.heading_line1 || ''}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            process: {
                                                ...form.process,
                                                heading_line1: e.target.value,
                                            },
                                        })
                                    }
                                />
                            </CmsField>
                            <CmsField label="Highlighted Heading Line 2">
                                <input
                                    type="text"
                                    className={cmsInputClass}
                                    value={form.process.heading_highlight || ''}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            process: {
                                                ...form.process,
                                                heading_highlight:
                                                    e.target.value,
                                            },
                                        })
                                    }
                                />
                            </CmsField>
                        </div>

                        <CmsField label="Subtitle Description">
                            <textarea
                                rows={2}
                                className={cmsInputClass}
                                value={form.process.description || ''}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        process: {
                                            ...form.process,
                                            description: e.target.value,
                                        },
                                    })
                                }
                            />
                        </CmsField>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <CmsField label="CTA Button Text">
                                <input
                                    type="text"
                                    className={cmsInputClass}
                                    value={form.process.cta_text || ''}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            process: {
                                                ...form.process,
                                                cta_text: e.target.value,
                                            },
                                        })
                                    }
                                />
                            </CmsField>
                            <CmsField label="CTA Button Link">
                                <input
                                    type="text"
                                    className={cmsInputClass}
                                    value={form.process.cta_href || ''}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            process: {
                                                ...form.process,
                                                cta_href: e.target.value,
                                            },
                                        })
                                    }
                                />
                            </CmsField>
                        </div>

                        <div className="space-y-4 pt-3">
                            {form.process.steps.map(
                                (step: any, idx: number) => (
                                    <div
                                        key={idx}
                                        className="rounded-xl border border-[#DCE4F0] bg-[#F8FAFC] p-4 space-y-3"
                                    >
                                        <div className="flex items-center justify-between gap-3">
                                            <div className="grid flex-1 gap-3 sm:grid-cols-[90px_1fr_1fr]">
                                                <CmsField label="Step #">
                                                    <input
                                                        type="text"
                                                        className={
                                                            cmsInputClass
                                                        }
                                                        value={step.id || ''}
                                                        onChange={(e) => {
                                                            const next = [
                                                                ...form.process
                                                                    .steps,
                                                            ];
                                                            next[idx] = {
                                                                ...next[idx],
                                                                id: e.target
                                                                    .value,
                                                            };
                                                            setForm({
                                                                ...form,
                                                                process: {
                                                                    ...form.process,
                                                                    steps: next,
                                                                },
                                                            });
                                                        }}
                                                    />
                                                </CmsField>
                                                <CmsField label="Step Title">
                                                    <input
                                                        type="text"
                                                        className={
                                                            cmsInputClass
                                                        }
                                                        value={step.title || ''}
                                                        onChange={(e) => {
                                                            const next = [
                                                                ...form.process
                                                                    .steps,
                                                            ];
                                                            next[idx] = {
                                                                ...next[idx],
                                                                title: e.target
                                                                    .value,
                                                            };
                                                            setForm({
                                                                ...form,
                                                                process: {
                                                                    ...form.process,
                                                                    steps: next,
                                                                },
                                                            });
                                                        }}
                                                    />
                                                </CmsField>
                                                <CmsField label="Pill Subtitle">
                                                    <input
                                                        type="text"
                                                        className={
                                                            cmsInputClass
                                                        }
                                                        value={
                                                            step.subtitle || ''
                                                        }
                                                        onChange={(e) => {
                                                            const next = [
                                                                ...form.process
                                                                    .steps,
                                                            ];
                                                            next[idx] = {
                                                                ...next[idx],
                                                                subtitle:
                                                                    e.target
                                                                        .value,
                                                            };
                                                            setForm({
                                                                ...form,
                                                                process: {
                                                                    ...form.process,
                                                                    steps: next,
                                                                },
                                                            });
                                                        }}
                                                    />
                                                </CmsField>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setForm({
                                                        ...form,
                                                        process: {
                                                            ...form.process,
                                                            steps: form.process.steps.filter(
                                                                (
                                                                    _: any,
                                                                    i: number,
                                                                ) => i !== idx,
                                                            ),
                                                        },
                                                    })
                                                }
                                                className="mt-5 rounded-xl border border-red-200 bg-red-50 p-2.5 text-red-600"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>

                                        <CmsField label="Checklist Bullet Points (one per line)">
                                            <textarea
                                                rows={3}
                                                className={cmsInputClass}
                                                value={(step.items || []).join(
                                                    '\n',
                                                )}
                                                onChange={(e) => {
                                                    const next = [
                                                        ...form.process.steps,
                                                    ];
                                                    next[idx] = {
                                                        ...next[idx],
                                                        items: e.target.value
                                                            .split('\n')
                                                            .filter(
                                                                (s) =>
                                                                    s.trim()
                                                                        .length >
                                                                    0,
                                                            ),
                                                    };
                                                    setForm({
                                                        ...form,
                                                        process: {
                                                            ...form.process,
                                                            steps: next,
                                                        },
                                                    });
                                                }}
                                            />
                                        </CmsField>
                                    </div>
                                ),
                            )}
                        </div>
                    </CmsCard>
                )}

                {tab === 'seo' && (
                    <CmsCard title="Home Page SEO Meta Tags">
                        <CmsField label="SEO Title">
                            <input
                                type="text"
                                className={cmsInputClass}
                                value={form.seo_title || ''}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        seo_title: e.target.value,
                                    })
                                }
                            />
                        </CmsField>
                        <CmsField label="SEO Description">
                            <textarea
                                rows={3}
                                className={cmsInputClass}
                                value={form.seo_description || ''}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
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
