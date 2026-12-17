import { Head, router, useForm } from '@inertiajs/react';
import {
    Edit3,
    ExternalLink,
    FileText,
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

interface JobRecord {
    id: number;
    title: string;
    department: string;
    location: string;
    type: string;
    experience: string | null;
    req_code: string | null;
    description: string;
    skills: string[];
    is_active: boolean;
    sort_order: number;
}

interface ApplicationRecord {
    id: number;
    job_title: string;
    name: string;
    email: string;
    phone: string | null;
    portfolio: string | null;
    resume_url: string | null;
    message: string | null;
    status: string;
    created_at: string;
}

export default function CareersManager({
    content,
    jobs,
    applications,
}: {
    content: any;
    jobs: JobRecord[];
    applications: ApplicationRecord[];
}) {
    const [tab, setTab] = useState('jobs');
    const [pageForm, setPageForm] = useState<any>(() => ({
        ...content,
        perks: content?.perks ?? [],
        apply_highlights: content?.apply_highlights ?? [],
    }));
    const [savingPage, setSavingPage] = useState(false);

    const [editId, setEditId] = useState<number | null>(null);
    const { data, setData, post, put, processing, errors, reset } = useForm({
        title: '',
        department: 'Engineering',
        location: 'Remote',
        type: 'Full-time',
        experience: '2–4 years',
        req_code: '',
        description: '',
        skills: '',
        sort_order: jobs.length + 1,
        is_active: true,
    });

    const clearJobForm = () => {
        reset();
        setEditId(null);
    };

    const startEditJob = (j: JobRecord) => {
        setEditId(j.id);
        setData({
            title: j.title,
            department: j.department,
            location: j.location,
            type: j.type,
            experience: j.experience || '',
            req_code: j.req_code || '',
            description: j.description,
            skills: Array.isArray(j.skills) ? j.skills.join(', ') : '',
            sort_order: j.sort_order ?? 0,
            is_active: j.is_active !== false,
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const submitJob = (e: React.FormEvent) => {
        e.preventDefault();
        if (editId) {
            put(`/dashboard/careers/jobs/${editId}`, {
                preserveScroll: true,
                onSuccess: () => {
                    toast.success('Job posting updated!');
                    clearJobForm();
                },
            });
        } else {
            post('/dashboard/careers/jobs', {
                preserveScroll: true,
                onSuccess: () => {
                    toast.success('New job opening published!');
                    clearJobForm();
                },
            });
        }
    };

    return (
        <>
            <Head title="Careers & Jobs CMS" />

            <div className="p-6 max-w-6xl">
                <CmsPageHeader
                    title="Careers, Job Openings & Applications"
                    subtitle="Post job openings, review candidate applications & CVs, and customize Career page content."
                    liveHref="/career"
                    targets={[
                        {
                            label: 'Careers Page',
                            url: '/career',
                            note: 'Open jobs, application form & page SEO',
                        },
                    ]}
                    saving={tab === 'settings' ? savingPage : undefined}
                    onSave={
                        tab === 'settings'
                            ? () =>
                                  saveCmsPageContent(
                                      'career',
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
                            id: 'jobs',
                            label: 'Job Openings',
                            badge: jobs.length,
                        },
                        {
                            id: 'applications',
                            label: 'Candidate Applications',
                            badge: applications.length,
                        },
                        { id: 'settings', label: 'Page Content, Perks & SEO' },
                    ]}
                />

                {tab === 'jobs' && (
                    <>
                        <CmsCard
                            title={
                                editId
                                    ? `Editing Job Opening #${editId}`
                                    : 'Post New Job Opening'
                            }
                        >
                            <form onSubmit={submitJob} className="space-y-4">
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <CmsField label="Job Title *">
                                        <input
                                            type="text"
                                            required
                                            placeholder="e.g. Senior Laravel Developer"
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
                                    <CmsField label="Department *">
                                        <input
                                            type="text"
                                            required
                                            placeholder="Engineering, Design, Product..."
                                            className={cmsInputClass}
                                            value={data.department}
                                            onChange={(e) =>
                                                setData(
                                                    'department',
                                                    e.target.value,
                                                )
                                            }
                                        />
                                    </CmsField>
                                </div>

                                <div className="grid gap-4 sm:grid-cols-4">
                                    <CmsField label="Location *">
                                        <input
                                            type="text"
                                            required
                                            placeholder="Remote / Dhaka"
                                            className={cmsInputClass}
                                            value={data.location}
                                            onChange={(e) =>
                                                setData(
                                                    'location',
                                                    e.target.value,
                                                )
                                            }
                                        />
                                    </CmsField>
                                    <CmsField label="Employment Type *">
                                        <input
                                            type="text"
                                            required
                                            placeholder="Full-time / Contract"
                                            className={cmsInputClass}
                                            value={data.type}
                                            onChange={(e) =>
                                                setData('type', e.target.value)
                                            }
                                        />
                                    </CmsField>
                                    <CmsField label="Experience">
                                        <input
                                            type="text"
                                            placeholder="2–4 years"
                                            className={cmsInputClass}
                                            value={data.experience}
                                            onChange={(e) =>
                                                setData(
                                                    'experience',
                                                    e.target.value,
                                                )
                                            }
                                        />
                                    </CmsField>
                                    <CmsField label="Requisition Code">
                                        <input
                                            type="text"
                                            placeholder="REQ-109"
                                            className={cmsInputClass}
                                            value={data.req_code}
                                            onChange={(e) =>
                                                setData(
                                                    'req_code',
                                                    e.target.value,
                                                )
                                            }
                                        />
                                    </CmsField>
                                </div>

                                <CmsField label="Role Description *">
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

                                <div className="grid gap-4 sm:grid-cols-[1fr_140px]">
                                    <CmsField label="Required Skills (comma-separated)">
                                        <input
                                            type="text"
                                            placeholder="Laravel, React, TypeScript, MySQL"
                                            className={cmsInputClass}
                                            value={data.skills}
                                            onChange={(e) =>
                                                setData(
                                                    'skills',
                                                    e.target.value,
                                                )
                                            }
                                        />
                                    </CmsField>
                                    <CmsField label="Sort Order">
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
                                    Active (Accepting applications on website)
                                </label>

                                <div className="flex items-center gap-3 pt-2">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="inline-flex items-center gap-2 rounded-xl bg-[#004DEB] px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#0038B8]"
                                    >
                                        <Plus className="h-4 w-4" />
                                        {processing
                                            ? 'Saving...'
                                            : editId
                                              ? 'Update Job Opening'
                                              : 'Publish Job Opening'}
                                    </button>
                                    {editId && (
                                        <button
                                            type="button"
                                            onClick={clearJobForm}
                                            className="rounded-xl border border-[#DCE4F0] bg-white px-5 py-2.5 text-sm font-semibold text-[#64748B]"
                                        >
                                            Cancel
                                        </button>
                                    )}
                                </div>
                            </form>
                        </CmsCard>

                        <CmsCard title={`All Job Postings (${jobs.length})`}>
                            <div className="space-y-3">
                                {jobs.map((j) => (
                                    <div
                                        key={j.id}
                                        className="flex flex-col justify-between gap-4 rounded-xl border border-[#DCE4F0] bg-[#F8FAFC] p-4 sm:flex-row sm:items-center"
                                    >
                                        <div>
                                            <div className="flex flex-wrap items-center gap-2">
                                                <span className="rounded-full bg-[#EAF2FF] px-2.5 py-0.5 text-xs font-bold text-[#004DEB]">
                                                    {j.department}
                                                </span>
                                                <span
                                                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                                                        j.is_active
                                                            ? 'bg-emerald-100 text-emerald-700'
                                                            : 'bg-slate-200 text-slate-600'
                                                    }`}
                                                >
                                                    {j.is_active
                                                        ? 'Active'
                                                        : 'Closed'}
                                                </span>
                                                <span className="text-xs text-[#64748B]">
                                                    {j.location} • {j.type}
                                                </span>
                                            </div>
                                            <h3 className="mt-1 text-base font-bold text-[#0F172A]">
                                                {j.title}
                                            </h3>
                                            <p className="mt-1 text-xs text-[#64748B] line-clamp-1">
                                                {j.description}
                                            </p>
                                        </div>

                                        <div className="flex shrink-0 items-center gap-2">
                                            <button
                                                type="button"
                                                onClick={() => startEditJob(j)}
                                                className="inline-flex items-center gap-1 rounded-lg bg-[#EAF2FF] px-3 py-1.5 text-xs font-bold text-[#004DEB]"
                                            >
                                                <Edit3 className="h-3.5 w-3.5" />{' '}
                                                Edit
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    confirm(
                                                        `Delete "${j.title}"?`,
                                                    ) &&
                                                    router.delete(
                                                        `/dashboard/careers/jobs/${j.id}`,
                                                        {
                                                            preserveScroll: true,
                                                            onSuccess: () =>
                                                                toast.success(
                                                                    'Job deleted',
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
                        </CmsCard>
                    </>
                )}

                {tab === 'applications' && (
                    <CmsCard
                        title={`Received Job Applications (${applications.length})`}
                        description="Review candidate details, portfolios, uploaded CVs, and update status."
                    >
                        {applications.length === 0 ? (
                            <p className="py-10 text-center text-sm text-[#64748B]">
                                No job applications submitted yet.
                            </p>
                        ) : (
                            <div className="space-y-4">
                                {applications.map((app) => (
                                    <div
                                        key={app.id}
                                        className="rounded-2xl border border-[#DCE4F0] bg-[#F8FAFC] p-5 space-y-3"
                                    >
                                        <div className="flex flex-wrap items-start justify-between gap-3">
                                            <div>
                                                <span className="inline-block rounded-full bg-[#EAF2FF] px-3 py-0.5 text-xs font-bold text-[#004DEB]">
                                                    {app.job_title}
                                                </span>
                                                <h3 className="mt-1 text-lg font-bold text-[#0F172A]">
                                                    {app.name}
                                                </h3>
                                                <div className="mt-0.5 flex flex-wrap gap-4 text-xs text-[#64748B]">
                                                    <a
                                                        href={`mailto:${app.email}`}
                                                        className="font-semibold text-[#004DEB] hover:underline"
                                                    >
                                                        {app.email}
                                                    </a>
                                                    {app.phone && (
                                                        <span>{app.phone}</span>
                                                    )}
                                                    <span>
                                                        Applied:{' '}
                                                        {new Date(
                                                            app.created_at,
                                                        ).toLocaleDateString()}
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-2">
                                                <select
                                                    value={app.status || 'new'}
                                                    onChange={(e) =>
                                                        router.put(
                                                            `/dashboard/careers/applications/${app.id}/status`,
                                                            {
                                                                status: e.target
                                                                    .value,
                                                            },
                                                            {
                                                                preserveScroll: true,
                                                                onSuccess: () =>
                                                                    toast.success(
                                                                        'Status updated',
                                                                    ),
                                                            },
                                                        )
                                                    }
                                                    className="rounded-xl border border-[#DCE4F0] bg-white px-3 py-1.5 text-xs font-bold text-[#0F172A]"
                                                >
                                                    <option value="new">
                                                        New
                                                    </option>
                                                    <option value="reviewed">
                                                        Reviewed
                                                    </option>
                                                    <option value="shortlisted">
                                                        Shortlisted
                                                    </option>
                                                    <option value="rejected">
                                                        Rejected
                                                    </option>
                                                </select>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        confirm(
                                                            'Delete this application?',
                                                        ) &&
                                                        router.delete(
                                                            `/dashboard/careers/applications/${app.id}`,
                                                            {
                                                                preserveScroll: true,
                                                                onSuccess: () =>
                                                                    toast.success(
                                                                        'Application deleted',
                                                                    ),
                                                            },
                                                        )
                                                    }
                                                    className="rounded-xl border border-red-200 bg-red-50 p-2 text-red-600"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </div>

                                        <div className="flex flex-wrap gap-3">
                                            {app.portfolio && (
                                                <a
                                                    href={
                                                        app.portfolio.startsWith(
                                                            'http',
                                                        )
                                                            ? app.portfolio
                                                            : `https://${app.portfolio}`
                                                    }
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE4F0] bg-white px-3.5 py-1.5 text-xs font-bold text-[#004DEB] hover:border-[#004DEB]"
                                                >
                                                    <ExternalLink className="h-3.5 w-3.5" />
                                                    Portfolio / GitHub
                                                </a>
                                            )}
                                            {app.resume_url && (
                                                <a
                                                    href={app.resume_url}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#004DEB] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#0038B8]"
                                                >
                                                    <FileText className="h-3.5 w-3.5" />
                                                    Open CV / Resume
                                                </a>
                                            )}
                                        </div>

                                        {app.message && (
                                            <div className="rounded-xl border border-[#DCE4F0] bg-white p-3.5 text-xs leading-relaxed text-[#334155] whitespace-pre-wrap">
                                                {app.message}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </CmsCard>
                )}

                {tab === 'settings' && (
                    <>
                        <CmsCard title="Career Hero & Perks">
                            <div className="grid gap-4 sm:grid-cols-3">
                                <CmsField label="Hero Badge">
                                    <input
                                        type="text"
                                        className={cmsInputClass}
                                        value={pageForm.hero_badge || ''}
                                        onChange={(e) =>
                                            setPageForm({
                                                ...pageForm,
                                                hero_badge: e.target.value,
                                            })
                                        }
                                    />
                                </CmsField>
                                <CmsField label="Heading Line 1">
                                    <input
                                        type="text"
                                        className={cmsInputClass}
                                        value={
                                            pageForm.hero_heading_line1 || ''
                                        }
                                        onChange={(e) =>
                                            setPageForm({
                                                ...pageForm,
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
                                        value={
                                            pageForm.hero_heading_gradient || ''
                                        }
                                        onChange={(e) =>
                                            setPageForm({
                                                ...pageForm,
                                                hero_heading_gradient:
                                                    e.target.value,
                                            })
                                        }
                                    />
                                </CmsField>
                            </div>

                            <CmsField label="Hero Description">
                                <textarea
                                    rows={2}
                                    className={cmsInputClass}
                                    value={pageForm.hero_description || ''}
                                    onChange={(e) =>
                                        setPageForm({
                                            ...pageForm,
                                            hero_description: e.target.value,
                                        })
                                    }
                                />
                            </CmsField>

                            <CmsField label="Hero CTA Button Text">
                                <input
                                    type="text"
                                    className={cmsInputClass}
                                    value={pageForm.hero_button_text || ''}
                                    onChange={(e) =>
                                        setPageForm({
                                            ...pageForm,
                                            hero_button_text: e.target.value,
                                        })
                                    }
                                />
                            </CmsField>

                            <div className="space-y-2 pt-3 border-t border-[#DCE4F0]">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                                        Culture Perks Cards
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setPageForm({
                                                ...pageForm,
                                                perks: [
                                                    ...pageForm.perks,
                                                    {
                                                        title: 'New Perk',
                                                        desc: 'Description',
                                                    },
                                                ],
                                            })
                                        }
                                        className="text-xs font-bold text-[#004DEB]"
                                    >
                                        + Add Perk
                                    </button>
                                </div>
                                {pageForm.perks.map((p: any, idx: number) => (
                                    <div
                                        key={idx}
                                        className="grid gap-2 sm:grid-cols-[220px_1fr_auto]"
                                    >
                                        <input
                                            type="text"
                                            placeholder="Title"
                                            className={cmsInputClass}
                                            value={p.title || ''}
                                            onChange={(e) => {
                                                const next = [
                                                    ...pageForm.perks,
                                                ];
                                                next[idx] = {
                                                    ...next[idx],
                                                    title: e.target.value,
                                                };
                                                setPageForm({
                                                    ...pageForm,
                                                    perks: next,
                                                });
                                            }}
                                        />
                                        <input
                                            type="text"
                                            placeholder="Description"
                                            className={cmsInputClass}
                                            value={p.desc || ''}
                                            onChange={(e) => {
                                                const next = [
                                                    ...pageForm.perks,
                                                ];
                                                next[idx] = {
                                                    ...next[idx],
                                                    desc: e.target.value,
                                                };
                                                setPageForm({
                                                    ...pageForm,
                                                    perks: next,
                                                });
                                            }}
                                        />
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setPageForm({
                                                    ...pageForm,
                                                    perks: pageForm.perks.filter(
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
                                ))}
                            </div>
                        </CmsCard>

                        <CmsCard title="Openings, Application Section & SEO">
                            <div className="grid gap-4 sm:grid-cols-3">
                                <CmsField label="Openings Badge">
                                    <input
                                        type="text"
                                        className={cmsInputClass}
                                        value={pageForm.openings_badge || ''}
                                        onChange={(e) =>
                                            setPageForm({
                                                ...pageForm,
                                                openings_badge: e.target.value,
                                            })
                                        }
                                    />
                                </CmsField>
                                <CmsField label="Openings Heading">
                                    <input
                                        type="text"
                                        className={cmsInputClass}
                                        value={pageForm.openings_heading || ''}
                                        onChange={(e) =>
                                            setPageForm({
                                                ...pageForm,
                                                openings_heading:
                                                    e.target.value,
                                            })
                                        }
                                    />
                                </CmsField>
                                <CmsField label="Application Heading">
                                    <input
                                        type="text"
                                        className={cmsInputClass}
                                        value={pageForm.apply_heading || ''}
                                        onChange={(e) =>
                                            setPageForm({
                                                ...pageForm,
                                                apply_heading: e.target.value,
                                            })
                                        }
                                    />
                                </CmsField>
                            </div>

                            <CmsField label="Application Checklist Highlights (one per line)">
                                <textarea
                                    rows={3}
                                    className={cmsInputClass}
                                    value={(
                                        pageForm.apply_highlights || []
                                    ).join('\n')}
                                    onChange={(e) =>
                                        setPageForm({
                                            ...pageForm,
                                            apply_highlights: e.target.value
                                                .split('\n')
                                                .filter(
                                                    (s) => s.trim().length > 0,
                                                ),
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
                                    rows={2}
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
                    </>
                )}
            </div>
        </>
    );
}
