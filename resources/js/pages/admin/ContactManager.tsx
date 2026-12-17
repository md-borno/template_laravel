import { Head } from '@inertiajs/react';
import React, { useState } from 'react';
import {
    CmsCard,
    CmsField,
    cmsInputClass,
    CmsPageHeader,
    saveCmsPageContent,
} from '@/components/cms/cms-fields';

export default function ContactManager({ content }: { content: any }) {
    const [form, setForm] = useState<any>(() => ({
        ...content,
        socials: content?.socials ?? {},
    }));
    const [saving, setSaving] = useState(false);

    const save = () => saveCmsPageContent('contact', form, setSaving);

    return (
        <>
            <Head title="Contact Page CMS" />

            <div className="p-6 max-w-6xl">
                <CmsPageHeader
                    title="Contact Us Page Settings"
                    subtitle="Edit your headquarters address, direct email, phone number, business hours, social links, Google Maps embed, and SEO."
                    liveHref="/contact-us"
                    targets={[
                        {
                            label: 'Contact Us Page',
                            url: '/contact-us',
                            note: 'Contact details, map, form headings & SEO',
                        },
                    ]}
                    saving={saving}
                    onSave={save}
                />

                <CmsCard title="Page Header Banner">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <CmsField label="Top Badge">
                            <input
                                type="text"
                                className={cmsInputClass}
                                value={form.badge || ''}
                                onChange={(e) =>
                                    setForm({ ...form, badge: e.target.value })
                                }
                            />
                        </CmsField>
                        <CmsField label="Main Heading">
                            <input
                                type="text"
                                className={cmsInputClass}
                                value={form.heading || ''}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        heading: e.target.value,
                                    })
                                }
                            />
                        </CmsField>
                    </div>
                    <CmsField label="Intro Subtitle">
                        <textarea
                            rows={2}
                            className={cmsInputClass}
                            value={form.description || ''}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    description: e.target.value,
                                })
                            }
                        />
                    </CmsField>
                </CmsCard>

                <CmsCard title="Office & Direct Contact Details">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <CmsField label="Info Card Heading">
                            <input
                                type="text"
                                className={cmsInputClass}
                                value={form.info_heading || ''}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        info_heading: e.target.value,
                                    })
                                }
                            />
                        </CmsField>
                        <CmsField label="Info Card Subtitle">
                            <input
                                type="text"
                                className={cmsInputClass}
                                value={form.info_subtitle || ''}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        info_subtitle: e.target.value,
                                    })
                                }
                            />
                        </CmsField>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                        <CmsField label="Direct Email">
                            <input
                                type="text"
                                className={cmsInputClass}
                                value={form.email || ''}
                                onChange={(e) =>
                                    setForm({ ...form, email: e.target.value })
                                }
                            />
                        </CmsField>
                        <CmsField label="Phone Number">
                            <input
                                type="text"
                                className={cmsInputClass}
                                value={form.phone || ''}
                                onChange={(e) =>
                                    setForm({ ...form, phone: e.target.value })
                                }
                            />
                        </CmsField>
                        <CmsField label="Business Hours">
                            <input
                                type="text"
                                className={cmsInputClass}
                                value={form.hours || ''}
                                onChange={(e) =>
                                    setForm({ ...form, hours: e.target.value })
                                }
                            />
                        </CmsField>
                    </div>

                    <CmsField label="Headquarters Address">
                        <textarea
                            rows={2}
                            className={cmsInputClass}
                            value={form.address || ''}
                            onChange={(e) =>
                                setForm({ ...form, address: e.target.value })
                            }
                        />
                    </CmsField>
                </CmsCard>

                <CmsCard
                    title="Social Media & Google Maps Embed"
                    description="Leave any social URL or the map embed URL blank to hide it on the Contact page."
                >
                    <div className="grid gap-4 sm:grid-cols-2">
                        <CmsField label="Twitter / X URL">
                            <input
                                type="text"
                                className={cmsInputClass}
                                value={form.socials?.twitter || ''}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        socials: {
                                            ...form.socials,
                                            twitter: e.target.value,
                                        },
                                    })
                                }
                            />
                        </CmsField>
                        <CmsField label="LinkedIn URL">
                            <input
                                type="text"
                                className={cmsInputClass}
                                value={form.socials?.linkedin || ''}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        socials: {
                                            ...form.socials,
                                            linkedin: e.target.value,
                                        },
                                    })
                                }
                            />
                        </CmsField>
                        <CmsField label="GitHub URL">
                            <input
                                type="text"
                                className={cmsInputClass}
                                value={form.socials?.github || ''}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        socials: {
                                            ...form.socials,
                                            github: e.target.value,
                                        },
                                    })
                                }
                            />
                        </CmsField>
                        <CmsField label="Instagram URL">
                            <input
                                type="text"
                                className={cmsInputClass}
                                value={form.socials?.instagram || ''}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        socials: {
                                            ...form.socials,
                                            instagram: e.target.value,
                                        },
                                    })
                                }
                            />
                        </CmsField>
                    </div>

                    <CmsField
                        label="Google Maps Embed SRC URL"
                        hint="Paste the src URL from Google Maps → Share → Embed a map (starts with https://www.google.com/maps/embed?...)."
                    >
                        <input
                            type="text"
                            className={cmsInputClass}
                            value={form.map_embed_url || ''}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    map_embed_url: e.target.value,
                                })
                            }
                        />
                    </CmsField>

                    {form.map_embed_url && (
                        <div className="overflow-hidden rounded-xl border border-[#DCE4F0]">
                            <iframe
                                title="Map preview"
                                src={form.map_embed_url}
                                className="h-56 w-full border-0"
                                loading="lazy"
                            />
                        </div>
                    )}
                </CmsCard>

                <CmsCard title="Contact Page SEO">
                    <CmsField label="SEO Title">
                        <input
                            type="text"
                            className={cmsInputClass}
                            value={form.seo_title || ''}
                            onChange={(e) =>
                                setForm({ ...form, seo_title: e.target.value })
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
            </div>
        </>
    );
}
