import { Link } from '@inertiajs/react';
import { useEffect, useRef } from 'react';

export default function ServicesMorphBanner({
    heading,
    subtitle,
    ctaHref = '/contact-us',
}: {
    heading: string;
    subtitle: string;
    ctaHref?: string;
}) {
    const bannerRef = useRef<HTMLElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const banner = bannerRef.current;
        const canvas = canvasRef.current;
        if (!banner || !canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const still = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        ).matches;

        function sample(draw: (x: CanvasRenderingContext2D, S: number) => void) {
            const S = 420;
            const c = document.createElement('canvas');
            c.width = c.height = S;
            const x = c.getContext('2d')!;
            x.fillStyle = '#fff';
            draw(x, S);
            const data = x.getImageData(0, 0, S, S).data;
            const pts: [number, number][] = [];
            for (let j = 0; j < S; j += 7) {
                for (let i = 0; i < S; i += 7) {
                    if (data[(j * S + i) * 4 + 3] > 128) {
                        pts.push([i / S - 0.5, j / S - 0.5]);
                    }
                }
            }
            return pts;
        }

        const shapes = [
            sample((x, S) => {
                const p = new Path2D(
                    'M70 30 H370 V150 H300 V100 H140 V300 H300 V250 H370 V370 H70 Z',
                );
                const q = new Path2D(
                    'M150 110 H320 V205 H265 V160 H200 V250 H265 V215 H320 V300 H150 Z',
                );
                x.save();
                x.scale(S / 400, S / 400);
                x.fill(p);
                x.fill(q);
                x.restore();
            }),
            sample((x, S) => {
                x.beginPath();
                x.arc(S / 2, S / 2, S * 0.46, 0, 7);
                x.lineWidth = S * 0.055;
                x.strokeStyle = '#fff';
                x.stroke();
                const w = S * 0.17;
                const l = S * 0.56;
                x.fillRect(S / 2 - w / 2, S / 2 - l / 2, w, l);
                x.fillRect(S / 2 - l / 2, S / 2 - w / 2, l, w);
            }),
            sample((x, S) => {
                x.save();
                x.translate(S / 2, S / 2);
                x.rotate(-0.32);
                x.beginPath();
                x.roundRect(
                    -S * 0.42,
                    -S * 0.17,
                    S * 0.62,
                    S * 0.34,
                    S * 0.07,
                );
                x.fill();
                x.beginPath();
                x.moveTo(S * 0.2, -S * 0.12);
                x.lineTo(S * 0.46, -S * 0.24);
                x.lineTo(S * 0.46, S * 0.24);
                x.lineTo(S * 0.2, S * 0.12);
                x.fill();
                x.fillRect(-S * 0.3, S * 0.17, S * 0.09, S * 0.24);
                x.fillRect(-S * 0.42, S * 0.41, S * 0.34, S * 0.06);
                x.globalCompositeOperation = 'destination-out';
                x.beginPath();
                x.arc(S * 0.33, 0, S * 0.085, 0, 7);
                x.fill();
                x.restore();
            }),
            sample((x, S) => {
                x.font = `800 ${S * 0.52}px Manrope, Arial, sans-serif`;
                x.textAlign = 'center';
                x.textBaseline = 'middle';
                x.fillText('</>', S / 2, S / 2 + S * 0.02);
            }),
        ];

        const N = 1700;
        const parts = Array.from({ length: N }, () => ({
            x: Math.random(),
            y: Math.random(),
            vx: 0,
            vy: 0,
            tx: 0.72,
            ty: 0.5,
            r: 0.9 + Math.random() * 1.7,
            hue: Math.random() < 0.55 ? 217 : 199,
            li: 55 + Math.random() * 28,
            ph: Math.random() * 6.28,
        }));

        let W = 0;
        let H = 0;
        let DPR = 1;
        let curStage = 0;
        let stageStart = performance.now();
        const DUR = 4600;

        function getCenter() {
            const isStacked = window.innerWidth < 1024;
            return {
                cx: isStacked ? W * 0.5 : W * 0.73,
                cy: isStacked ? H * 0.71 : H * 0.52,
                size: isStacked
                    ? Math.min(W * 0.68, H * 0.42)
                    : Math.min(W * 0.44, H * 0.72),
            };
        }

        function assign(idx: number, snap = false) {
            const pts = shapes[idx];
            const { cx, cy, size } = getCenter();
            parts.forEach((p, i) => {
                const pt = pts[Math.floor((i / N) * pts.length)] || [0, 0];
                p.tx = cx + pt[0] * size;
                p.ty = cy + pt[1] * size;
                if (snap && p.x <= 1) {
                    p.x = cx + (Math.random() - 0.5) * size * 1.6;
                    p.y = cy + (Math.random() - 0.5) * size * 1.6;
                }
            });
        }

        function resize() {
            const r = banner!.getBoundingClientRect();
            DPR = Math.min(window.devicePixelRatio || 1, 2);
            W = canvas!.width = r.width * DPR;
            H = canvas!.height = r.height * DPR;
            assign(curStage, true);
        }

        function applyStage(idx: number) {
            curStage =
                ((idx % shapes.length) + shapes.length) % shapes.length;
            stageStart = performance.now();
            assign(curStage);
        }

        const mouse = { x: -9999, y: -9999 };
        const onMove = (e: PointerEvent) => {
            const r = banner.getBoundingClientRect();
            mouse.x = (e.clientX - r.left) * DPR;
            mouse.y = (e.clientY - r.top) * DPR;
        };
        const onLeave = () => {
            mouse.x = -9999;
            mouse.y = -9999;
        };
        const onClick = () => applyStage(curStage + 1);

        banner.addEventListener('pointermove', onMove);
        banner.addEventListener('pointerleave', onLeave);
        canvas.addEventListener('click', onClick);

        const ro = new ResizeObserver(resize);
        ro.observe(banner);
        resize();
        applyStage(0);

        let t = 0;
        let raf = 0;
        const frame = (now: number) => {
            raf = requestAnimationFrame(frame);
            t += 0.016;
            if (!still && now - stageStart > DUR) {
                applyStage(curStage + 1);
            }
            ctx.clearRect(0, 0, W, H);
            ctx.globalCompositeOperation = 'lighter';
            const R = 110 * DPR;
            for (const p of parts) {
                p.vx += (p.tx - p.x) * 0.045;
                p.vy += (p.ty - p.y) * 0.045;
                const dx = p.x - mouse.x;
                const dy = p.y - mouse.y;
                const d2 = dx * dx + dy * dy;
                if (d2 < R * R && d2 > 1) {
                    const d = Math.sqrt(d2);
                    const f = (1 - d / R) * 3.2 * DPR;
                    p.vx += (dx / d) * f;
                    p.vy += (dy / d) * f;
                }
                p.vx *= 0.82;
                p.vy *= 0.82;
                p.x += p.vx;
                p.y += p.vy;
                const tw = 0.72 + 0.28 * Math.sin(t * 2.2 + p.ph);
                ctx.fillStyle = `hsla(${p.hue} 100% ${p.li}% / ${tw})`;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r * DPR, 0, 7);
                ctx.fill();
            }
            const { cx, cy } = getCenter();
            const g = ctx.createRadialGradient(
                cx,
                cy,
                0,
                cx,
                cy,
                Math.min(W, H) * 0.38,
            );
            g.addColorStop(0, 'rgba(0,160,255,.16)');
            g.addColorStop(1, 'rgba(0,160,255,0)');
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, W, H);
        };
        raf = requestAnimationFrame(frame);

        return () => {
            cancelAnimationFrame(raf);
            ro.disconnect();
            banner.removeEventListener('pointermove', onMove);
            banner.removeEventListener('pointerleave', onLeave);
            canvas.removeEventListener('click', onClick);
        };
    }, []);

    return (
        <section
            ref={bannerRef}
            className="sv-morph-banner relative w-full min-h-[100svh] overflow-hidden text-white pt-24 pb-10 flex items-center"
            aria-label="Codlexa Services"
        >
            <style>{morphCss}</style>

            <canvas
                ref={canvasRef}
                id="sv-stage"
                title="Move through it • Click to morph"
                className="absolute inset-0 w-full h-full z-[2] cursor-pointer"
            />

            <div className="relative z-[5] mx-auto w-full max-w-7xl px-4 sm:px-6 pointer-events-none">
                <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
                    {/* Left Copy */}
                    <div className="lg:col-span-6 space-y-5">
                        <div className="flex items-center gap-3 text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase text-[#7dd8ff]">
                            <span className="h-[2px] w-7 sm:w-8 bg-gradient-to-r from-[#004DEB] to-[#00D0F4]" />
                            Code + Logic + Excellence + AI
                        </div>

                        <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12] text-white">
                            {heading}
                        </h1>

                        <p className="text-sm sm:text-base text-[#cbd5e1] max-w-xl leading-relaxed">
                            {subtitle}
                        </p>

                        <div className="flex flex-wrap gap-3 pt-2 pointer-events-auto">
                            <Link
                                href={ctaHref}
                                className="rounded-full bg-gradient-to-r from-[#004DEB] to-[#00D0F4] px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-white shadow-[0_0_24px_rgba(0,208,244,0.45)] transition hover:-translate-y-0.5 hover:shadow-[0_0_32px_rgba(0,208,244,0.75)]"
                            >
                                Get a Free Consultation
                            </Link>
                            <Link
                                href="/products"
                                className="rounded-full border border-[#00D0F4]/60 bg-[#00286e]/35 px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-[#cfeaff] transition hover:bg-[#004DEB]/45"
                            >
                                See Our Products
                            </Link>
                        </div>
                    </div>

                    {/* Right side reserved for interactive particle morph canvas */}
                    <div className="lg:col-span-6 h-[240px] sm:h-[320px] lg:h-[440px]" />
                </div>
            </div>
        </section>
    );
}

const morphCss = `
.sv-morph-banner {
  background:
    radial-gradient(50% 80% at 72% 50%, rgba(1,77,236,.34), transparent 65%),
    radial-gradient(35% 55% at 95% 5%, rgba(0,208,244,.14), transparent 60%),
    linear-gradient(115deg, #020617, #031033 55%, #020a24);
}
.sv-morph-banner::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: .45;
  background:
    linear-gradient(rgba(0,208,244,.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0,208,244,.06) 1px, transparent 1px);
  background-size: 48px 48px;
  mask-image: radial-gradient(75% 90% at 68% 50%, #000 25%, transparent 92%);
  pointer-events: none;
}
@media (prefers-reduced-motion: reduce) { .sv-morph-banner * { animation: none !important; } }
`;
