import React, { useState, useEffect, useRef, useMemo } from 'react';
import Seo from '@/components/seo';
import { 
  Bot, 
  Cpu, 
  Sparkles, 
  Layers, 
  Compass, 
  ChevronRight, 
  ShieldCheck, 
  Terminal, 
  ArrowUpRight, 
  Zap, 
  Globe, 
  Database, 
  Activity, 
  Code2, 
  Workflow, 
  Sliders, 
  Server,
  Fingerprint,
  RefreshCw,
  Gauge,
  CheckCircle2,
  Boxes,
  Eye,
  ArrowRight
} from 'lucide-react';
import SiteNavbar from '@/components/site-navbar';
import SiteFooter from '@/components/site-footer';
import { DynamicCmsIcon } from '@/lib/cms-icons';
import { resolveImageUrl } from '@/lib/image-url';

function PristineLightCanvas({ warpSpeed = false }: { warpSpeed?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particle constellation with light-mode visible luxury pigments
    const count = warpSpeed ? 160 : 85;
    const colors = [
      { r: 0, g: 77, b: 235 },   // Electric Blue #004DEB
      { r: 0, g: 208, b: 244 },  // Deep Cyan #00D0F4
      { r: 234, g: 179, b: 8 },  // Gold #EAB308
      { r: 0, g: 127, b: 245 },  // Blue #007FF5
    ];

    const particles = Array.from({ length: count }, () => {
      const col = colors[Math.floor(Math.random() * colors.length)];
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random() * 1000 + 1,
        baseSpeed: Math.random() * 0.7 + 0.35,
        size: Math.random() * 2.2 + 1.2,
        col,
        pulse: Math.random() * Math.PI,
      };
    });

    let mouseX = width / 2;
    let mouseY = height / 2;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const render = () => {
      // Crisp white fade with subtle trail retention
      ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
      ctx.fillRect(0, 0, width, height);

      // Draw subtle holographic perspective grid on bottom plane
      const horizon = height * 0.65;
      ctx.strokeStyle = 'rgba(203, 213, 225, 0.45)'; // Slate 300 subtle
      ctx.lineWidth = 0.8;

      for (let x = -width; x < width * 2; x += 110) {
        ctx.beginPath();
        ctx.moveTo(width / 2 + (x - width / 2) * 0.12, horizon);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      for (let y = horizon; y < height; y += (height - horizon) / 7) {
        const factor = Math.pow((y - horizon) / (height - horizon), 2.2);
        const actualY = horizon + factor * (height - horizon);
        ctx.beginPath();
        ctx.moveTo(0, actualY);
        ctx.lineTo(width, actualY);
        ctx.stroke();
      }

      const speedMultiplier = warpSpeed ? 7.0 : 1.1;

      particles.forEach((p, idx) => {
        p.z -= p.baseSpeed * speedMultiplier;
        p.pulse += 0.025;

        if (p.z <= 0) {
          p.z = 1000;
          p.x = Math.random() * width;
          p.y = Math.random() * height;
        }

        const k = 270 / p.z;
        const px = (p.x - width / 2) * k + width / 2 + (mouseX - width / 2) * 0.02;
        const py = (p.y - height / 2) * k + height / 2 + (mouseY - height / 2) * 0.02;

        if (px >= -20 && px <= width + 20 && py >= -20 && py <= height + 20) {
          const currentSize = Math.max(0.6, p.size * (1 - p.z / 1000) * (warpSpeed ? 3.2 : 1.6));
          const opacity = Math.min(0.85, (1 - p.z / 1000) * 1.1);

          ctx.fillStyle = `rgba(${p.col.r}, ${p.col.g}, ${p.col.b}, ${opacity})`;
          ctx.beginPath();
          ctx.arc(px, py, currentSize, 0, Math.PI * 2);
          ctx.fill();

          // Warp streaks for light mode
          if (warpSpeed) {
            ctx.strokeStyle = `rgba(${p.col.r}, ${p.col.g}, ${p.col.b}, ${opacity * 0.7})`;
            ctx.lineWidth = currentSize * 0.8;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(
              px - (px - width / 2) * 0.16,
              py - (py - height / 2) * 0.16
            );
            ctx.stroke();
          }

          // Neural connections between nearby particles
          if (!warpSpeed && idx % 2 === 0) {
            for (let j = idx + 1; j < Math.min(idx + 4, particles.length); j++) {
              const p2 = particles[j];
              const k2 = 270 / p2.z;
              const p2x = (p2.x - width / 2) * k2 + width / 2;
              const p2y = (p2.y - height / 2) * k2 + height / 2;
              const dist = Math.hypot(px - p2x, py - p2y);

              if (dist < 90) {
                ctx.strokeStyle = `rgba(${p.col.r}, ${p.col.g}, ${p.col.b}, ${(1 - dist / 90) * 0.22})`;
                ctx.lineWidth = 0.8;
                ctx.beginPath();
                ctx.moveTo(px, py);
                ctx.lineTo(p2x, p2y);
                ctx.stroke();
              }
            }
          }
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [warpSpeed]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-1000"
    />
  );
}

function SpatialReveal({
  children,
  vector = 'bottom',
  delay = 0,
  className = '',
  triggerKey = 0,
}: {
  children: React.ReactNode;
  vector?: string;
  delay?: number;
  className?: string;
  triggerKey?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(false);
    const timer = setTimeout(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (ref.current) observer.unobserve(ref.current);
          }
        },
        { threshold: 0.14 }
      );
      if (ref.current) observer.observe(ref.current);
      return () => observer.disconnect();
    }, 40);

    return () => clearTimeout(timer);
  }, [triggerKey]);

  // Spatial starting vector styling for Apple Pro 3D fly-in
  const getHiddenStyle = () => {
    switch (vector) {
      case 'left-top-orbit':
        return `translate3d(-140px, -90px, -200px) rotateX(20deg) rotateY(-28deg) rotateZ(-8deg) scale(0.82) opacity-0 blur-xl`;
      case 'right-bottom-orbit':
        return `translate3d(160px, 120px, -240px) rotateX(-18deg) rotateY(30deg) rotateZ(10deg) scale(0.82) opacity-0 blur-xl`;
      case 'deep-drop':
        return `translate3d(0, 150px, -350px) rotateX(32deg) scale(0.72) opacity-0 blur-2xl`;
      case 'left-slice':
        return `translate3d(-200px, 30px, -120px) rotateY(-36deg) rotateZ(-6deg) scale(0.85) opacity-0 blur-lg`;
      case 'right-slice':
        return `translate3d(200px, -30px, -120px) rotateY(36deg) rotateZ(6deg) scale(0.85) opacity-0 blur-lg`;
      case 'hyperspace-center':
        return `translate3d(0, 0, -480px) scale(0.4) opacity-0 blur-2xl`;
      default:
        return `translate3d(0, 100px, -150px) rotateX(16deg) scale(0.88) opacity-0 blur-md`;
    }
  };

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transformStyle: 'preserve-3d',
      }}
      className={`transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isVisible
          ? 'translate3d(0,0,0) rotateX(0deg) rotateY(0deg) rotateZ(0deg) scale(1) opacity-100 blur-0'
          : getHiddenStyle()
      } ${className}`}
    >
      {children}
    </div>
  );
}

function CrystallineCard({ children, className = '', glowAccent = 'indigo' }: {
  children: React.ReactNode;
  className?: string;
  glowAccent?: string;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0, rotateX: 0, rotateY: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -9;
    const rotateY = ((x - centerX) / centerX) * 11;

    setCoords({ x, y, rotateX, rotateY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setCoords({ x: 0, y: 0, rotateX: 0, rotateY: 0 });
  };

  const glowThemes: Record<string, string> = {
    indigo: 'radial-gradient(420px circle at %X%px %Y%px, rgba(0, 77, 235, 0.16), transparent 70%)',
    cyan: 'radial-gradient(420px circle at %X%px %Y%px, rgba(0, 208, 244, 0.18), transparent 70%)',
    purple: 'radial-gradient(420px circle at %X%px %Y%px, rgba(0, 127, 245, 0.16), transparent 70%)',
    emerald: 'radial-gradient(420px circle at %X%px %Y%px, rgba(5, 150, 105, 0.16), transparent 70%)',
    amber: 'radial-gradient(420px circle at %X%px %Y%px, rgba(234, 179, 8, 0.16), transparent 70%)',
    rose: 'radial-gradient(420px circle at %X%px %Y%px, rgba(220, 38, 38, 0.14), transparent 70%)',
  };

  const activeGlow = (glowThemes[glowAccent] || glowThemes.indigo)
    .replace('%X%', String(coords.x))
    .replace('%Y%', String(coords.y));

  return (
    <div
      style={{ perspective: 1400 }}
      className="h-full"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      <div
        ref={cardRef}
        style={{
          transform: isHovered
            ? `rotateX(${coords.rotateX}deg) rotateY(${coords.rotateY}deg) translateZ(16px)`
            : 'rotateX(0deg) rotateY(0deg) translateZ(0px)',
          transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className={`group relative h-full overflow-hidden rounded-3xl border border-slate-200/80 bg-white/70 p-8 backdrop-blur-2xl shadow-[0_12px_40px_-12px_rgba(15,23,42,0.06)] transition-all duration-300 hover:border-slate-300 hover:shadow-[0_25px_65px_-15px_rgba(99,102,241,0.12)] ${className}`}
      >
        {/* Specular prismatic shine on cursor hover */}
        {isHovered && (
          <div
            className="pointer-events-none absolute -inset-px transition-opacity duration-300"
            style={{ background: activeGlow }}
          />
        )}

        {/* Diagonal crystalline shimmer border overlay */}
        <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/80" />

        <div className="relative z-10 flex h-full flex-col justify-between">
          {children}
        </div>
      </div>
    </div>
  );
}

export default function App({ content }: { content?: any }) {
  const [warpSpeed] = useState(false);
  const [replayTrigger] = useState(0);

  const vectors = [
    'left-top-orbit',
    'deep-drop',
    'right-bottom-orbit',
    'left-slice',
    'right-slice',
    'hyperspace-center',
  ];

  const defaultCapabilities = [
    {
      title: 'Our Mission',
      badge: 'Simplify Work',
      icon: 'Sparkles',
      glow: 'cyan',
      image: '',
      desc: 'Simplify life and transform how businesses and individuals work through intelligent technology, automation, and practical software that removes repetitive manual tasks.',
      stack: ['Human Creativity + AI', 'Accessible Systems', 'Meaningful Outcomes'],
    },
    {
      title: 'Our Vision',
      badge: 'Seamless Future',
      icon: 'Globe',
      glow: 'indigo',
      image: '',
      desc: 'A future where technology works seamlessly in the background and makes everyday life simpler—trusted for intelligent, reliable, and impactful solutions.',
      stack: ['People First', 'Quiet Reliability', 'Long-Term Value'],
    },
    {
      title: 'Our Values',
      badge: 'How We Work',
      icon: 'ShieldCheck',
      glow: 'emerald',
      image: '',
      desc: 'Innovation, simplicity, integrity, and excellence. We take ownership, communicate honestly, and build systems we are proud to support long-term.',
      stack: ['Honesty & Transparency', 'Take Ownership', 'Continuous Learning'],
    },
    {
      title: 'Founder-Led Advantage',
      badge: 'Direct Involvement',
      icon: 'Users',
      glow: 'purple',
      image: '',
      desc: 'As a startup, we work closely with every client, listen directly, move fast, and keep solutions simple and affordable instead of forcing complicated enterprise bloat.',
      stack: ['Faster Decisions', 'Personal Support', 'Practical Pricing'],
    },
    {
      title: 'AI-Age Philosophy',
      badge: 'Beyond Coding Hours',
      icon: 'Cpu',
      glow: 'amber',
      image: '',
      desc: 'AI keeps cutting raw coding cost. Businesses still need partners who understand the problem, design the complete solution, manage security, and own the result.',
      stack: ['Problem Understanding', 'End-to-End Ownership', 'Human QA'],
    },
    {
      title: 'Implemented Security',
      badge: 'Verified Controls',
      icon: 'Database',
      glow: 'rose',
      image: '',
      desc: 'HTTPS in transit, role-based access control, 2FA/passkeys for staff, phone OTP for patients, chamber/branch data separation, audit logs, and daily backups.',
      stack: ['RBAC & 2FA', 'Consent-Based Sharing', 'No Face Recognition'],
    },
  ];

  const capabilities = Array.isArray(content?.capabilities)
    ? content.capabilities
    : defaultCapabilities;

  const metrics = Array.isArray(content?.metrics)
    ? content.metrics
    : [
        { label: 'Year Founded', value: '2025', detail: 'Dhaka, Bangladesh' },
        { label: 'Real Products', value: '3', detail: 'Healthcare, Security & E-commerce' },
        { label: 'Core Services', value: '6', detail: 'Focused, outcome-driven delivery' },
        { label: 'Delivery Workflow', value: '8 Steps', detail: 'Discovery to ongoing support' },
      ];

  const technologies = Array.isArray(content?.technologies)
    ? content.technologies
    : [
        { name: 'Laravel / PHP', role: 'Backend & APIs', category: 'Core Stack' },
        { name: 'React + TypeScript', role: 'Interactive UI', category: 'Frontend' },
        { name: 'Tailwind CSS', role: 'Design Systems', category: 'UI/UX' },
        { name: 'MySQL / PostgreSQL', role: 'Structured Data', category: 'Database' },
        { name: 'AI + Human QA', role: 'Assistive Workflows', category: 'Automation' },
        { name: 'Cloud & Backups', role: 'Hosting & Monitoring', category: 'Operations' },
      ];

  return (
    <div className="relative min-h-screen bg-white font-sans text-slate-900 selection:bg-indigo-600 selection:text-white overflow-x-hidden">
      <Seo
        title={content?.seo_title || 'About Codlexa | Mission, Vision, Values & Philosophy'}
        description={content?.seo_description || 'Learn about Codlexa’s mission, vision, AI-age philosophy, founder-led approach, and the real products we build in Bangladesh.'}
      />
      {/* Pristine Light Interactive 3D Canvas */}
      <SiteNavbar/>
      <PristineLightCanvas warpSpeed={warpSpeed} />

      {/* Ambient background soft light gradients */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute -top-36 left-1/2 -translate-x-1/2 h-[550px] w-[850px] rounded-full bg-gradient-to-tr from-indigo-100/60 via-sky-100/50 to-purple-100/60 blur-[130px]" />
        <div className="absolute top-[850px] -left-48 h-[600px] w-[600px] rounded-full bg-sky-100/50 blur-[140px]" />
        <div className="absolute top-[1700px] -right-48 h-[650px] w-[650px] rounded-full bg-purple-100/50 blur-[150px]" />
      </div>

      {/* Main Experience Container */}
      <main className="relative z-10 mx-auto max-w-7xl px-6 py-16 md:py-24 space-y-36">
        
        {/* HERO SECTION: World-Class Typography & 3D Spatial Presentation */}
        <section className="text-center pt-6 pb-8">
          <SpatialReveal
            vector="deep-drop"
            triggerKey={replayTrigger}
            delay={220}
          >
            <h1 className="mt-8 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl md:text-6xl lg:text-7xl leading-tight">
              {content?.hero_heading_line1 ?? 'People Should Not Work Around Technology —'} <br />
              <span className="bg-gradient-to-r from-[#004DEB] via-[#007FF5] to-[#00D0F4] bg-clip-text text-transparent">
                {content?.hero_heading_gradient ?? 'Technology Should Work for People.'}
              </span>
            </h1>
          </SpatialReveal>

          <SpatialReveal
            vector="right-bottom-orbit"
            triggerKey={replayTrigger}
            delay={360}
          >
            <p className="mx-auto mt-8 max-w-3xl text-lg text-slate-600 sm:text-2xl font-normal leading-relaxed">
              {content?.hero_description ??
                'In the AI age, Codlexa’s value is not lines of code—it is the business problem solved. We design, integrate, secure, and maintain practical digital systems and intelligent products.'}
            </p>
          </SpatialReveal>

          <SpatialReveal
            vector="hyperspace-center"
            triggerKey={replayTrigger}
            delay={500}
          >
            <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
              {(content?.hero_primary_btn_text ?? 'Discover Capabilities') && (
                <a
                  href={content?.hero_primary_btn_href ?? '#capabilities'}
                  className="group inline-flex items-center gap-2.5 rounded-2xl bg-[#004DEB] px-8 py-4 font-bold text-white shadow-xl shadow-[#004DEB]/25 transition-all duration-300 hover:bg-[#0038B8] hover:shadow-2xl hover:scale-105"
                >
                  <span>{content?.hero_primary_btn_text ?? 'Discover Capabilities'}</span>
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              )}

              {(content?.hero_secondary_btn_text ?? 'Simulate AI Workflows') && (
                <a
                  href={content?.hero_secondary_btn_href ?? '#console'}
                  className="inline-flex items-center gap-2 rounded-2xl border border-slate-200/90 bg-white/80 px-7 py-4 font-semibold text-slate-800 shadow-sm backdrop-blur-xl transition hover:border-[#00D0F4] hover:bg-[#EAF2FF]"
                >
                  <Cpu className="h-4 w-4 text-[#004DEB]" />
                  <span>{content?.hero_secondary_btn_text ?? 'Simulate AI Workflows'}</span>
                </a>
              )}
            </div>
          </SpatialReveal>
        </section>

        {/* METRICS SHOWCASE: Floating Pristine Cards */}
        <section>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {metrics.map((m: { label: string; value: string; detail: string }, idx: number) => (
              <SpatialReveal
                key={idx}
                vector={idx % 2 === 0 ? 'left-top-orbit' : 'right-bottom-orbit'}
                triggerKey={replayTrigger}
                delay={idx * 110}
              >
                <CrystallineCard glowAccent="indigo" className="p-6">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600">
                    {m.label}
                  </span>
                  <div className="mt-3 text-4xl font-extrabold text-slate-950 tracking-tight">
                    {m.value}
                  </div>
                  <p className="mt-2 text-xs text-slate-500 font-medium">
                    {m.detail}
                  </p>
                </CrystallineCard>
              </SpatialReveal>
            ))}
          </div>
        </section>

        {/* 3D CAPABILITIES GRID: Spatial Fly-In from 6 Random Vectors */}
        <section id="capabilities" className="space-y-12">
          <div className="text-center space-y-3">
            <SpatialReveal vector="deep-drop" triggerKey={replayTrigger}>
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-600">
                {content?.capabilities_kicker ?? 'Core Architectural Pillars'}
              </span>
              <h2 className="text-4xl font-black text-slate-950 sm:text-6xl tracking-tight">
                {content?.capabilities_heading ?? 'Everything Modern Enterprise Requires'}
              </h2>
              <p className="mx-auto max-w-2xl text-slate-600 text-base">
                {content?.capabilities_subtitle ?? 'Engineering durability from user interfaces down to distributed ledgers and neural intelligence.'}
              </p>
            </SpatialReveal>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((cap: any, i: number) => (
              <SpatialReveal
                key={i}
                vector={vectors[i % vectors.length]}
                triggerKey={replayTrigger}
                delay={i * 120}
              >
                <CrystallineCard glowAccent={cap.glow || 'indigo'}>
                  <div>
                    {cap.image && (
                      <div className="mb-5 h-40 w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100">
                        <img
                          src={resolveImageUrl(cap.image)}
                          alt={cap.title}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-50 border border-slate-200/80 shadow-sm text-[#004DEB]">
                        <DynamicCmsIcon name={cap.icon} className="h-6 w-6" />
                      </div>
                      {cap.badge && (
                        <span className="rounded-full border border-slate-200 bg-slate-100/80 px-3 py-1 font-mono text-[11px] font-semibold text-slate-700">
                          {cap.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-6 text-2xl font-bold text-slate-950 tracking-tight">
                      {cap.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {cap.desc}
                    </p>
                  </div>

                  {Array.isArray(cap.stack) && cap.stack.length > 0 && (
                    <div className="mt-8 border-t border-slate-100 pt-5">
                      <ul className="space-y-2">
                        {cap.stack.map((item: string, idx: number) => (
                          <li key={idx} className="flex items-center gap-2 text-xs font-mono text-slate-700">
                            <CheckCircle2 className="h-3.5 w-3.5 text-indigo-600" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CrystallineCard>
              </SpatialReveal>
            ))}
          </div>
        </section>

        {/* REAL PRODUCT PROOF */}
        <section id="products" className="space-y-8">
          <SpatialReveal vector="deep-drop" triggerKey={replayTrigger}>
            <div className="text-center space-y-3">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#004DEB]">
                {content?.console_kicker ?? 'Real Product Proof'}
              </span>
              <h2 className="text-4xl font-extrabold text-slate-950 sm:text-5xl tracking-tight">
                {content?.console_heading ?? 'Three Products Built & Operated by Codlexa'}
              </h2>
              <p className="mx-auto max-w-2xl text-sm text-slate-600">
                {content?.console_subtitle ??
                  'Our credibility comes from real products built for healthcare, multi-branch surveillance, and community e-commerce.'}
              </p>
            </div>
          </SpatialReveal>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                name: 'Codlexa Doctor',
                tag: 'doctor.codlexa.com',
                href: '/products/codlexa-doctor',
                desc: 'Appointments & live patient queue, QR-verified digital prescriptions, EMR, billing, pharmacy, lab reports, and consent-based patient records.',
              },
              {
                name: 'Camview',
                tag: 'Multi-Branch CCTV & AI',
                href: '/products/camview',
                desc: 'All branches’ cameras on one screen with person detection and appearance-based visitor tracking—no face recognition or biometrics.',
              },
              {
                name: 'Balcony Garden',
                tag: 'garden.codlexa.com',
                href: '/products/balcony-garden',
                desc: 'Community gardening platform and online marketplace with stories, guides, plants, soil, tubs, and cash-on-delivery / WhatsApp ordering.',
              },
            ].map((prod) => (
              <a
                key={prod.name}
                href={prod.href}
                className="rounded-2xl border border-[#DCE4F0] bg-white p-6 shadow-sm transition hover:border-[#004DEB] hover:shadow-md"
              >
                <span className="inline-block rounded-full bg-[#EAF2FF] px-3 py-1 text-xs font-semibold text-[#004DEB]">
                  {prod.tag}
                </span>
                <h3 className="mt-4 text-xl font-bold text-slate-950">{prod.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{prod.desc}</p>
              </a>
            ))}
          </div>
        </section>

        {/* FOUNDATIONAL TECH STACK: Dynamic Slices from Left & Right */}
        <section className="space-y-12">
          <div className="text-center space-y-2">
            <SpatialReveal vector="deep-drop" triggerKey={replayTrigger}>
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#004DEB]">
                {content?.tech_kicker ?? 'Proven Engineering Stack'}
              </span>
              <h2 className="text-3xl font-extrabold text-slate-950 sm:text-4xl">
                {content?.tech_heading ?? 'Built for Reliability & Maintainability'}
              </h2>
            </SpatialReveal>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {technologies.map((tech: any, i: number) => (
              <SpatialReveal
                key={i}
                vector={i % 2 === 0 ? 'left-slice' : 'right-slice'}
                triggerKey={replayTrigger}
                delay={i * 90}
              >
                <div className="group rounded-2xl border border-slate-200/80 bg-white/70 p-5 text-center backdrop-blur-md shadow-sm transition duration-300 hover:border-indigo-400 hover:bg-white hover:scale-105 hover:shadow-md">
                  <div className="font-mono text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {tech.name}
                  </div>
                  <div className="mt-1 text-xs text-indigo-600 font-mono font-medium">{tech.role}</div>
                  <div className="mt-2 text-[10px] text-slate-500 font-medium uppercase tracking-wider">{tech.category}</div>
                </div>
              </SpatialReveal>
            ))}
          </div>
        </section>

        {/* CONVERSION CTA: Ultra Clean Light Portal */}
        <section id="contact" className="pb-12">
          <SpatialReveal vector="hyperspace-center" triggerKey={replayTrigger}>
            <div className="relative overflow-hidden rounded-3xl border border-[#DCE4F0] bg-gradient-to-b from-[#EAF2FF] via-white to-white p-12 text-center shadow-[0_25px_70px_-15px_rgba(0,77,235,0.12)] backdrop-blur-2xl lg:p-20">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,#004DEB_0,transparent_60%)] opacity-10" />

              {(content?.cta_badge ?? 'Ready For Market Leadership?') && (
                <span className="inline-block rounded-full bg-[#FFFBEB] px-4 py-1 text-xs font-mono font-bold uppercase tracking-widest text-[#713F12] border border-[#EAB308]/30">
                  {content?.cta_badge ?? 'Ready For Market Leadership?'}
                </span>
              )}

              <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-black text-slate-950 sm:text-6xl tracking-tight leading-tight">
                {content?.cta_heading ?? 'Have a Manual Process That Needs a Simple Digital System?'}
              </h2>

              <p className="mx-auto mt-6 max-w-xl text-slate-600 text-base sm:text-lg leading-relaxed">
                {content?.cta_description ??
                  'Book a free consultation with Codlexa. We will listen to how your business works today and propose a practical, honest path forward.'}
              </p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                {(content?.cta_primary_text ?? 'Get a Free Consultation') && (
                  <a
                    href={content?.cta_primary_href ?? '/contact-us'}
                    className="rounded-2xl bg-[#004DEB] px-9 py-4 font-bold text-white shadow-lg shadow-[#004DEB]/30 transition-all duration-300 hover:bg-[#0038B8] hover:scale-105 hover:shadow-2xl"
                  >
                    {content?.cta_primary_text ?? 'Get a Free Consultation'}
                  </a>
                )}
                {(content?.cta_secondary_text ?? 'See Our Products') && (
                  <a
                    href={content?.cta_secondary_href ?? '/portfolio'}
                    className="rounded-2xl border border-[#DCE4F0] bg-white/90 px-8 py-4 font-semibold text-slate-800 shadow-sm backdrop-blur-xl transition hover:border-[#00D0F4] hover:bg-[#EAF2FF]"
                  >
                    {content?.cta_secondary_text ?? 'See Our Products'}
                  </a>
                )}
              </div>
            </div>
          </SpatialReveal>
        </section>
      </main>
      <SiteFooter/>
    </div>
  );
}