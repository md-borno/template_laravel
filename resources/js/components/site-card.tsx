import { Link } from '@inertiajs/react';
import { useEffect, useRef } from 'react';
import { resolveImageUrl } from '@/lib/image-url';

export type IndustryCard = {
    title: string;
    description: string;
    link_text?: string;
    linkText?: string;
    link_url?: string;
    image: string;
};

export interface SiteIndustriesData {
    heading_line1?: string;
    heading_highlight?: string;
    cards?: IndustryCard[];
}

const DEFAULT_CARDS: IndustryCard[] = [
    {
        title: 'Healthcare',
        description:
            'Doctors, clinics, diagnostic centres and small hospitals—replacing paper serials and registers with Codlexa Doctor.',
        link_text: 'Explore Solutions',
        link_url: '/portfolio',
        image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=600',
    },
    {
        title: 'Security & Surveillance',
        description:
            'Multi-branch CCTV businesses monitoring 10–100+ cameras across locations on one screen with Camview.',
        link_text: 'Explore Solutions',
        link_url: '/portfolio',
        image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=600',
    },
    {
        title: 'Retail & Showrooms',
        description:
            'Chains with multiple locations needing unified billing, branch visibility, staff presence and customer tracking.',
        link_text: 'Explore Services',
        link_url: '/services',
        image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=600',
    },
    {
        title: 'Manufacturing & Garments',
        description:
            'Factories, warehouses and production units needing operational dashboards, attendance and multi-site oversight.',
        link_text: 'Explore Services',
        link_url: '/services',
        image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=600',
    },
    {
        title: 'Education',
        description:
            'Schools, colleges and training institutes digitising admissions, student records, notifications and campus visibility.',
        link_text: 'Explore Services',
        link_url: '/services',
        image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=600',
    },
    {
        title: 'Real Estate & Housing',
        description:
            'Housing societies and property managers automating billing, visitor logs, maintenance requests and alerts.',
        link_text: 'Explore Services',
        link_url: '/services',
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600',
    },
    {
        title: 'Agriculture & Gardening',
        description:
            'Nurseries, plant sellers and home-gardening brands connecting with urban gardeners through Balcony Garden.',
        link_text: 'Explore Solutions',
        link_url: '/portfolio',
        image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80&w=600',
    },
    {
        title: 'E-commerce & SMEs',
        description:
            'Growing businesses needing custom web applications, admin dashboards, online ordering and workflow automation.',
        link_text: 'Explore Services',
        link_url: '/services',
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=600',
    },
];

const SETS = 6;
const SPEED = 40;
const RESUME_AFTER = 1500;

export default function SiteCard({ data }: { data?: SiteIndustriesData }) {
    const headingLine1 = data?.heading_line1 ?? 'Industries We Serve';
    const headingHighlight = data?.heading_highlight ?? 'with Practical Systems';
    const rawCards =
        Array.isArray(data?.cards) && data!.cards.length > 0
            ? data!.cards
            : DEFAULT_CARDS;

    // Ensure at least 3 items in a set so infinite loop pitch calculation works smoothly
    const cards =
        rawCards.length >= 3
            ? rawCards
            : [...rawCards, ...rawCards, ...rawCards];

    const trackRef = useRef<HTMLDivElement>(null);
    const nodes = useRef<(HTMLElement | null)[]>([]);
    const hover = useRef(false);
    const drag = useRef({ on: false, x: 0, left: 0 });
    const holdUntil = useRef(0);

    useEffect(() => {
        const el = trackRef.current;
        if (!el || cards.length === 0) return;
        const n = cards.length;
        const startCard = Math.min(2, n - 1);
        const reduce = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        ).matches;

        let lefts: number[] = [];
        let cardW = 0;
        let pitch = 1;
        let loop = 1;
        let pos = 0;
        let last = performance.now();
        let raf = 0;

        const measure = () => {
            const list = nodes.current.slice(0, n * SETS).filter(Boolean) as HTMLElement[];
            if (list.length <= n) return;
            lefts = list.map((c) => c.offsetLeft);
            cardW = list[0].offsetWidth;
            pitch = Math.max(1, lefts[1] - lefts[0]);
            loop = Math.max(1, lefts[n] - lefts[0]);
        };

        const style = () => {
            if (!lefts.length) return;
            const vc = el.scrollLeft + el.clientWidth / 2;
            nodes.current.forEach((node, i) => {
                if (!node || lefts[i] === undefined) return;
                const d = Math.abs(lefts[i] + cardW / 2 - vc) / pitch;
                const s =
                    1 -
                    0.2 * Math.min(d, 1) -
                    0.18 * Math.min(Math.max(d - 1, 0), 1);
                node.style.transform = `scale(${s.toFixed(3)})`;
                node.style.zIndex = String(100 - Math.round(d * 10));
            });
        };

        const wrap = (v: number) => {
            const lo = loop * 2;
            const span = loop * 2;
            return lo + ((((v - lo) % span) + span) % span);
        };

        const tick = (now: number) => {
            const dt = Math.min((now - last) / 1000, 0.1);
            last = now;
            const idle = !drag.current.on && now > holdUntil.current;
            if (!reduce && idle && !hover.current) {
                pos = wrap(pos + SPEED * dt);
                el.scrollLeft = pos;
            } else {
                if (idle) {
                    const w = wrap(el.scrollLeft);
                    if (Math.abs(w - el.scrollLeft) > 1) el.scrollLeft = w;
                }
                pos = el.scrollLeft;
            }
            style();
            raf = requestAnimationFrame(tick);
        };

        measure();
        if (lefts[n * 3 + startCard] !== undefined) {
            pos = wrap(lefts[n * 3 + startCard] + cardW / 2 - el.clientWidth / 2);
            el.scrollLeft = pos;
        }
        style();

        el.addEventListener('scroll', style, { passive: true });

        const ro = new ResizeObserver(() => {
            const frac = (el.scrollLeft / loop) % 1;
            measure();
            pos = wrap(loop * 3 + frac * loop);
            el.scrollLeft = pos;
            style();
        });
        ro.observe(el);
        raf = requestAnimationFrame(tick);
        return () => {
            cancelAnimationFrame(raf);
            el.removeEventListener('scroll', style);
            ro.disconnect();
        };
    }, [cards.length]);

    const hold = () => (holdUntil.current = performance.now() + RESUME_AFTER);

    const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
        if (e.pointerType !== 'mouse') return;
        const el = trackRef.current!;
        drag.current = { on: true, x: e.clientX, left: el.scrollLeft };
        el.setPointerCapture(e.pointerId);
        el.classList.add('pc-dragging');
    };
    const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (drag.current.on)
            trackRef.current!.scrollLeft =
                drag.current.left - (e.clientX - drag.current.x);
    };
    const endDrag = () => {
        if (!drag.current.on) return;
        drag.current.on = false;
        trackRef.current?.classList.remove('pc-dragging');
        hold();
    };

    nodes.current = [];
    let k = 0;
    return (
        <section className="pc-section" aria-label={headingLine1}>
            <style>{css}</style>

            <div className="pc-header">
                <h2>
                    {headingLine1} <br />
                    <span>{headingHighlight}</span>
                </h2>
            </div>

            <div
                ref={trackRef}
                className="pc-track"
                onPointerEnter={(e) =>
                    e.pointerType === 'mouse' && (hover.current = true)
                }
                onPointerLeave={() => (hover.current = false)}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
                onWheel={hold}
                onTouchStart={hold}
                onTouchEnd={hold}
            >
                {Array.from({ length: SETS }).flatMap((_, set) =>
                    cards.map((c, i) => {
                        const idx = k++;
                        const linkLabel = c.link_text ?? c.linkText;
                        return (
                            <article
                                key={`${set}-${i}`}
                                ref={(node) => {
                                    nodes.current[idx] = node;
                                }}
                                className="pc-card"
                                aria-hidden={set !== 0}
                            >
                                <div className="pc-img">
                                    {c.image ? (
                                        <img
                                            src={resolveImageUrl(c.image)}
                                            alt={`${c.title} industry solutions`}
                                            referrerPolicy="no-referrer"
                                            loading="lazy"
                                            decoding="async"
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#004DEB] via-[#007FF5] to-[#00D0F4] p-6 text-center text-white">
                                            <span className="text-lg font-extrabold tracking-tight">
                                                {c.title}
                                            </span>
                                        </div>
                                    )}
                                </div>
                                <div className="pc-info">
                                    <h3 className="pc-name">{c.title}</h3>
                                    <p className="pc-desc">{c.description}</p>
                                    {linkLabel && c.link_url && (
                                        <Link
                                            href={c.link_url}
                                            className="pc-link"
                                        >
                                            {linkLabel} <span>→</span>
                                        </Link>
                                    )}
                                </div>
                            </article>
                        );
                    }),
                )}
            </div>
        </section>
    );
}

const css = `
.pc-section { position: relative; z-index: 10; isolation: isolate; background: #F8FAFC; padding: clamp(48px, 6vw, 80px) 0; overflow: hidden; font-family: system-ui, -apple-system, sans-serif; }

.pc-header { text-align: center; margin-bottom: 24px; padding: 0 24px; }
.pc-header h2 { font-size: clamp(32px, 4vw, 48px); font-weight: 700; color: #0F172A; line-height: 1.2; margin: 0; }
.pc-header h2 span { color: #3B82F6; }

.pc-track { --w: clamp(235px, 36vw, 420px); display: flex; align-items: center; overflow-x: auto;
  padding: 40px 0 72px 0; scrollbar-width: none; cursor: grab; user-select: none; overscroll-behavior-x: contain; }
.pc-track::-webkit-scrollbar { display: none; }
.pc-track.pc-dragging { cursor: grabbing; }

.pc-card { flex: 0 0 var(--w); margin-left: calc(var(--w) * -.35); aspect-ratio: 387 / 520; display: flex; flex-direction: column;
  overflow: hidden; border-radius: 16px; background: #FFFFFF; color: #0F172A; border: 1px solid #DCE4F0; box-shadow: 0 16px 40px rgba(15,23,42,.08); will-change: transform; transition: box-shadow 0.3s ease; }
.pc-card:hover { box-shadow: 0 24px 48px rgba(15,23,42,.12); }

.pc-img { flex: 0 0 45%; position: relative; overflow: hidden; background-color: #E2E8F0; }
.pc-img img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.5s ease; }
.pc-card:hover .pc-img img { transform: scale(1.05); }

.pc-info { flex: 1; display: flex; flex-direction: column; padding: clamp(20px, 2.5vw, 32px); border-top: 1px solid #DCE4F0; min-width: 0; background: #FFFFFF; }

.pc-name { margin: 0; font-size: clamp(20px, 2.2vw, 26px); font-weight: 700; letter-spacing: -.02em; color: #0F172A; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.pc-desc { margin: 12px 0 0; font-size: clamp(14px, 1.1vw, 15px); color: #64748B; line-height: 1.6; display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; overflow: hidden; }
.pc-link { margin-top: auto; display: inline-flex; align-items: center; gap: 6px; color: #3B82F6; font-weight: 600; font-size: 15px; text-decoration: none; transition: color 0.2s ease; }
.pc-link:hover { color: #2563EB; }
.pc-link span { transition: transform 0.2s ease; }
.pc-link:hover span { transform: translateX(4px); }
`;
