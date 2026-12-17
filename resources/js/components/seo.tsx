import { Head } from '@inertiajs/react';

export interface SeoProps {
    title: string;
    description: string;
    canonical?: string;
    ogImage?: string;
    ogType?: 'website' | 'article';
    noindex?: boolean;
    schema?: Record<string, unknown> | Array<Record<string, unknown>>;
}

export default function Seo({
    title,
    description,
    canonical,
    ogImage = '/og-image.png',
    ogType = 'website',
    noindex = false,
    schema,
}: SeoProps) {
    const fullCanonical =
        typeof window !== 'undefined'
            ? canonical || window.location.href.split('?')[0]
            : canonical;

    const fullImageUrl =
        typeof window !== 'undefined' && ogImage && !ogImage.startsWith('http')
            ? `${window.location.origin}${ogImage.startsWith('/') ? '' : '/'}${ogImage}`
            : ogImage;

    return (
        <Head>
            <title>{title}</title>
            <meta head-key="description" name="description" content={description} />
            {fullCanonical && <link head-key="canonical" rel="canonical" href={fullCanonical} />}

            {noindex ? (
                <meta head-key="robots" name="robots" content="noindex, nofollow" />
            ) : (
                <meta
                    head-key="robots"
                    name="robots"
                    content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
                />
            )}

            {/* Open Graph */}
            <meta head-key="og:type" property="og:type" content={ogType} />
            <meta head-key="og:locale" property="og:locale" content="en_US" />
            <meta head-key="og:site_name" property="og:site_name" content="Codlexa" />
            <meta head-key="og:title" property="og:title" content={title} />
            <meta head-key="og:description" property="og:description" content={description} />
            {fullCanonical && <meta head-key="og:url" property="og:url" content={fullCanonical} />}
            {fullImageUrl && <meta head-key="og:image" property="og:image" content={fullImageUrl} />}
            <meta head-key="og:image:alt" property="og:image:alt" content={title} />
            <meta head-key="og:image:width" property="og:image:width" content="1200" />
            <meta head-key="og:image:height" property="og:image:height" content="630" />

            {/* Twitter Card */}
            <meta head-key="twitter:card" name="twitter:card" content="summary_large_image" />
            <meta head-key="twitter:title" name="twitter:title" content={title} />
            <meta head-key="twitter:description" name="twitter:description" content={description} />
            {fullImageUrl && <meta head-key="twitter:image" name="twitter:image" content={fullImageUrl} />}

            {/* JSON-LD Structured Data */}
            {schema && (
                <script head-key="ld-json" type="application/ld+json">
                    {JSON.stringify(schema)}
                </script>
            )}
        </Head>
    );
}
