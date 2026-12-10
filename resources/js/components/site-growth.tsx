import React from 'react';
import { DynamicCmsIcon } from '@/lib/cms-icons';
import { resolveImageUrl } from '@/lib/image-url';

export interface GrowthCapability {
    title: string;
    description: string;
    icon?: string;
}

export interface GrowthImage {
    url: string;
    alt?: string;
}

export interface SiteGrowthData {
    heading?: string;
    capabilities?: GrowthCapability[];
    images?: GrowthImage[];
}

const DEFAULT_CAPABILITIES: GrowthCapability[] = [
    {
        title: 'Staff Augmentation',
        description:
            'Instantly scale your team with vetted AI/cloud experts. Pay only for the talent you need, when you need it.',
        icon: 'Heart',
    },
    {
        title: 'Managed Services',
        description:
            'End-to-end support for your applications, infrastructure, and digital platforms—so you can shift focus from maintenance to innovation.',
        icon: 'Users',
    },
    {
        title: 'MVP Development',
        description:
            'Launch market-ready MVPs in 8-12 weeks. AI-accelerated builds with 40% faster iteration cycles.',
        icon: 'LayoutGrid',
    },
    {
        title: 'Technology Consulting',
        description:
            'Cut tech waste by 30% with our strategic audits. Align tools with business goals for maximum ROI.',
        icon: 'Cpu',
    },
    {
        title: 'Digital Transformation',
        description:
            'Modernize legacy systems with AI-driven automation. Achieve 50% operational efficiency gains.',
        icon: 'Code',
    },
];

const DEFAULT_IMAGES: GrowthImage[] = [
    {
        url: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800',
        alt: 'Tech Team Collaborating on Software Project',
    },
    {
        url: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800',
        alt: 'Software Engineering and MVP Development',
    },
    {
        url: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&q=80&w=800',
        alt: 'Remote Software Engineering Presentation',
    },
    {
        url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800',
        alt: 'Technology Consulting Strategy Meeting',
    },
];

const SiteGrowth = ({ data }: { data?: SiteGrowthData }) => {
    const heading =
        data?.heading ?? 'Drive Growth with Our Core Capabilities';
    const capabilities =
        data?.capabilities ?? DEFAULT_CAPABILITIES;
    const images = data?.images ?? DEFAULT_IMAGES;

    // Interleave capabilities and images cleanly in the grid (Cap, Img, Cap, Img...)
    const cells: Array<
        | { kind: 'cap'; item: GrowthCapability }
        | { kind: 'img'; item: GrowthImage }
    > = [];

    const maxLen = Math.max(capabilities.length, images.length);
    for (let i = 0; i < maxLen; i++) {
        if (i < capabilities.length) {
            cells.push({ kind: 'cap', item: capabilities[i] });
        }
        if (i < images.length) {
            cells.push({ kind: 'img', item: images[i] });
        }
    }

    return (
        <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto font-sans">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
                <h2 className="text-4xl md:text-5xl font-semibold text-slate-900 leading-tight max-w-lg">
                    {heading}
                </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                {cells.map((cell, idx) =>
                    cell.kind === 'cap' ? (
                        <div key={`cap-${idx}`} className="flex flex-col justify-center">
                            <div className="text-blue-500 mb-6">
                                <DynamicCmsIcon
                                    name={cell.item.icon}
                                    className="w-8 h-8"
                                />
                            </div>
                            <h3 className="text-2xl font-medium text-slate-900 mb-3">
                                {cell.item.title}
                            </h3>
                            <p className="text-slate-500 leading-relaxed text-sm">
                                {cell.item.description}
                            </p>
                        </div>
                    ) : (
                        <div
                            key={`img-${idx}`}
                            className="rounded-2xl overflow-hidden h-64 bg-slate-100"
                        >
                            {cell.item.url && (
                                <img
                                    src={resolveImageUrl(cell.item.url)}
                                    alt={cell.item.alt || 'Capability illustration'}
                                    referrerPolicy="no-referrer"
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover"
                                />
                            )}
                        </div>
                    ),
                )}
            </div>
        </section>
    );
};

export default SiteGrowth;
