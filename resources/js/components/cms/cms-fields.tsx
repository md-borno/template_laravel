import { router } from '@inertiajs/react';
import {
    Check,
    ExternalLink,
    ImagePlus,
    Loader2,
    Save,
    Trash2,
} from 'lucide-react';
import React, { useState } from 'react';
import { toast } from 'sonner';
import { CMS_ICON_NAMES, DynamicCmsIcon } from '@/lib/cms-icons';
import { resolveImageUrl } from '@/lib/image-url';

function getXsrfToken(): string {
    const match = document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]+)/);
    return match ? decodeURIComponent(match[1]) : '';
}

export async function uploadCmsFile(
    file: File,
    folder = 'cms',
): Promise<string> {
    const fd = new FormData();
    fd.append('file', file);
    fd.append('folder', folder);

    const res = await fetch('/dashboard/media/upload', {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
            Accept: 'application/json',
            'X-XSRF-TOKEN': getXsrfToken(),
        },
        body: fd,
    });

    if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || 'Upload failed');
    }

    const json = await res.json();
    return json.url as string;
}

export function saveCmsPageContent(
    pageKey: string,
    content: any,
    onStateChange?: (saving: boolean) => void,
) {
    onStateChange?.(true);
    router.put(
        `/dashboard/page-content/${pageKey}`,
        { content },
        {
            preserveScroll: true,
            onSuccess: () => {
                toast.success('Changes saved and published live!');
            },
            onError: () => {
                toast.error('Failed to save changes. Please check your inputs.');
            },
            onFinish: () => {
                onStateChange?.(false);
            },
        },
    );
}

export interface CmsTarget {
    label: string;
    url: string;
    note?: string;
}

export function CmsTargetNotice({
    targets,
    description,
}: {
    targets: CmsTarget[];
    description?: string;
}) {
    if (!targets.length) return null;

    return (
        <div className="mb-5 flex flex-col gap-2 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF]/70 px-4 py-3 text-xs text-[#1E3A8A]">
            <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold uppercase tracking-wider text-[#004DEB]">
                    Target URL{targets.length > 1 ? 's' : ''}:
                </span>
                {targets.map((target) => (
                    <a
                        key={`${target.label}-${target.url}`}
                        href={target.url}
                        target="_blank"
                        rel="noreferrer"
                        title={target.note || `Open ${target.url}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#BFDBFE] bg-white px-2.5 py-1 font-semibold text-[#0F172A] transition hover:border-[#004DEB] hover:text-[#004DEB]"
                    >
                        <span>{target.label}</span>
                        <code className="rounded bg-[#F1F5F9] px-1.5 py-0.5 font-mono text-[11px] text-[#004DEB]">
                            {target.url}
                        </code>
                        <ExternalLink className="h-3 w-3 text-[#004DEB]" />
                    </a>
                ))}
            </div>
            {description && (
                <p className="text-[11px] text-[#334155]">{description}</p>
            )}
        </div>
    );
}

export function CmsPageHeader({
    title,
    subtitle,
    liveHref,
    targets,
    saving,
    onSave,
}: {
    title: string;
    subtitle: string;
    liveHref?: string;
    targets?: CmsTarget[];
    saving?: boolean;
    onSave?: () => void;
}) {
    const resolvedTargets: CmsTarget[] =
        targets && targets.length > 0
            ? targets
            : liveHref
              ? [{ label: 'Live Page', url: liveHref }]
              : [];

    return (
        <div className="mb-6 rounded-2xl border border-[#DCE4F0] bg-white p-6 shadow-xs">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-extrabold tracking-tight text-[#0F172A]">
                        {title}
                    </h1>
                    <p className="mt-1 text-sm text-[#64748B]">{subtitle}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                    {liveHref && (
                        <a
                            href={liveHref}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl border border-[#DCE4F0] bg-[#F8FAFC] px-4 py-2.5 text-xs font-bold text-[#0F172A] transition hover:border-[#00D0F4] hover:bg-[#EAF2FF]"
                        >
                            <span>View Live Page</span>
                            <ExternalLink className="h-3.5 w-3.5 text-[#004DEB]" />
                        </a>
                    )}
                    {onSave && (
                        <button
                            type="button"
                            onClick={onSave}
                            disabled={saving}
                            className="inline-flex items-center gap-2 rounded-xl bg-[#004DEB] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#0038B8] disabled:opacity-60"
                        >
                            {saving ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                <Save className="h-4 w-4" />
                            )}
                            <span>
                                {saving ? 'Saving...' : 'Save All Changes'}
                            </span>
                        </button>
                    )}
                </div>
            </div>

            {resolvedTargets.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#E2E8F0] pt-3.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                        Changes Apply To:
                    </span>
                    {resolvedTargets.map((target) => (
                        <a
                            key={`${target.label}-${target.url}`}
                            href={target.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE4F0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-semibold text-[#0F172A] transition hover:border-[#004DEB] hover:bg-[#EAF2FF]"
                        >
                            <span>{target.label}</span>
                            <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] font-bold text-[#004DEB]">
                                {target.url}
                            </code>
                            {target.note && (
                                <span className="text-[11px] font-normal text-[#64748B]">
                                    ({target.note})
                                </span>
                            )}
                            <ExternalLink className="h-3 w-3 text-[#004DEB]" />
                        </a>
                    ))}
                </div>
            )}
        </div>
    );
}

export function CmsTabs({
    tabs,
    active,
    onChange,
}: {
    tabs: { id: string; label: string; badge?: number }[];
    active: string;
    onChange: (id: string) => void;
}) {
    return (
        <div className="mb-6 flex flex-wrap gap-2 rounded-2xl border border-[#DCE4F0] bg-white p-2 shadow-xs">
            {tabs.map((t) => {
                const isActive = active === t.id;
                return (
                    <button
                        key={t.id}
                        type="button"
                        onClick={() => onChange(t.id)}
                        className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
                            isActive
                                ? 'bg-[#004DEB] text-white shadow-xs'
                                : 'text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                        }`}
                    >
                        <span>{t.label}</span>
                        {t.badge !== undefined && (
                            <span
                                className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                                    isActive
                                        ? 'bg-white/20 text-white'
                                        : 'bg-[#EAF2FF] text-[#004DEB]'
                                }`}
                            >
                                {t.badge}
                            </span>
                        )}
                    </button>
                );
            })}
        </div>
    );
}

export function CmsCard({
    title,
    description,
    action,
    children,
}: {
    title: string;
    description?: string;
    action?: React.ReactNode;
    children: React.ReactNode;
}) {
    return (
        <div className="mb-6 rounded-2xl border border-[#DCE4F0] bg-white p-6 shadow-xs">
            <div className="mb-5 flex flex-wrap items-start justify-between gap-3 border-b border-[#DCE4F0] pb-4">
                <div>
                    <h2 className="text-lg font-bold text-[#0F172A]">{title}</h2>
                    {description && (
                        <p className="mt-0.5 text-xs text-[#64748B]">
                            {description}
                        </p>
                    )}
                </div>
                {action}
            </div>
            <div className="space-y-4">{children}</div>
        </div>
    );
}

export function CmsField({
    label,
    hint,
    children,
}: {
    label: string;
    hint?: string;
    children: React.ReactNode;
}) {
    return (
        <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                {label}
            </label>
            {children}
            {hint && <p className="mt-1 text-xs text-[#64748B]">{hint}</p>}
        </div>
    );
}

export const cmsInputClass =
    'w-full rounded-xl border border-[#DCE4F0] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#004DEB] focus:outline-none focus:ring-2 focus:ring-[#004DEB]/20';

export function CmsImageInput({
    label,
    value,
    onChange,
    folder = 'cms',
    hint,
}: {
    label: string;
    value: string;
    onChange: (url: string) => void;
    folder?: string;
    hint?: string;
}) {
    const [uploading, setUploading] = useState(false);

    const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setUploading(true);
        try {
            const url = await uploadCmsFile(file, folder);
            onChange(url);
            toast.success('Image uploaded!');
        } catch (err: any) {
            toast.error(err?.message || 'Image upload failed');
        } finally {
            setUploading(false);
            e.target.value = '';
        }
    };

    return (
        <CmsField label={label} hint={hint}>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                {value ? (
                    <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl border border-[#DCE4F0] bg-[#F8FAFC]">
                        <img
                            src={resolveImageUrl(value)}
                            alt="Preview"
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover"
                        />
                    </div>
                ) : (
                    <div className="flex h-20 w-28 shrink-0 items-center justify-center rounded-xl border border-dashed border-[#DCE4F0] bg-[#F8FAFC] text-xs text-[#94A3B8]">
                        No Image
                    </div>
                )}

                <div className="flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                        <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#EAF2FF] px-3.5 py-2 text-xs font-bold text-[#004DEB] transition hover:bg-[#004DEB] hover:text-white">
                            {uploading ? (
                                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            ) : (
                                <ImagePlus className="h-3.5 w-3.5" />
                            )}
                            <span>
                                {uploading ? 'Uploading...' : 'Upload Image'}
                            </span>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleFile}
                                disabled={uploading}
                                className="hidden"
                            />
                        </label>

                        {value && (
                            <button
                                type="button"
                                onClick={() => onChange('')}
                                className="inline-flex items-center gap-1 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-100"
                            >
                                <Trash2 className="h-3.5 w-3.5" />
                                Clear
                            </button>
                        )}
                    </div>

                    <input
                        type="text"
                        value={value || ''}
                        onChange={(e) => onChange(e.target.value)}
                        placeholder="Or paste image URL (https://... or /icon/...)"
                        className={cmsInputClass}
                    />
                </div>
            </div>
        </CmsField>
    );
}

export function CmsIconSelect({
    label = 'Icon',
    value,
    onChange,
}: {
    label?: string;
    value?: string;
    onChange: (icon: string) => void;
}) {
    return (
        <CmsField label={label}>
            <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#004DEB] border border-[#DCE4F0]">
                    <DynamicCmsIcon name={value} className="h-5 w-5" />
                </div>
                <select
                    value={value || 'Code'}
                    onChange={(e) => onChange(e.target.value)}
                    className={cmsInputClass}
                >
                    {CMS_ICON_NAMES.map((name) => (
                        <option key={name} value={name}>
                            {name}
                        </option>
                    ))}
                </select>
            </div>
        </CmsField>
    );
}
