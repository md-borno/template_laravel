import { Link, usePage } from '@inertiajs/react';
import { useEffect, useRef } from 'react';

const MAX_CURVE = 160;
const FILL = 1012;

export default function SiteFooter() {
    const { props } = usePage<{ siteSettings?: any }>();
    const footer = props.siteSettings?.footer ?? {};

    const brandName =
        footer.brand_name || props.siteSettings?.site_name || 'CODLEXA';
    const copyrightText = footer.copyright_text ?? 'All rights reserved.';
    const bottomLinks: { label: string; href: string }[] = Array.isArray(
        footer.bottom_links,
    )
        ? footer.bottom_links
        : [
              { label: 'FAQs', href: '/faqs' },
              { label: 'Privacy', href: '/privacy' },
              { label: 'Cookies', href: '/cookies' },
              { label: 'Terms', href: '/terms' },
              { label: 'Refunds', href: '/refund-policy' },
              { label: 'Disclaimer', href: '/disclaimer' },
          ];

    const footerRef = useRef<HTMLElement>(null);
    const svgRef = useRef<SVGSVGElement>(null);
    const arcRef = useRef<SVGPathElement>(null);
    const textRef = useRef<SVGTextElement>(null);
    const baseline = useRef(240);

    useEffect(() => {
        const el = footerRef.current;
        const svg = svgRef.current;
        const text = textRef.current;
        if (!el || !svg || !text) return;

        const reduced = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        ).matches;
        let frame = 0;

        const fit = () => {
            text.setAttribute('font-size', '100');
            const len = text.getComputedTextLength();
            if (!len) return;
            const fs = (100 * FILL) / len;
            text.setAttribute('font-size', String(fs));
            baseline.current = fs * 0.74;
            svg.setAttribute(
                'viewBox',
                `0 0 1000 ${baseline.current + fs * 0.04}`,
            );
        };

        const update = () => {
            frame = 0;
            const vh = window.innerHeight;
            const remaining =
                document.documentElement.scrollHeight - vh - window.scrollY;
            const span = Math.min(el.offsetHeight, vh);

            const p = reduced
                ? 1
                : 1 - Math.min(Math.max(remaining / span, 0), 1);
            const eased = p * p * (3 - 2 * p);
            const curve = MAX_CURVE * (1 - eased);

            el.style.borderRadius = `50% 50% 0 0 / ${curve}px ${curve}px 0 0`;

            const arc = arcRef.current;
            if (arc) {
                const width = svg.getBoundingClientRect().width || 1000;
                const rise = Math.min(curve * (1000 / width), 140);
                const b = baseline.current;
                arc.setAttribute(
                    'd',
                    `M 0 ${b} Q 500 ${b - 2 * rise} 1000 ${b}`,
                );
            }
        };

        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };

        fit();
        update();
        void document.fonts?.ready.then(() => {
            fit();
            update();
        });
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            if (frame) cancelAnimationFrame(frame);
        };
    }, [brandName]);

    return (
        <footer
            ref={footerRef}
            className="relative overflow-hidden bg-[#0F172A] text-[#CBD5E1] will-change-[border-radius]"
            style={{
                borderRadius: `50% 50% 0 0 / ${MAX_CURVE}px ${MAX_CURVE}px 0 0`,
            }}
        >
            <svg
                ref={svgRef}
                aria-hidden="true"
                viewBox="0 0 1000 260"
                className="block h-auto w-full overflow-visible select-none"
                style={{ marginTop: MAX_CURVE + 8 }}
            >
                <defs>
                    <path
                        ref={arcRef}
                        id="footer-name-arc"
                        d="M 0 240 Q 500 10 1000 240"
                        fill="none"
                    />
                </defs>
                <text
                    ref={textRef}
                    fill="currentColor"
                    fontSize="300"
                    fontWeight="800"
                    style={{ fontFamily: 'inherit', letterSpacing: '-0.03em' }}
                >
                    <textPath
                        href="#footer-name-arc"
                        startOffset="50%"
                        textAnchor="middle"
                    >
                        {brandName}
                    </textPath>
                </text>
            </svg>

            <div className="mx-auto max-w-[1400px] px-6 pb-6 sm:px-10">
                <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-[#334155] pt-5 text-sm text-[#CBD5E1] sm:flex-row">
                    <p>
                        © {new Date().getFullYear()} {brandName}. {copyrightText}
                    </p>
                    <div className="flex flex-wrap gap-6">
                        {bottomLinks.map((bl, idx) => (
                            <Link
                                key={`${bl.label}-${idx}`}
                                href={bl.href || '#'}
                                className="transition hover:text-[#00D0F4]"
                            >
                                {bl.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
