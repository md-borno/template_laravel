import { Link } from '@inertiajs/react';
import React, { useEffect, useRef, useState } from 'react';

export interface ProcessStep {
    id: string;
    title: string;
    subtitle: string;
    items: string[];
}

export interface SiteProcessData {
    heading_line1?: string;
    heading_highlight?: string;
    description?: string;
    cta_text?: string;
    cta_href?: string;
    steps?: ProcessStep[];
}

const DEFAULT_STEPS: ProcessStep[] = [
    {
        id: '01',
        title: 'Discovery & Understanding',
        subtitle: 'Business & workflow clarity',
        items: [
            'Understand your business model, goals, and daily bottlenecks',
            'Map target users, roles, and real operational requirements',
        ],
    },
    {
        id: '02',
        title: 'Analysis & Planning',
        subtitle: 'Scope, architecture & timeline',
        items: [
            'Define clear scope, deliverables, milestones, and budget',
            'Design system architecture and integration plan before coding',
        ],
    },
    {
        id: '03',
        title: 'UI/UX Design & Prototyping',
        subtitle: 'Usable, clean interfaces',
        items: [
            'Map user journeys, wireframes, and visual design systems',
            'Build interactive prototypes for early feedback',
        ],
    },
    {
        id: '04',
        title: 'Development & Engineering',
        subtitle: 'Reliable full-stack build',
        items: [
            'Build with proven technologies like Laravel, React, and TypeScript',
            'Regular milestone demos and transparent progress reporting',
        ],
    },
    {
        id: '05',
        title: 'Testing & QA',
        subtitle: 'Functionality, security & reliability',
        items: [
            'Test core workflows, access controls, and mobile responsiveness',
            'Verify performance, compatibility, and data validation',
        ],
    },
    {
        id: '06',
        title: 'Deployment & Launch',
        subtitle: 'Production setup',
        items: [
            'Configure production hosting, HTTPS, and daily backup schedules',
            'Smooth go-live ready for real users',
        ],
    },
    {
        id: '07',
        title: 'Handover & Knowledge Transfer',
        subtitle: 'Training & documentation',
        items: [
            'Complete documentation and secure credential handover',
            'User training and operational guidance for your team',
        ],
    },
    {
        id: '08',
        title: 'Ongoing Support & Improvement',
        subtitle: 'Maintain, monitor & evolve',
        items: [
            'Bug fixing, security updates, and database maintenance',
            'Feature enhancements and guidance via phone, WhatsApp, and email',
        ],
    },
];

const FONT_HREF =
    'https://fonts.googleapis.com/css2?family=Sora:wght@600;800&family=Manrope:wght@400;600&display=swap';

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

const SiteProcess = ({
    data,
    showUfo = true,
}: {
    data?: SiteProcessData;
    showUfo?: boolean;
}) => {
    const headingLine1 = data?.heading_line1 ?? 'Our 8-Step Delivery Process:';
    const headingHighlight =
        data?.heading_highlight ?? 'Clear Scope, Honest Milestones';
    const description =
        data?.description ??
        'Every custom project follows a documented, transparent process—so you know what is being built, when it will be tested, and how it will be supported after launch.';
    const ctaText = data?.cta_text ?? 'Get a Free Consultation';
    const ctaHref = data?.cta_href ?? '/contact-us';
    const steps = data?.steps ?? DEFAULT_STEPS;

    const wrapRef = useRef<HTMLElement>(null);
    const skyRef = useRef<HTMLCanvasElement>(null);
    const ufoRef = useRef<HTMLCanvasElement>(null);
    const stepRefs = useRef<(HTMLLIElement | null)[]>([]);
    const numRefs = useRef<(HTMLDivElement | null)[]>([]);
    const [activeIdx, setActiveIdx] = useState(0);

    useEffect(() => {
        if (!document.querySelector(`link[href="${FONT_HREF}"]`)) {
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = FONT_HREF;
            document.head.appendChild(link);
        }

        const wrap = wrapRef.current;
        const sky = skyRef.current;
        const ufoCanvas = ufoRef.current;
        if (!wrap || !sky) return;

        const g = sky.getContext('2d');
        const calm = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        ).matches;
        const stars = Array.from({ length: 110 }, () => [
            Math.random(),
            Math.random(),
            Math.random() * 1.4 + 0.3,
        ]);

        let disposed = false;
        let raf = 0;
        let currentActive = -1;
        let cleanupThree: (() => void) | undefined;
        let ship: {
            boost: () => void;
            draw: (t: number, i: number, first: number) => void;
        } | null = null;

        if (showUfo && ufoCanvas) {
            loadThreeScript()
            .then(() => {
                if (disposed || !showUfo) return;
                const THREE = (window as unknown as { THREE?: any }).THREE;
                if (!THREE) return;

                try {
                    const R = new THREE.WebGLRenderer({
                        canvas: ufoCanvas,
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
                        new THREE.CylinderGeometry(0.22, 0.75, 1, 32, 1, true),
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
                    let x = -200;
                    let y = -120;
                    let vx = 0;
                    let vy = 0;
                    let roll = 0;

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
                        if (Math.hypot(e.clientX - x, e.clientY - y) < 90) {
                            roll = Math.PI * 2;
                        }
                    };
                    window.addEventListener('click', onClick);

                    ship = {
                        boost() {
                            roll = Math.PI * 2;
                        },
                        draw(t: number, i: number, first: number) {
                            const numEl = numRefs.current[i];
                            const small = w < 821;
                            const r = small ? 27 : 66;
                            let tx = small ? w - 52 : w * 0.86;
                            let ty = small ? 64 : h * 0.24;
                            let target: number | null = null;
                            if (first < h * 0.8 && numEl) {
                                const b = numEl.getBoundingClientRect();
                                target = b.top + b.height / 2;
                                tx = Math.max(b.left + b.width / 2, r + 4);
                                ty = Math.max(
                                    target - (small ? 80 : 140),
                                    r,
                                );
                            }
                            if (calm) {
                                x = tx;
                                y = ty;
                                roll = 0;
                            } else {
                                vx = (vx + (tx - x) * 0.012) * 0.88;
                                vy = (vy + (ty - y) * 0.012) * 0.88;
                                x += vx;
                                y += vy;
                            }
                            const bob = calm ? 0 : Math.sin(t * 2.4) * r * 0.09;
                            craft.position.set(x - w / 2, h / 2 - y + bob, 0);
                            craft.scale.setScalar(r);
                            craft.rotation.set(
                                0.3,
                                0,
                                Math.max(-0.5, Math.min(0.5, -vx * 0.025)) +
                                    roll,
                            );
                            roll *= 0.92;
                            spin.rotation.y = calm ? 0 : t * 1.6;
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
                            const settled =
                                len > 0 && Math.hypot(vx, vy) < 3;
                            beam.material.opacity +=
                                ((settled ? 0.26 + Math.sin(t * 8) * 0.04 : 0) -
                                    beam.material.opacity) *
                                0.12;
                            R.render(scene, cam);
                        },
                    };

                    cleanupThree = () => {
                        window.removeEventListener('resize', size);
                        window.removeEventListener('click', onClick);
                        R.dispose();
                    };
                } catch {
                    // Ignore WebGL unavailable
                }
            })
            .catch(() => {});
        }

        const frame = (ms: number) => {
            if (disposed) return;
            const t = ms / 1000;
            const wrapRect = wrap.getBoundingClientRect();
            const vh = window.innerHeight;
            const inView = wrapRect.bottom > 80 && wrapRect.top < vh - 80;
            if (ufoCanvas) {
                ufoCanvas.style.opacity = inView ? '1' : '0';
            }

            if (g) {
                const sw = wrap.clientWidth || window.innerWidth;
                const sh = wrap.clientHeight || vh;
                if (sky.width !== sw || sky.height !== sh) {
                    sky.width = sw;
                    sky.height = sh;
                }
                g.clearRect(0, 0, sw, sh);
                g.fillStyle = '#bcd2ff';
                stars.forEach(([a, b, s], k) => {
                    g.globalAlpha = calm
                        ? 0.5
                        : 0.35 + 0.35 * Math.sin(t + k);
                    g.beginPath();
                    g.arc(
                        a * sw,
                        (((b * sh - window.scrollY * s * 0.08) % sh) + sh) % sh,
                        s,
                        0,
                        7,
                    );
                    g.fill();
                });
            }

            let best = 0;
            let d = 1e9;
            stepRefs.current.forEach((el, k) => {
                if (!el) return;
                const q = el.getBoundingClientRect();
                const n = Math.abs(q.top + 158 - vh * 0.55);
                if (n < d) {
                    d = n;
                    best = k;
                }
            });

            if (best !== currentActive) {
                if (currentActive >= 0) ship?.boost();
                currentActive = best;
                setActiveIdx(best);
            }

            const firstEl = stepRefs.current[0];
            if (firstEl && inView) {
                ship?.draw(
                    t,
                    Math.max(0, currentActive),
                    firstEl.getBoundingClientRect().top + 158,
                );
            }

            raf = requestAnimationFrame(frame);
        };
        raf = requestAnimationFrame(frame);

        return () => {
            disposed = true;
            cancelAnimationFrame(raf);
            cleanupThree?.();
        };
    }, [steps.length, showUfo]);

    return (
        <section ref={wrapRef} className="sp-wrap" aria-label={headingLine1}>
            <style>{processCss}</style>
            <canvas ref={skyRef} className="sp-sky" aria-hidden="true" />
            {showUfo && (
                <canvas ref={ufoRef} className="sp-ufo" aria-hidden="true" />
            )}

            <div className="sp-main">
                <header className="sp-header">
                    <h2>
                        {headingLine1}
                        <br />
                        {headingHighlight}
                    </h2>
                    <p>{description}</p>
                    {ctaText && (
                        <Link href={ctaHref} className="sp-cta">
                            {ctaText}
                        </Link>
                    )}
                </header>

                <ol className="sp-steps">
                    {steps.map((step, i) => (
                        <li
                            key={`${step.id}-${i}`}
                            ref={(el) => {
                                stepRefs.current[i] = el;
                            }}
                            className={`sp-step ${activeIdx === i ? 'sp-on' : ''}`}
                        >
                            <div
                                ref={(el) => {
                                    numRefs.current[i] = el;
                                }}
                                className="sp-num"
                            >
                                {parseInt(step.id, 10) || i + 1}
                            </div>
                            <div className="sp-card">
                                <h3>{step.title}</h3>
                                {step.subtitle && <small>{step.subtitle}</small>}
                                {Array.isArray(step.items) &&
                                    step.items.length > 0 && (
                                        <ul>
                                            {step.items.map((item, j) => (
                                                <li key={j}>{item}</li>
                                            ))}
                                        </ul>
                                    )}
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
};

const processCss = `
.sp-wrap {
  position: relative;
  width: 100%;
  overflow: clip;
  font: 16px/1.65 "Manrope", system-ui, sans-serif;
  color: #E8EEFF;
  background: #050B1E radial-gradient(900px 600px at 50% 0, #0d2466, transparent);
}
.sp-sky {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}
.sp-ufo {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 40;
  transition: opacity .35s ease;
}
.sp-main {
  position: relative;
  z-index: 2;
  max-width: 1100px;
  margin: auto;
  padding: 40px 16px 120px;
}
.sp-header {
  min-height: 70vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
}
.sp-header h2, .sp-card h3 {
  font-family: "Sora", system-ui, sans-serif;
  letter-spacing: -.03em;
}
.sp-header h2 {
  font-size: clamp(28px, 5.5vw, 62px);
  line-height: 1.08;
  margin: 0 0 20px;
  background: linear-gradient(#fff 40%, #8fb4ff);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.sp-header p {
  max-width: 560px;
  color: #AAB8DA;
  font-size: clamp(15px, 1.5vw, 18px);
}
.sp-cta {
  margin-top: 20px;
  padding: 14px 32px;
  border-radius: 99px;
  background: #fff;
  color: #06205f;
  font-weight: 600;
  text-decoration: none;
  box-shadow: 0 0 44px #00d0f466;
  transition: transform .2s ease, box-shadow .2s ease;
}
.sp-cta:hover {
  transform: translateY(-2px);
  box-shadow: 0 0 54px #00d0f499;
}
.sp-steps {
  list-style: none;
  margin: 0;
  padding: 0;
}
.sp-step {
  position: relative;
  min-height: 330px;
  margin-bottom: 40px;
}
.sp-step::before {
  content: "";
  position: absolute;
  left: 50%;
  top: 0;
  bottom: -40px;
  width: 1px;
  background: linear-gradient(transparent, #3a63c4, transparent);
}
.sp-num {
  position: absolute;
  left: 50%;
  top: 130px;
  width: 56px;
  height: 56px;
  margin-left: -28px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font: 800 18px "Sora", sans-serif;
  background: #0b1739;
  border: 1px solid #38539a;
  color: #E8EEFF;
  transition: .5s;
}
.sp-card {
  width: calc(50% - 84px);
  padding: 30px;
  border-radius: 26px;
  border: 1px solid transparent;
  background:
    linear-gradient(#0c1737, #09112b) padding-box,
    linear-gradient(150deg, #5272bd66, #1b2a55 50%) border-box;
  opacity: .35;
  transform: translateY(30px) scale(.97);
  transition: .6s cubic-bezier(.2,.8,.2,1);
}
.sp-step:nth-child(even) .sp-card {
  margin-left: auto;
}
.sp-card h3 {
  font-size: clamp(20px, 2.2vw, 25px);
  line-height: 1.25;
  margin: 0 0 4px;
  color: #fff;
}
.sp-card small {
  color: #7DEFFC;
  font-size: 14px;
}
.sp-card ul {
  padding-left: 18px;
  margin: 16px 0 0;
  color: #C3CEEA;
  list-style: disc;
}
.sp-card li {
  margin-bottom: 8px;
}
.sp-card li::marker {
  color: #00D0F4;
}
.sp-on .sp-card {
  opacity: 1;
  transform: none;
  background:
    linear-gradient(#101f4a, #0a1433) padding-box,
    linear-gradient(150deg, #7DEFFC, #004DEB 45%, #16254f) border-box;
  box-shadow:
    0 0 0 1px #00d0f480,
    0 0 38px #00d0f44d,
    0 30px 80px -20px #004deb99;
}
.sp-on .sp-num {
  background: linear-gradient(135deg, #004DEB, #00D0F4);
  border-color: #fff8;
  box-shadow: 0 0 0 8px #00d0f422, 0 0 40px #00d0f4;
  transform: scale(1.15);
}
@media (max-width: 820px) {
  .sp-num, .sp-step::before {
    left: 24px;
  }
  .sp-num {
    width: 44px;
    height: 44px;
    margin-left: -22px;
    font-size: 15px;
  }
  .sp-card, .sp-step:nth-child(even) .sp-card {
    width: auto;
    margin-left: 60px;
    padding: 22px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .sp-card {
    transition: none;
    transform: none;
  }
}
`;

export default SiteProcess;
