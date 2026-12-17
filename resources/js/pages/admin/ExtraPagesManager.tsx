import { useForm } from '@inertiajs/react';
import React, { useState } from 'react';
import { toast } from 'sonner';
import { Save, Plus, Trash2 } from 'lucide-react';
import {
    CmsCard,
    CmsField,
    CmsPageHeader,
    CmsTargetNotice,
    cmsInputClass,
    type CmsTarget,
} from '@/components/cms/cms-fields';

type TabKey = 'products' | 'industries' | 'process' | 'faqs' | 'legal';

const CmsInput = (props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <input {...props} className={`${cmsInputClass} ${props.className ?? ''}`} />
);

const CmsTextarea = (props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) => (
    <textarea {...props} className={`${cmsInputClass} ${props.className ?? ''}`} />
);

const TAB_TARGETS: Record<TabKey, { targets: CmsTarget[]; description: string }> = {
    products: {
        targets: [
            { label: 'Products Page', url: '/products' },
            { label: 'Product Detail', url: '/products/codlexa-doctor' },
            { label: 'Home Page Products', url: '/' },
        ],
        description:
            'Changes here update the Products & Case Studies page (/products and /products/{slug}) as well as the Products preview on the Home page (/).',
    },
    industries: {
        targets: [
            { label: 'Industries Page', url: '/industries' },
            { label: 'Home Page Industries', url: '/' },
        ],
        description:
            'Changes here update the Industries page (/industries) and related industry labels.',
    },
    process: {
        targets: [
            { label: 'Delivery Process Page', url: '/process' },
            { label: 'Home Page Process', url: '/' },
        ],
        description:
            'Changes here update the Delivery Process page (/process). Note: the 8 process steps themselves are edited under Home Page -> 6. Our Process.',
    },
    faqs: {
        targets: [
            { label: 'FAQs Page', url: '/faqs' },
            { label: 'Home Page FAQ Teaser', url: '/' },
        ],
        description:
            'Changes here update the full FAQs page (/faqs) and the FAQ teaser shown on the Home page (/).',
    },
    legal: {
        targets: [
            { label: 'Privacy Policy', url: '/privacy' },
            { label: 'Cookie Policy', url: '/cookies' },
            { label: 'Terms of Service', url: '/terms' },
            { label: 'Refund Policy', url: '/refund-policy' },
            { label: 'Disclaimer', url: '/disclaimer' },
            { label: 'Acceptable Use', url: '/acceptable-use' },
            { label: 'IP Notice', url: '/ip-notice' },
        ],
        description:
            'Changes here update all 7 public legal policy pages linked from the footer and cookie banner.',
    },
};

export default function ExtraPagesManager({
    products,
    industries,
    process,
    faqs,
    legal,
}: {
    products: any;
    industries: any;
    process: any;
    faqs: any;
    legal: any;
}) {
    const [tab, setTab] = useState<TabKey>('products');

    return (
        <div className="mx-auto max-w-5xl space-y-6 p-6">
            <CmsPageHeader
                title="Products, Industries, FAQs & Legal CMS"
                subtitle="Edit Products & Case Studies, Industries, Process, FAQs, and all 7 Legal Pages from the Admin Panel."
                liveHref={TAB_TARGETS[tab].targets[0]?.url}
                targets={TAB_TARGETS[tab].targets}
            />

            <div className="flex flex-wrap gap-2">
                {(
                    [
                        ['products', 'Products & Case Studies'],
                        ['industries', 'Industries'],
                        ['process', 'Delivery Process'],
                        ['faqs', 'FAQs'],
                        ['legal', 'Legal Pages'],
                    ] as [TabKey, string][]
                ).map(([k, label]) => (
                    <button
                        key={k}
                        type="button"
                        onClick={() => setTab(k)}
                        className={`rounded-xl px-4 py-2 text-sm font-semibold border transition ${
                            tab === k
                                ? 'bg-[#004DEB] text-white border-[#004DEB]'
                                : 'bg-white text-slate-700 border-slate-200 hover:border-[#004DEB]'
                        }`}
                    >
                        {label}
                    </button>
                ))}
            </div>

            <CmsTargetNotice
                targets={TAB_TARGETS[tab].targets}
                description={TAB_TARGETS[tab].description}
            />

            {tab === 'products' && <ProductsTab initial={products} />}
            {tab === 'industries' && <IndustriesTab initial={industries} />}
            {tab === 'process' && <ProcessTab initial={process} />}
            {tab === 'faqs' && <FaqsTab initial={faqs} />}
            {tab === 'legal' && <LegalTab initial={legal} />}
        </div>
    );
}

function SaveBtn({ processing }: { processing: boolean }) {
    return (
        <div className="flex justify-end pt-4">
            <button
                type="submit"
                disabled={processing}
                className="inline-flex items-center gap-2 rounded-xl bg-[#004DEB] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0038B8] disabled:opacity-60"
            >
                <Save className="h-4 w-4" />
                {processing ? 'Saving...' : 'Save Changes'}
            </button>
        </div>
    );
}

function useCmsForm(pageKey: string, initial: any) {
    const form = useForm<{ content: any }>({ content: initial || {} });
    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        form.put(`/dashboard/page-content/${pageKey}`, {
            preserveScroll: true,
            onSuccess: () => toast.success('Saved successfully'),
        });
    };
    return { ...form, submit };
}

function ProductsTab({ initial }: { initial: any }) {
    const { data, setData, submit, processing } = useCmsForm('products', initial);
    const c = data.content;
    const set = (patch: Record<string, any>) =>
        setData('content', { ...c, ...patch });
    const items: any[] = Array.isArray(c.items) ? c.items : [];

    return (
        <form onSubmit={submit} className="space-y-6">
            <CmsCard title="Products Page SEO & Header">
                <div className="grid gap-4 sm:grid-cols-2">
                    <CmsField label="SEO Title">
                        <CmsInput value={c.seo_title || ''} onChange={(e) => set({ seo_title: e.target.value })} />
                    </CmsField>
                    <CmsField label="Heading">
                        <CmsInput value={c.heading || ''} onChange={(e) => set({ heading: e.target.value })} />
                    </CmsField>
                </div>
                <CmsField label="SEO Description">
                    <CmsTextarea rows={2} value={c.seo_description || ''} onChange={(e) => set({ seo_description: e.target.value })} />
                </CmsField>
                <CmsField label="Subtitle">
                    <CmsTextarea rows={2} value={c.subtitle || ''} onChange={(e) => set({ subtitle: e.target.value })} />
                </CmsField>
            </CmsCard>

            {items.map((item, idx) => {
                const upd = (patch: Record<string, any>) => {
                    const next = [...items];
                    next[idx] = { ...item, ...patch };
                    set({ items: next });
                };
                return (
                    <CmsCard key={idx} title={`Product: ${item.name || idx + 1}`}>
                        <div className="grid gap-4 sm:grid-cols-2">
                            <CmsField label="Name">
                                <CmsInput value={item.name || ''} onChange={(e) => upd({ name: e.target.value })} />
                            </CmsField>
                            <CmsField label="Slug">
                                <CmsInput value={item.slug || ''} onChange={(e) => upd({ slug: e.target.value })} />
                            </CmsField>
                            <CmsField label="Category">
                                <CmsInput value={item.category || ''} onChange={(e) => upd({ category: e.target.value })} />
                            </CmsField>
                            <CmsField label="Status">
                                <CmsInput value={item.status || ''} onChange={(e) => upd({ status: e.target.value })} />
                            </CmsField>
                            <CmsField label="URL">
                                <CmsInput value={item.url || ''} onChange={(e) => upd({ url: e.target.value })} />
                            </CmsField>
                        </div>
                        <CmsField label="Background">
                            <CmsTextarea rows={2} value={item.background || ''} onChange={(e) => upd({ background: e.target.value })} />
                        </CmsField>
                        <CmsField label="Challenge">
                            <CmsTextarea rows={2} value={item.challenge || ''} onChange={(e) => upd({ challenge: e.target.value })} />
                        </CmsField>
                        <CmsField label="Solution">
                            <CmsTextarea rows={3} value={item.solution || ''} onChange={(e) => upd({ solution: e.target.value })} />
                        </CmsField>
                        <CmsField label="Technology & Controls">
                            <CmsTextarea rows={2} value={item.technology || ''} onChange={(e) => upd({ technology: e.target.value })} />
                        </CmsField>
                        <CmsField label="Outcome">
                            <CmsTextarea rows={2} value={item.outcome || ''} onChange={(e) => upd({ outcome: e.target.value })} />
                        </CmsField>
                    </CmsCard>
                );
            })}
            <SaveBtn processing={processing} />
        </form>
    );
}

function IndustriesTab({ initial }: { initial: any }) {
    const { data, setData, submit, processing } = useCmsForm('industries', initial);
    const c = data.content;
    const set = (patch: Record<string, any>) => setData('content', { ...c, ...patch });
    const items: any[] = Array.isArray(c.items) ? c.items : [];

    return (
        <form onSubmit={submit} className="space-y-6">
            <CmsCard title="Industries Page Header & SEO">
                <div className="grid gap-4 sm:grid-cols-2">
                    <CmsField label="SEO Title">
                        <CmsInput value={c.seo_title || ''} onChange={(e) => set({ seo_title: e.target.value })} />
                    </CmsField>
                    <CmsField label="Heading">
                        <CmsInput value={c.heading || ''} onChange={(e) => set({ heading: e.target.value })} />
                    </CmsField>
                </div>
                <CmsField label="Subtitle">
                    <CmsTextarea rows={2} value={c.subtitle || ''} onChange={(e) => set({ subtitle: e.target.value })} />
                </CmsField>
            </CmsCard>
            <CmsCard title="Industries List">
                <div className="space-y-4">
                    {items.map((item, idx) => {
                        const upd = (patch: Record<string, any>) => {
                            const next = [...items];
                            next[idx] = { ...item, ...patch };
                            set({ items: next });
                        };
                        return (
                            <div key={idx} className="rounded-xl border border-slate-200 p-4 space-y-3">
                                <div className="grid gap-3 sm:grid-cols-3">
                                    <CmsField label="Industry">
                                        <CmsInput value={item.name || ''} onChange={(e) => upd({ name: e.target.value })} />
                                    </CmsField>
                                    <CmsField label="CTA Label">
                                        <CmsInput value={item.cta_label || ''} onChange={(e) => upd({ cta_label: e.target.value })} />
                                    </CmsField>
                                    <CmsField label="CTA Link">
                                        <CmsInput value={item.cta_href || ''} onChange={(e) => upd({ cta_href: e.target.value })} />
                                    </CmsField>
                                </div>
                                <CmsField label="Challenge">
                                    <CmsInput value={item.challenge || ''} onChange={(e) => upd({ challenge: e.target.value })} />
                                </CmsField>
                                <CmsField label="How Codlexa Helps">
                                    <CmsInput value={item.solution || ''} onChange={(e) => upd({ solution: e.target.value })} />
                                </CmsField>
                            </div>
                        );
                    })}
                </div>
            </CmsCard>
            <SaveBtn processing={processing} />
        </form>
    );
}

function ProcessTab({ initial }: { initial: any }) {
    const { data, setData, submit, processing } = useCmsForm('process', initial);
    const c = data.content;
    const set = (patch: Record<string, any>) => setData('content', { ...c, ...patch });

    return (
        <form onSubmit={submit} className="space-y-6">
            <CmsCard title="Process Page Settings">
                <div className="grid gap-4 sm:grid-cols-2">
                    <CmsField label="SEO Title">
                        <CmsInput value={c.seo_title || ''} onChange={(e) => set({ seo_title: e.target.value })} />
                    </CmsField>
                    <CmsField label="Heading">
                        <CmsInput value={c.heading || ''} onChange={(e) => set({ heading: e.target.value })} />
                    </CmsField>
                </div>
                <CmsField label="Client Expectations (one per line)">
                    <CmsTextarea
                        rows={4}
                        value={(c.expectations || []).join('\n')}
                        onChange={(e) => set({ expectations: e.target.value.split('\n') })}
                    />
                </CmsField>
                <CmsField label="Ongoing Support Items (one per line)">
                    <CmsTextarea
                        rows={4}
                        value={(c.support_items || []).join('\n')}
                        onChange={(e) => set({ support_items: e.target.value.split('\n') })}
                    />
                </CmsField>
            </CmsCard>
            <SaveBtn processing={processing} />
        </form>
    );
}

function FaqsTab({ initial }: { initial: any }) {
    const { data, setData, submit, processing } = useCmsForm('faqs', initial);
    const c = data.content;
    const set = (patch: Record<string, any>) => setData('content', { ...c, ...patch });
    const groups: any[] = Array.isArray(c.groups) ? c.groups : [];

    return (
        <form onSubmit={submit} className="space-y-6">
            <CmsCard title="FAQs Page Header & SEO">
                <div className="grid gap-4 sm:grid-cols-2">
                    <CmsField label="SEO Title">
                        <CmsInput value={c.seo_title || ''} onChange={(e) => set({ seo_title: e.target.value })} />
                    </CmsField>
                    <CmsField label="Heading">
                        <CmsInput value={c.heading || ''} onChange={(e) => set({ heading: e.target.value })} />
                    </CmsField>
                </div>
                <CmsField label="Subtitle">
                    <CmsTextarea rows={2} value={c.subtitle || ''} onChange={(e) => set({ subtitle: e.target.value })} />
                </CmsField>
            </CmsCard>

            {groups.map((grp, gIdx) => {
                const items: any[] = Array.isArray(grp.items) ? grp.items : [];
                const setGroup = (nextGrp: any) => {
                    const next = [...groups];
                    next[gIdx] = nextGrp;
                    set({ groups: next });
                };
                return (
                    <CmsCard key={gIdx} title={`Group: ${grp.group || gIdx + 1}`}>
                        <CmsField label="Group Title">
                            <CmsInput value={grp.group || ''} onChange={(e) => setGroup({ ...grp, group: e.target.value })} />
                        </CmsField>
                        <div className="space-y-3 mt-3">
                            {items.map((qa, iIdx) => (
                                <div key={iIdx} className="rounded-xl border border-slate-200 p-3 space-y-2">
                                    <div className="flex items-center justify-between gap-2">
                                        <CmsInput
                                            placeholder="Question"
                                            value={qa.q || ''}
                                            onChange={(e) => {
                                                const next = [...items];
                                                next[iIdx] = { ...qa, q: e.target.value };
                                                setGroup({ ...grp, items: next });
                                            }}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setGroup({ ...grp, items: items.filter((_, x) => x !== iIdx) })}
                                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                    <CmsTextarea
                                        rows={2}
                                        placeholder="Answer"
                                        value={qa.a || ''}
                                        onChange={(e) => {
                                            const next = [...items];
                                            next[iIdx] = { ...qa, a: e.target.value };
                                            setGroup({ ...grp, items: next });
                                        }}
                                    />
                                </div>
                            ))}
                            <button
                                type="button"
                                onClick={() => setGroup({ ...grp, items: [...items, { q: '', a: '' }] })}
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#004DEB]"
                            >
                                <Plus className="h-3.5 w-3.5" /> Add Question
                            </button>
                        </div>
                    </CmsCard>
                );
            })}
            <SaveBtn processing={processing} />
        </form>
    );
}

function LegalTab({ initial }: { initial: any }) {
    const { data, setData, submit, processing } = useCmsForm('legal', initial);
    const c = data.content;
    const set = (patch: Record<string, any>) => setData('content', { ...c, ...patch });
    const docs: Record<string, any> = c.docs || {};
    const docKeys = Object.keys(docs);
    const [activeDoc, setActiveDoc] = useState(docKeys[0] || 'privacy');
    const current = docs[activeDoc] || { title: '', subtitle: '', description: '', sections: [] };

    const updateDoc = (patch: Record<string, any>) => {
        set({ docs: { ...docs, [activeDoc]: { ...current, ...patch } } });
    };

    return (
        <form onSubmit={submit} className="space-y-6">
            <CmsCard title="Global Legal Metadata">
                <div className="grid gap-4 sm:grid-cols-2">
                    <CmsField label="Effective Date">
                        <CmsInput value={c.effective_date || ''} onChange={(e) => set({ effective_date: e.target.value })} />
                    </CmsField>
                    <CmsField label="Review Note">
                        <CmsInput value={c.review_note || ''} onChange={(e) => set({ review_note: e.target.value })} />
                    </CmsField>
                </div>
            </CmsCard>

            <div className="flex flex-wrap gap-2">
                {docKeys.map((k) => (
                    <button
                        key={k}
                        type="button"
                        onClick={() => setActiveDoc(k)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold border ${
                            activeDoc === k
                                ? 'bg-slate-900 text-white border-slate-900'
                                : 'bg-white text-slate-700 border-slate-200'
                        }`}
                    >
                        {docs[k]?.title || k}
                    </button>
                ))}
            </div>

            <CmsCard title={`Editing: ${current.title || activeDoc}`}>
                <div className="grid gap-4 sm:grid-cols-2">
                    <CmsField label="Title">
                        <CmsInput value={current.title || ''} onChange={(e) => updateDoc({ title: e.target.value })} />
                    </CmsField>
                    <CmsField label="Subtitle">
                        <CmsInput value={current.subtitle || ''} onChange={(e) => updateDoc({ subtitle: e.target.value })} />
                    </CmsField>
                </div>
                <CmsField label="SEO Description">
                    <CmsInput value={current.description || ''} onChange={(e) => updateDoc({ description: e.target.value })} />
                </CmsField>
                <div className="space-y-4 mt-4">
                    {(current.sections || []).map((sec: any, sIdx: number) => (
                        <div key={sIdx} className="rounded-xl border border-slate-200 p-4 space-y-2">
                            <CmsField label="Section Heading">
                                <CmsInput
                                    value={sec.heading || ''}
                                    onChange={(e) => {
                                        const next = [...(current.sections || [])];
                                        next[sIdx] = { ...sec, heading: e.target.value };
                                        updateDoc({ sections: next });
                                    }}
                                />
                            </CmsField>
                            <CmsField label="Paragraphs (one per line)">
                                <CmsTextarea
                                    rows={4}
                                    value={(sec.body || []).join('\n')}
                                    onChange={(e) => {
                                        const next = [...(current.sections || [])];
                                        next[sIdx] = { ...sec, body: e.target.value.split('\n') };
                                        updateDoc({ sections: next });
                                    }}
                                />
                            </CmsField>
                        </div>
                    ))}
                </div>
            </CmsCard>
            <SaveBtn processing={processing} />
        </form>
    );
}
