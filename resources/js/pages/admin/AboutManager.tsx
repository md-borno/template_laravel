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

export default function AboutManager({ content }: { content: any }) {
    const [form, setForm] = useState<any>(() => ({
        ...content,
        metrics: content?.metrics ?? [],
        capabilities: content?.capabilities ?? [],
        technologies: content?.technologies ?? [],
    }));
    const [tab, setTab] = useState('hero');
    const [saving, setSaving] = useState(false);

    const save = () => saveCmsPageContent('about', form, setSaving);

    return (
        <>
            <Head title="About Us CMS" />

            <div className="p-6 max-w-6xl">
                <CmsPageHeader
                    title="About Us Content Manager"
                    subtitle="Customize the 3D spatial About Us page: Hero, Metrics, Architectural Capabilities, AI Simulator Lab, Tech Stack, Bottom CTA, and SEO."
                    liveHref="/about-us"
                    targets={[
                        {
                            label: 'About Us Page',
                            url: '/about-us',
                            note: 'Hero, Metrics, Pillars, Tech Stack, CTA & SEO',
                        },
                    ]}
                    saving={saving}
                    onSave={save}
                />

                <CmsTabs
                    active={tab}
                    onChange={setTab}
                    tabs={[
                        { id: 'hero', label: 'Hero & Metrics' },
                        {
                            id: 'capabilities',
                            label: 'Capabilities Pillars',
                            badge: form.capabilities.length,
                        },
                        { id: 'lab', label: 'AI Simulator & Tech Stack' },
                        { id: 'cta', label: 'Bottom CTA & SEO' },
                    ]}
                />

                {tab === 'hero' && (
                    <>
                        <CmsCard title="About Hero Section">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <CmsField label="Hero Heading Line 1">
                                    <input
                                        type="text"
                                        className={cmsInputClass}
                                        value={form.hero_heading_line1 || ''}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                hero_heading_line1:
                                                    e.target.value,
                                            })
                                        }
                                    />
                                </CmsField>
                                <CmsField label="Gradient Heading Line 2">
                                    <input
                                        type="text"
                                        className={cmsInputClass}
                                        value={form.hero_heading_gradient || ''}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                hero_heading_gradient:
                                                    e.target.value,
                                            })
                                        }
                                    />
                                </CmsField>
                            </div>

                            <CmsField label="Hero Description">
                                <textarea
                                    rows={3}
                                    className={cmsInputClass}
                                    value={form.hero_description || ''}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            hero_description: e.target.value,
                                        })
                                    }
                                />
                            </CmsField>

                            <div className="grid gap-4 sm:grid-cols-4">
                                <CmsField label="Primary Button Text">
                                    <input
                                        type="text"
                                        className={cmsInputClass}
                                        value={form.hero_primary_btn_text || ''}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                hero_primary_btn_text:
                                                    e.target.value,
                                            })
                                        }
                                    />
                                </CmsField>
                                <CmsField label="Primary Button Link">
                                    <input
                                        type="text"
                                        className={cmsInputClass}
                                        value={form.hero_primary_btn_href || ''}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                hero_primary_btn_href:
                                                    e.target.value,
                                            })
                                        }
                                    />
                                </CmsField>
                                <CmsField label="Secondary Button Text">
                                    <input
                                        type="text"
                                        className={cmsInputClass}
                                        value={
                                            form.hero_secondary_btn_text || ''
                                        }
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                hero_secondary_btn_text:
                                                    e.target.value,
                                            })
                                        }
                                    />
                                </CmsField>
                                <CmsField label="Secondary Button Link">
                                    <input
                                        type="text"
                                        className={cmsInputClass}
                                        value={
                                            form.hero_secondary_btn_href || ''
                                        }
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                hero_secondary_btn_href:
                                                    e.target.value,
                                            })
                                        }
                                    />
                                </CmsField>
                            </div>
                        </CmsCard>

                        <CmsCard
                            title="Metrics Cards"
                            action={
                                <button
                                    type="button"
                                    onClick={() =>
                                        setForm({
                                            ...form,
                                            metrics: [
                                                ...form.metrics,
                                                {
                                                    label: 'New Metric',
                                                    value: '100+',
                                                    detail: 'Key impact detail',
                                                },
                                            ],
                                        })
                                    }
                                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#EAF2FF] px-3 py-1.5 text-xs font-bold text-[#004DEB]"
                                >
                                    <Plus className="h-3.5 w-3.5" /> Add Metric
                                </button>
                            }
                        >
                            <div className="space-y-3">
                                {form.metrics.map((m: any, idx: number) => (
                                    <div
                                        key={idx}
                                        className="grid gap-2 items-end rounded-xl border border-[#DCE4F0] bg-[#F8FAFC] p-3 sm:grid-cols-[1fr_140px_1fr_auto]"
                                    >
                                        <CmsField label="Label">
                                            <input
                                                type="text"
                                                className={cmsInputClass}
                                                value={m.label || ''}
                                                onChange={(e) => {
                                                    const next = [
                                                        ...form.metrics,
                                                    ];
                                                    next[idx] = {
                                                        ...next[idx],
                                                        label: e.target.value,
                                                    };
                                                    setForm({
                                                        ...form,
                                                        metrics: next,
                                                    });
                                                }}
                                            />
                                        </CmsField>
                                        <CmsField label="Value">
                                            <input
                                                type="text"
                                                className={cmsInputClass}
                                                value={m.value || ''}
                                                onChange={(e) => {
                                                    const next = [
                                                        ...form.metrics,
                                                    ];
                                                    next[idx] = {
                                                        ...next[idx],
                                                        value: e.target.value,
                                                    };
                                                    setForm({
                                                        ...form,
                                                        metrics: next,
                                                    });
                                                }}
                                            />
                                        </CmsField>
                                        <CmsField label="Sub-detail">
                                            <input
                                                type="text"
                                                className={cmsInputClass}
                                                value={m.detail || ''}
                                                onChange={(e) => {
                                                    const next = [
                                                        ...form.metrics,
                                                    ];
                                                    next[idx] = {
                                                        ...next[idx],
                                                        detail: e.target.value,
                                                    };
                                                    setForm({
                                                        ...form,
                                                        metrics: next,
                                                    });
                                                }}
                                            />
                                        </CmsField>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setForm({
                                                    ...form,
                                                    metrics:
                                                        form.metrics.filter(
                                                            (
                                                                _: any,
                                                                i: number,
                                                            ) => i !== idx,
                                                        ),
                                                })
                                            }
                                            className="rounded-xl border border-red-200 bg-red-50 p-2.5 text-red-600"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </CmsCard>
                    </>
                )}

                {tab === 'capabilities' && (
                    <CmsCard
                        title="Core Architectural Pillars (3D Cards)"
                        action={
                            <button
                                type="button"
                                onClick={() =>
                                    setForm({
                                        ...form,
                                        capabilities: [
                                            ...form.capabilities,
                                            {
                                                title: 'New Pillar',
                                                badge: 'Enterprise',
                                                icon: 'Sparkles',
                                                glow: 'indigo',
                                                image: '',
                                                desc: 'Describe this capability...',
                                                stack: ['Feature 1', 'Feature 2'],
                                            },
                                        ],
                                    })
                                }
                                className="inline-flex items-center gap-1.5 rounded-xl bg-[#EAF2FF] px-3 py-1.5 text-xs font-bold text-[#004DEB]"
                            >
                                <Plus className="h-3.5 w-3.5" /> Add Pillar Card
                            </button>
                        }
                    >
                        <div className="grid gap-4 sm:grid-cols-2">
                            <CmsField label="Section Kicker">
                                <input
                                    type="text"
                                    className={cmsInputClass}
                                    value={form.capabilities_kicker || ''}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            capabilities_kicker: e.target.value,
                                        })
                                    }
                                />
                            </CmsField>
                            <CmsField label="Section Heading">
                                <input
                                    type="text"
                                    className={cmsInputClass}
                                    value={form.capabilities_heading || ''}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            capabilities_heading:
                                                e.target.value,
                                        })
                                    }
                                />
                            </CmsField>
                        </div>

                        <CmsField label="Section Subtitle">
                            <input
                                type="text"
                                className={cmsInputClass}
                                value={form.capabilities_subtitle || ''}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        capabilities_subtitle: e.target.value,
                                    })
                                }
                            />
                        </CmsField>

                        <div className="space-y-4 pt-3">
                            {form.capabilities.map((cap: any, idx: number) => (
                                <div
                                    key={idx}
                                    className="rounded-xl border border-[#DCE4F0] bg-[#F8FAFC] p-4 space-y-3"
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="font-bold text-sm text-[#0F172A]">
                                            #{idx + 1} — {cap.title}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setForm({
                                                    ...form,
                                                    capabilities:
                                                        form.capabilities.filter(
                                                            (
                                                                _: any,
                                                                i: number,
                                                            ) => i !== idx,
                                                        ),
                                                })
                                            }
                                            className="text-xs font-bold text-red-600 hover:underline"
                                        >
                                            Remove Card
                                        </button>
                                    </div>

                                    <div className="grid gap-3 sm:grid-cols-4">
                                        <CmsField label="Title">
                                            <input
                                                type="text"
                                                className={cmsInputClass}
                                                value={cap.title || ''}
                                                onChange={(e) => {
                                                    const next = [
                                                        ...form.capabilities,
                                                    ];
                                                    next[idx] = {
                                                        ...next[idx],
                                                        title: e.target.value,
                                                    };
                                                    setForm({
                                                        ...form,
                                                        capabilities: next,
                                                    });
                                                }}
                                            />
                                        </CmsField>
                                        <CmsField label="Tech Badge">
                                            <input
                                                type="text"
                                                className={cmsInputClass}
                                                value={cap.badge || ''}
                                                onChange={(e) => {
                                                    const next = [
                                                        ...form.capabilities,
                                                    ];
                                                    next[idx] = {
                                                        ...next[idx],
                                                        badge: e.target.value,
                                                    };
                                                    setForm({
                                                        ...form,
                                                        capabilities: next,
                                                    });
                                                }}
                                            />
                                        </CmsField>
                                        <CmsIconSelect
                                            value={cap.icon}
                                            onChange={(icon) => {
                                                const next = [
                                                    ...form.capabilities,
                                                ];
                                                next[idx] = {
                                                    ...next[idx],
                                                    icon,
                                                };
                                                setForm({
                                                    ...form,
                                                    capabilities: next,
                                                });
                                            }}
                                        />
                                        <CmsField label="Glow Theme">
                                            <select
                                                className={cmsInputClass}
                                                value={cap.glow || 'indigo'}
                                                onChange={(e) => {
                                                    const next = [
                                                        ...form.capabilities,
                                                    ];
                                                    next[idx] = {
                                                        ...next[idx],
                                                        glow: e.target.value,
                                                    };
                                                    setForm({
                                                        ...form,
                                                        capabilities: next,
                                                    });
                                                }}
                                            >
                                                {[
                                                    'indigo',
                                                    'cyan',
                                                    'purple',
                                                    'emerald',
                                                    'amber',
                                                    'rose',
                                                ].map((g) => (
                                                    <option key={g} value={g}>
                                                        {g}
                                                    </option>
                                                ))}
                                            </select>
                                        </CmsField>
                                    </div>

                                    <CmsField label="Description">
                                        <textarea
                                            rows={2}
                                            className={cmsInputClass}
                                            value={cap.desc || ''}
                                            onChange={(e) => {
                                                const next = [
                                                    ...form.capabilities,
                                                ];
                                                next[idx] = {
                                                    ...next[idx],
                                                    desc: e.target.value,
                                                };
                                                setForm({
                                                    ...form,
                                                    capabilities: next,
                                                });
                                            }}
                                        />
                                    </CmsField>

                                    <CmsField label="Checklist Bullets (comma-separated)">
                                        <input
                                            type="text"
                                            className={cmsInputClass}
                                            value={(cap.stack || []).join(', ')}
                                            onChange={(e) => {
                                                const next = [
                                                    ...form.capabilities,
                                                ];
                                                next[idx] = {
                                                    ...next[idx],
                                                    stack: e.target.value
                                                        .split(',')
                                                        .map((s) => s.trim())
                                                        .filter(Boolean),
                                                };
                                                setForm({
                                                    ...form,
                                                    capabilities: next,
                                                });
                                            }}
                                        />
                                    </CmsField>

                                    <CmsImageInput
                                        label="Optional Card Cover Image"
                                        value={cap.image || ''}
                                        onChange={(url) => {
                                            const next = [...form.capabilities];
                                            next[idx] = {
                                                ...next[idx],
                                                image: url,
                                            };
                                            setForm({
                                                ...form,
                                                capabilities: next,
                                            });
                                        }}
                                        folder="about"
                                    />
                                </div>
                            ))}
                        </div>
                    </CmsCard>
                )}

                {tab === 'lab' && (
                    <>
                        <CmsCard title="Interactive AI Simulator Lab Headings">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <CmsField label="Section Kicker">
                                    <input
                                        type="text"
                                        className={cmsInputClass}
                                        value={form.console_kicker || ''}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                console_kicker: e.target.value,
                                            })
                                        }
                                    />
                                </CmsField>
                                <CmsField label="Section Heading">
                                    <input
                                        type="text"
                                        className={cmsInputClass}
                                        value={form.console_heading || ''}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                console_heading: e.target.value,
                                            })
                                        }
                                    />
                                </CmsField>
                            </div>
                            <CmsField label="Section Subtitle">
                                <textarea
                                    rows={2}
                                    className={cmsInputClass}
                                    value={form.console_subtitle || ''}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            console_subtitle: e.target.value,
                                        })
                                    }
                                />
                            </CmsField>
                            <div className="grid gap-4 sm:grid-cols-3">
                                <CmsField label="Console Title">
                                    <input
                                        type="text"
                                        className={cmsInputClass}
                                        value={form.console_title || ''}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                console_title: e.target.value,
                                            })
                                        }
                                    />
                                </CmsField>
                                <CmsField label="Console Subtext">
                                    <input
                                        type="text"
                                        className={cmsInputClass}
                                        value={form.console_subtext || ''}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                console_subtext: e.target.value,
                                            })
                                        }
                                    />
                                </CmsField>
                                <CmsField label="Status Pill">
                                    <input
                                        type="text"
                                        className={cmsInputClass}
                                        value={form.console_status || ''}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                console_status: e.target.value,
                                            })
                                        }
                                    />
                                </CmsField>
                            </div>
                        </CmsCard>

                        <CmsCard
                            title="Foundational Tech Stack Cards"
                            action={
                                <button
                                    type="button"
                                    onClick={() =>
                                        setForm({
                                            ...form,
                                            technologies: [
                                                ...form.technologies,
                                                {
                                                    name: 'New Tech',
                                                    role: 'Core Role',
                                                    category: 'Stack',
                                                },
                                            ],
                                        })
                                    }
                                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#EAF2FF] px-3 py-1.5 text-xs font-bold text-[#004DEB]"
                                >
                                    <Plus className="h-3.5 w-3.5" /> Add Tech
                                </button>
                            }
                        >
                            <div className="grid gap-4 sm:grid-cols-2">
                                <CmsField label="Section Kicker">
                                    <input
                                        type="text"
                                        className={cmsInputClass}
                                        value={form.tech_kicker || ''}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                tech_kicker: e.target.value,
                                            })
                                        }
                                    />
                                </CmsField>
                                <CmsField label="Section Heading">
                                    <input
                                        type="text"
                                        className={cmsInputClass}
                                        value={form.tech_heading || ''}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                tech_heading: e.target.value,
                                            })
                                        }
                                    />
                                </CmsField>
                            </div>

                            <div className="space-y-2 pt-2">
                                {form.technologies.map(
                                    (t: any, idx: number) => (
                                        <div
                                            key={idx}
                                            className="grid gap-2 sm:grid-cols-[1fr_1fr_1fr_auto]"
                                        >
                                            <input
                                                type="text"
                                                placeholder="Tech Name"
                                                className={cmsInputClass}
                                                value={t.name || ''}
                                                onChange={(e) => {
                                                    const next = [
                                                        ...form.technologies,
                                                    ];
                                                    next[idx] = {
                                                        ...next[idx],
                                                        name: e.target.value,
                                                    };
                                                    setForm({
                                                        ...form,
                                                        technologies: next,
                                                    });
                                                }}
                                            />
                                            <input
                                                type="text"
                                                placeholder="Role"
                                                className={cmsInputClass}
                                                value={t.role || ''}
                                                onChange={(e) => {
                                                    const next = [
                                                        ...form.technologies,
                                                    ];
                                                    next[idx] = {
                                                        ...next[idx],
                                                        role: e.target.value,
                                                    };
                                                    setForm({
                                                        ...form,
                                                        technologies: next,
                                                    });
                                                }}
                                            />
                                            <input
                                                type="text"
                                                placeholder="Category"
                                                className={cmsInputClass}
                                                value={t.category || ''}
                                                onChange={(e) => {
                                                    const next = [
                                                        ...form.technologies,
                                                    ];
                                                    next[idx] = {
                                                        ...next[idx],
                                                        category:
                                                            e.target.value,
                                                    };
                                                    setForm({
                                                        ...form,
                                                        technologies: next,
                                                    });
                                                }}
                                            />
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setForm({
                                                        ...form,
                                                        technologies:
                                                            form.technologies.filter(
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

                {tab === 'cta' && (
                    <CmsCard title="Bottom Conversion CTA & SEO">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <CmsField label="CTA Badge">
                                <input
                                    type="text"
                                    className={cmsInputClass}
                                    value={form.cta_badge || ''}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            cta_badge: e.target.value,
                                        })
                                    }
                                />
                            </CmsField>
                            <CmsField label="CTA Heading">
                                <input
                                    type="text"
                                    className={cmsInputClass}
                                    value={form.cta_heading || ''}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            cta_heading: e.target.value,
                                        })
                                    }
                                />
                            </CmsField>
                        </div>

                        <CmsField label="CTA Description">
                            <textarea
                                rows={2}
                                className={cmsInputClass}
                                value={form.cta_description || ''}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        cta_description: e.target.value,
                                    })
                                }
                            />
                        </CmsField>

                        <div className="grid gap-4 sm:grid-cols-4">
                            <CmsField label="Primary Button Text">
                                <input
                                    type="text"
                                    className={cmsInputClass}
                                    value={form.cta_primary_text || ''}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            cta_primary_text: e.target.value,
                                        })
                                    }
                                />
                            </CmsField>
                            <CmsField label="Primary Button Link">
                                <input
                                    type="text"
                                    className={cmsInputClass}
                                    value={form.cta_primary_href || ''}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            cta_primary_href: e.target.value,
                                        })
                                    }
                                />
                            </CmsField>
                            <CmsField label="Secondary Button Text">
                                <input
                                    type="text"
                                    className={cmsInputClass}
                                    value={form.cta_secondary_text || ''}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            cta_secondary_text: e.target.value,
                                        })
                                    }
                                />
                            </CmsField>
                            <CmsField label="Secondary Button Link">
                                <input
                                    type="text"
                                    className={cmsInputClass}
                                    value={form.cta_secondary_href || ''}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            cta_secondary_href: e.target.value,
                                        })
                                    }
                                />
                            </CmsField>
                        </div>

                        <div className="space-y-4 pt-3 border-t border-[#DCE4F0]">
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
                        </div>
                    </CmsCard>
                )}
            </div>
        </>
    );
}
