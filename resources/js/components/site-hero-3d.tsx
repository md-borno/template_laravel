import { useEffect, useRef } from 'react';
import '../../css/hero-3d.css';
import heroMarkup from './hero-3d/hero.html?raw';

declare global {
    interface Window {
        THREE?: unknown;
        CodlexaHero3D?: (root: HTMLElement) => () => void;
    }
}

const scriptCache = new Map<string, Promise<void>>();

function loadScript(src: string): Promise<void> {
    const cached = scriptCache.get(src);
    if (cached) return cached;

    const promise = new Promise<void>((resolve, reject) => {
        const el = document.createElement('script');
        el.src = src;
        el.async = false;
        el.onload = () => resolve();
        el.onerror = () => {
            scriptCache.delete(src);
            reject(new Error(`Failed to load ${src}`));
        };
        document.head.appendChild(el);
    });

    scriptCache.set(src, promise);
    return promise;
}

const FONT_HREF =
    'https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700&display=swap';

/**
 * Codlexa 3D hero banner (banner-v3) — markup, CSS and scripts are the
 * original design, mounted as-is.
 */
export default function SiteHero3D() {
    const rootRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!document.querySelector(`link[href="${FONT_HREF}"]`)) {
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = FONT_HREF;
            document.head.appendChild(link);
        }

        let cancelled = false;
        let dispose: (() => void) | undefined;

        (async () => {
            await loadScript('/banner/three.min.js');
            await loadScript('/banner/orbit-controls.js');
            await loadScript('/banner/hero-3d.js?v=2');

            if (cancelled || !rootRef.current || !window.CodlexaHero3D) return;
            dispose = window.CodlexaHero3D(rootRef.current);
        })().catch((err) => console.error(err));

        return () => {
            cancelled = true;
            dispose?.();
        };
    }, []);

    return (
        <div
            ref={rootRef}
            className="hero3d-stage"
            dangerouslySetInnerHTML={{ __html: heroMarkup }}
        />
    );
}
