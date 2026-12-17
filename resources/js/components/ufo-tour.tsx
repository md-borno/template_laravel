import { useEffect, useRef } from 'react';

interface TourStop {
    id: string;
    label: string;
    note: string;
}

const TOUR_STOPS: TourStop[] = [
    { id: 'tour-hero', label: 'Welcome', note: 'AI for everyday life' },
    { id: 'tour-why', label: 'Why Codlexa', note: 'Replacing manual chaos' },
    { id: 'tour-services', label: '6 Core Services', note: 'Outcome-driven engineering' },
    { id: 'tour-products', label: 'Real Products', note: 'Doctor, Camview & Garden' },
    { id: 'tour-industries', label: '8 Industries', note: 'Built for real workflows' },
    { id: 'tour-stack', label: 'Tech Stack', note: 'Laravel, React & TypeScript' },
    { id: 'tour-story', label: 'Our Story', note: 'Founded 2025 in Dhaka' },
    { id: 'tour-process', label: '8-Step Process', note: 'Clear scope & milestones' },
    { id: 'tour-faq', label: 'FAQs & Start', note: 'Get a Free Consultation' },
];

function loadThreeScript(): Promise<void> {
    if (typeof window === 'undefined') return Promise.resolve();
    if ((window as unknown as { THREE?: unknown }).THREE) {
        return Promise.resolve();
    }
    const existing = document.querySelector<HTMLScriptElement>(
        'script[src="/banner/three.min.js"]',
    );
    if (existing) {
        return new Promise((resolve) => {
            existing.addEventListener('load', () => resolve(), { once: true });
            setTimeout(resolve, 300);
        });
    }
    return new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = '/banner/three.min.js';
        s.async = false;
        s.onload = () => resolve();
        s.onerror = () => reject(new Error('Failed to load three.min.js'));
        document.head.appendChild(s);
    });
}

export default function UfoTour() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const glowRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const glowEl = glowRef.current;
        if (!canvas) return;

        const calm = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        ).matches;

        let disposed = false;
        let raf = 0;
        let currentStop = -1;
        let currentStepKey = '';
        let cleanupThree: (() => void) | undefined;
        let ship: {
            boost: () => void;
            draw: (t: number, stopIdx: number) => void;
        } | null = null;

        let pointerActive = false;
        let lastPointerAt = 0;
        let mx = 0;
        let my = 0;

        const updatePointer = (clientX: number, clientY: number) => {
            mx = clientX;
            my = clientY;
            pointerActive = true;
            lastPointerAt = performance.now();
        };
        const onPointerDown = (e: PointerEvent) => {
            updatePointer(e.clientX, e.clientY);
        };
        const onPointerMove = (e: PointerEvent) => {
            updatePointer(e.clientX, e.clientY);
        };
        const onTouch = (e: TouchEvent) => {
            const touch = e.touches[0];
            if (touch) {
                updatePointer(touch.clientX, touch.clientY);
            }
        };
        const onPointerLeave = () => {
            pointerActive = false;
        };
        window.addEventListener('pointerdown', onPointerDown, { passive: true });
        window.addEventListener('pointermove', onPointerMove, { passive: true });
        window.addEventListener('touchstart', onTouch, { passive: true });
        window.addEventListener('touchmove', onTouch, { passive: true });
        document.addEventListener('mouseleave', onPointerLeave);

        loadThreeScript()
            .then(() => {
                if (disposed) return;
                const THREE = (window as unknown as { THREE?: any }).THREE;
                if (!THREE) return;

                try {
                    const R = new THREE.WebGLRenderer({
                        canvas,
                        alpha: true,
                        antialias: true,
                    });
                    R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
                    const scene = new THREE.Scene();
                    const cam = new THREE.OrthographicCamera(
                        -1,
                        1,
                        1,
                        -1,
                        1,
                        3000,
                    );
                    cam.position.z = 1000;
                    scene.add(new THREE.HemisphereLight(0xffffff, 0x102060, 0.9));
                    const sun = new THREE.DirectionalLight(0xffffff, 0.9);
                    sun.position.set(-1, 2, 2);
                    scene.add(sun);

                    const toy = (c: number, o: Record<string, unknown> = {}) =>
                        new THREE.MeshPhongMaterial({
                            color: c,
                            shininess: 120,
                            specular: 0xffffff,
                            ...o,
                        });
                    const craft = new THREE.Group();
                    const spin = new THREE.Group();
                    craft.add(spin);
                    scene.add(craft);

                    const add = (
                        p: any,
                        geo: any,
                        mat: any,
                        x = 0,
                        y = 0,
                        z = 0,
                    ) => {
                        const m = new THREE.Mesh(geo, mat);
                        m.position.set(x, y, z);
                        p.add(m);
                        return m;
                    };

                    const hull = [
                        [0, -0.3],
                        [0.45, -0.27],
                        [0.85, -0.12],
                        [1, 0],
                        [0.85, 0.11],
                        [0.5, 0.22],
                        [0, 0.26],
                    ].map((p) => new THREE.Vector2(p[0], p[1]));

                    add(spin, new THREE.LatheGeometry(hull, 48), toy(0xdfe8ff));
                    add(
                        spin,
                        new THREE.TorusGeometry(0.99, 0.07, 12, 64),
                        toy(0x004deb),
                    ).rotation.x = Math.PI / 2;

                    const bulbs = [0xffd23f, 0xff5c8a, 0x5cffb1, 0x00d0f4];
                    const lamps = Array.from({ length: 12 }, (_, i) => {
                        const a = (i / 12) * Math.PI * 2;
                        return add(
                            spin,
                            new THREE.SphereGeometry(0.085, 12, 12),
                            new THREE.MeshBasicMaterial({ color: bulbs[i % 4] }),
                            Math.cos(a) * 1.04,
                            0,
                            Math.sin(a) * 1.04,
                        );
                    });

                    const pilot = new THREE.Group();
                    craft.add(pilot);
                    add(
                        pilot,
                        new THREE.SphereGeometry(0.2, 20, 20),
                        toy(0x6dff9c),
                        0,
                        0.42,
                    );
                    [-0.08, 0.08].forEach((px) =>
                        add(
                            pilot,
                            new THREE.SphereGeometry(0.05, 10, 10),
                            toy(0x08102a),
                            px,
                            0.46,
                            0.18,
                        ),
                    );

                    add(
                        craft,
                        new THREE.SphereGeometry(
                            0.47,
                            32,
                            20,
                            0,
                            Math.PI * 2,
                            0,
                            Math.PI / 2,
                        ),
                        toy(0x7deffc, {
                            transparent: true,
                            opacity: 0.32,
                            depthWrite: false,
                        }),
                        0,
                        0.22,
                    );
                    add(
                        craft,
                        new THREE.CylinderGeometry(0.02, 0.02, 0.24),
                        toy(0xdfe8ff),
                        0,
                        0.8,
                    );
                    add(
                        craft,
                        new THREE.SphereGeometry(0.07, 12, 12),
                        toy(0xff5c8a),
                        0,
                        0.94,
                    );

                    const beam = add(
                        scene,
                        new THREE.CylinderGeometry(0.22, 0.9, 1, 32, 1, true),
                        new THREE.MeshBasicMaterial({
                            color: 0x00d0f4,
                            transparent: true,
                            opacity: 0,
                            side: THREE.DoubleSide,
                            depthWrite: false,
                            blending: THREE.AdditiveBlending,
                        }),
                    );

                    let w = 0;
                    let h = 0;
                    let x = -160;
                    let y = -100;
                    let vx = 0;
                    let vy = 0;
                    let roll = 0;
                    let lx = 0;
                    let ly = 0;

                    const size = () => {
                        w = window.innerWidth;
                        h = window.innerHeight;
                        R.setSize(w, h, false);
                        cam.left = -w / 2;
                        cam.right = w / 2;
                        cam.top = h / 2;
                        cam.bottom = -h / 2;
                        cam.updateProjectionMatrix();
                    };
                    size();
                    window.addEventListener('resize', size);

                    const onClick = (e: MouseEvent) => {
                        if (Math.hypot(e.clientX - x, e.clientY - y) < 110) {
                            roll = Math.PI * 2;
                        }
                    };
                    window.addEventListener('click', onClick);

                    ship = {
                        boost() {
                            roll = Math.PI * 2;
                        },
                        draw(t: number, stopIdx: number) {
                            const small = w < 821;
                            const r = small ? 24 : 50;
                            let tx = small ? w - 46 : w - 88;
                            let ty = small ? 96 : h * 0.28;
                            let target: number | null = null;
                            let lightX = tx;
                            let lightY = ty + 110;
                            let showGlow = false;

                            const mouseFresh =
                                pointerActive &&
                                performance.now() - lastPointerAt < 8000;

                            // Inside #tour-process, lock beam onto active step circle (.sp-on .sp-num)
                            const activeStepNum =
                                document.querySelector<HTMLElement>(
                                    '#tour-process .sp-on .sp-num',
                                );
                            const processEl =
                                document.getElementById('tour-process');
                            const inProcess =
                                !!processEl &&
                                !!activeStepNum &&
                                processEl.getBoundingClientRect().top <
                                    h * 0.65 &&
                                processEl.getBoundingClientRect().bottom > 100;

                            if (mouseFresh) {
                                // Orbit gently around the mouse/touch point and light the area under it
                                const orbitX = Math.cos(t * 1.45) * (small ? 22 : 44);
                                const orbitY = Math.sin(t * 2.1) * (small ? 10 : 16) - (small ? 68 : 92);
                                tx = Math.min(w - r - 10, Math.max(r + 10, mx + orbitX));
                                ty = Math.min(h - r - 30, Math.max(r + 68, my + orbitY));
                                target = Math.max(ty + 24, my + 6);
                                lightX = mx;
                                lightY = my;
                                showGlow = true;
                            } else if (inProcess && activeStepNum) {
                                const b =
                                    activeStepNum.getBoundingClientRect();
                                if (b.top > 40 && b.top < h - 40) {
                                    target = b.top + b.height / 2;
                                    tx = Math.max(
                                        b.left + b.width / 2,
                                        r + 8,
                                    );
                                    ty = Math.max(
                                        target - (small ? 74 : 130),
                                        r + 74,
                                    );
                                    lightX = tx;
                                    lightY = target;
                                    showGlow = true;
                                }
                            } else if (stopIdx === 0) {
                                tx = small ? w - 44 : w - 84;
                                ty = small ? 98 : 112;
                            } else {
                                tx =
                                    stopIdx % 2 === 0
                                        ? small
                                            ? w - 46
                                            : w - 88
                                        : small
                                          ? 46
                                          : 88;
                                ty = small ? 104 : h * 0.34;
                            }

                            if (calm) {
                                x = tx;
                                y = ty;
                                roll = 0;
                            } else {
                                vx = (vx + (tx - x) * 0.032) * 0.84;
                                vy = (vy + (ty - y) * 0.032) * 0.84;
                                x += vx;
                                y += vy;
                            }

                            const bob = calm ? 0 : Math.sin(t * 2.4) * r * 0.09;
                            craft.position.set(x - w / 2, h / 2 - y + bob, 0);
                            craft.scale.setScalar(r);
                            craft.rotation.set(
                                0.3,
                                0,
                                Math.max(-0.5, Math.min(0.5, -vx * 0.028)) +
                                    roll,
                            );
                            roll *= 0.92;
                            spin.rotation.y = calm ? 0 : t * 1.8;
                            pilot.rotation.y = Math.sin(t * 1.3) * 0.6;
                            lamps.forEach((l: any, k: number) =>
                                l.scale.setScalar(
                                    0.8 +
                                        0.45 *
                                            Math.max(
                                                0,
                                                Math.sin(t * 5 - k * 1.05),
                                            ),
                                ),
                            );

                            const len =
                                target === null ? 0 : Math.max(0, target - y);
                            beam.scale.set(r, len || 1, r * 0.3);
                            beam.position.set(
                                x - w / 2,
                                h / 2 - y - len / 2 + bob,
                                -r * 2,
                            );
                            const beamTarget =
                                len > 0 ? 0.24 + Math.sin(t * 8) * 0.04 : 0;
                            beam.material.opacity +=
                                (beamTarget - beam.material.opacity) * 0.14;

                            if (glowEl) {
                                lx += (lightX - lx) * 0.18;
                                ly += (lightY - ly) * 0.18;
                                glowEl.style.opacity =
                                    showGlow && !calm ? '1' : '0';
                                glowEl.style.transform = `translate3d(${lx - 180}px, ${ly - 180}px, 0)`;
                            }

                            R.render(scene, cam);
                        },
                    };

                    cleanupThree = () => {
                        window.removeEventListener('resize', size);
                        window.removeEventListener('click', onClick);
                        R.dispose();
                    };
                } catch {
                    // WebGL unavailable
                }
            })
            .catch(() => {});

        const frame = (ms: number) => {
            if (disposed) return;
            const t = ms / 1000;
            const vh = window.innerHeight;

            let best = 0;
            let minDist = 1e9;
            TOUR_STOPS.forEach((stop, idx) => {
                const el = document.getElementById(stop.id);
                if (!el) return;
                const r = el.getBoundingClientRect();
                const centerDist = Math.abs(
                    (r.top + r.bottom) / 2 - vh * 0.5,
                );
                if (
                    r.top < vh * 0.65 &&
                    r.bottom > vh * 0.2 &&
                    centerDist < minDist
                ) {
                    minDist = centerDist;
                    best = idx;
                }
            });

            if (best !== currentStop) {
                if (currentStop >= 0) ship?.boost();
                currentStop = best;
            }

            const stepEl = document.querySelector('#tour-process .sp-on h3');
            const stepKey = stepEl?.textContent || '';
            if (stepKey && stepKey !== currentStepKey) {
                if (currentStepKey) ship?.boost();
                currentStepKey = stepKey;
            }

            ship?.draw(t, Math.max(0, currentStop));
            raf = requestAnimationFrame(frame);
        };
        raf = requestAnimationFrame(frame);

        return () => {
            disposed = true;
            cancelAnimationFrame(raf);
            window.removeEventListener('pointerdown', onPointerDown);
            window.removeEventListener('pointermove', onPointerMove);
            window.removeEventListener('touchstart', onTouch);
            window.removeEventListener('touchmove', onTouch);
            document.removeEventListener('mouseleave', onPointerLeave);
            cleanupThree?.();
        };
    }, []);

    return (
        <>
            {/* Spotlight area glow under the UFO beam */}
            <div
                ref={glowRef}
                aria-hidden="true"
                className="fixed top-0 left-0 w-[360px] h-[360px] rounded-full pointer-events-none z-[44] opacity-0 transition-opacity duration-300"
                style={{
                    background:
                        'radial-gradient(circle, rgba(0,208,244,0.28) 0%, rgba(0,77,235,0.12) 42%, transparent 72%)',
                    filter: 'blur(8px)',
                }}
            />

            <canvas
                ref={canvasRef}
                aria-hidden="true"
                className="fixed inset-0 w-full h-full pointer-events-none z-[45]"
            />
        </>
    );
}
