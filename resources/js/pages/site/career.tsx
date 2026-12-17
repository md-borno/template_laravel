import { useForm } from '@inertiajs/react';
import Seo from '@/components/seo';
import { useState } from 'react';
import SiteNavbar from '@/components/site-navbar';
import SiteFooter from '@/components/site-footer';
import {
    Briefcase,
    CheckCircle2,
    Clock,
    MapPin,
    Sparkles,
    Send,
    Upload,
} from 'lucide-react';

export type Job = {
    id: number;
    title: string;
    department: string;
    location: string;
    type: string;
    experience: string | null;
    req_code?: string | null;
    description: string;
    skills: string[];
};

export default function Career({
    content,
    jobs = [],
}: {
    content?: any;
    jobs?: Job[];
}) {
    const [selectedJob, setSelectedJob] = useState<Job | null>(null);
    const [submitted, setSubmitted] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm<{
        career_job_id: number | null;
        job_title: string;
        name: string;
        email: string;
        phone: string;
        portfolio: string;
        resume: File | null;
        message: string;
        consent: boolean;
        website: string;
    }>({
        career_job_id: null,
        job_title: 'General Application',
        name: '',
        email: '',
        phone: '',
        portfolio: '',
        resume: null,
        message: '',
        consent: false as boolean,
        website: '',
    });

    const selectRole = (job: Job | null) => {
        setSelectedJob(job);
        setSubmitted(false);
        setData((prev) => ({
            ...prev,
            career_job_id: job?.id ?? null,
            job_title: job?.title ?? 'General Application',
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/career/apply', {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                setSubmitted(true);
                reset('name', 'email', 'phone', 'portfolio', 'resume', 'message');
            },
        });
    };

    const perks: { title: string; desc: string }[] = Array.isArray(content?.perks)
        ? content.perks
        : [
              {
                  title: 'Real Product Ownership',
                  desc: 'Work directly on live products like Codlexa Doctor, Camview, and client systems.',
              },
              {
                  title: 'Direct Founder Collaboration',
                  desc: 'Fast decisions, honest feedback, and zero unnecessary bureaucracy.',
              },
              {
                  title: 'Practical Learning',
                  desc: 'Grow across full-stack Laravel, React, TypeScript, UI/UX, and AI workflows.',
              },
          ];

    const highlights: string[] = Array.isArray(content?.apply_highlights)
        ? content.apply_highlights
        : [
              'We evaluate problem-solving, clarity, and real work over memorised puzzles',
              'Direct review by the founder and technical team',
              'Honest communication on fit, expectations, and next steps',
          ];

    return (
        <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
            <Seo
                title={
                    content?.seo_title ||
                    'Careers at CODLEXA | Join Our Software Engineering Team'
                }
                description={
                    content?.seo_description ||
                    'Build your career with CODLEXA. Explore open positions for software engineers, frontend developers, and product creators in a high-growth tech environment.'
                }
            />
            <SiteNavbar />

            {/* Hero Section */}
            <section className="relative isolate overflow-hidden bg-[#0F172A] px-6 pt-36 pb-24 text-white sm:pt-40 sm:pb-32">
                <div className="pointer-events-none absolute -right-20 -top-20 -z-10 h-96 w-96 rounded-full bg-[#004DEB]/30 blur-[100px]" />
                <div className="pointer-events-none absolute -bottom-32 left-1/4 -z-10 h-96 w-96 rounded-full bg-[#00D0F4]/20 blur-[100px]" />

                <div className="mx-auto max-w-7xl">
                    <div className="max-w-3xl">
                        {(content?.hero_badge ?? 'We Are Actively Hiring') && (
                            <div className="inline-flex items-center gap-2 rounded-full border border-[#00D0F4]/40 bg-[#00D0F4]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#00D0F4] mb-6">
                                <span className="h-2 w-2 rounded-full bg-[#00D0F4] animate-pulse" />
                                {content?.hero_badge ?? 'We Are Actively Hiring'}
                            </div>
                        )}

                        <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl text-white">
                            {content?.hero_heading_line1 ?? 'Build the future.'}
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#00D0F4] to-[#007FF5]">
                                {content?.hero_heading_gradient ??
                                    'Grow with CODLEXA.'}
                            </span>
                        </h1>

                        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
                            {content?.hero_description ??
                                'We believe great people build world-class technology. Join our dedicated engineering and design team to solve challenging problems and deliver impactful digital products.'}
                        </p>

                        <div className="mt-8 flex flex-wrap gap-4">
                            <a
                                href="#open-positions"
                                className="inline-flex items-center gap-2 rounded-full bg-[#004DEB] px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#004DEB]/30 transition hover:bg-[#0038B8]"
                            >
                                {content?.hero_button_text ||
                                    `Explore ${jobs.length} Open Positions ↓`}
                            </a>
                        </div>
                    </div>

                    {perks.length > 0 && (
                        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3 max-w-4xl">
                            {perks.map((perk, idx) => (
                                <div
                                    key={`${perk.title}-${idx}`}
                                    className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md"
                                >
                                    <h3 className="font-bold text-white text-lg">
                                        {perk.title}
                                    </h3>
                                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                                        {perk.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Open Positions */}
            <section
                id="open-positions"
                className="px-6 py-24 mx-auto max-w-7xl"
            >
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end mb-12">
                    <div>
                        {(content?.openings_badge ?? 'Current Openings') && (
                            <span className="inline-block rounded-full bg-[#FFFBEB] px-4 py-1 text-xs font-bold tracking-wider text-[#713F12] uppercase border border-[#EAB308]/40 mb-3">
                                {content?.openings_badge ?? 'Current Openings'}
                            </span>
                        )}
                        <h2 className="text-3xl font-extrabold sm:text-4xl text-[#0F172A]">
                            {content?.openings_heading ??
                                'Find Your Next Challenge'}
                        </h2>
                        <p className="mt-2 text-base text-[#64748B]">
                            {content?.openings_subtitle ??
                                'Select a role below to review requirements and submit your application.'}
                        </p>
                    </div>

                    <span className="inline-flex items-center gap-2 rounded-full bg-[#E0FAFF] px-4 py-1.5 text-sm font-bold text-[#009FCE] border border-[#00D0F4]/30">
                        {jobs.length} Active Positions
                    </span>
                </div>

                {jobs.length === 0 ? (
                    <div className="rounded-3xl border border-[#DCE4F0] bg-white p-12 text-center text-[#64748B]">
                        No open positions at the moment. You can still submit a
                        general application below!
                    </div>
                ) : (
                    <div className="grid gap-6 lg:grid-cols-2">
                        {jobs.map((job) => (
                            <div
                                key={job.id}
                                className="group relative flex flex-col justify-between rounded-3xl border border-[#DCE4F0] bg-white p-8 shadow-xs transition-all duration-300 hover:border-[#00D0F4] hover:shadow-xl hover:-translate-y-1"
                            >
                                <div>
                                    <div className="flex items-start justify-between gap-4 mb-4">
                                        <div>
                                            <span className="inline-block rounded-full bg-[#EAF2FF] px-3 py-1 text-xs font-bold text-[#004DEB] mb-2">
                                                {job.department}
                                            </span>
                                            <h3 className="text-2xl font-bold text-[#0F172A] group-hover:text-[#004DEB] transition-colors">
                                                {job.title}
                                            </h3>
                                        </div>
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#004DEB] group-hover:bg-[#004DEB] group-hover:text-white transition-colors">
                                            <Briefcase className="h-5 w-5" />
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap gap-2 text-xs text-[#64748B] mb-4">
                                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 font-medium">
                                            <MapPin className="h-3 w-3" />{' '}
                                            {job.location}
                                        </span>
                                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 font-medium">
                                            <Clock className="h-3 w-3" />{' '}
                                            {job.type}
                                        </span>
                                        {job.experience && (
                                            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 font-medium">
                                                <Sparkles className="h-3 w-3" />{' '}
                                                {job.experience}
                                            </span>
                                        )}
                                    </div>

                                    <p className="text-sm leading-relaxed text-[#64748B] mb-6">
                                        {job.description}
                                    </p>

                                    {Array.isArray(job.skills) &&
                                        job.skills.length > 0 && (
                                            <div className="flex flex-wrap gap-1.5">
                                                {job.skills.map((skill) => (
                                                    <span
                                                        key={skill}
                                                        className="rounded-md border border-[#DCE4F0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-semibold text-[#0F172A]"
                                                    >
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                </div>

                                <div className="mt-8 pt-6 border-t border-[#DCE4F0] flex items-center justify-between">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            selectRole(job);
                                            document
                                                .getElementById(
                                                    'application-form',
                                                )
                                                ?.scrollIntoView({
                                                    behavior: 'smooth',
                                                });
                                        }}
                                        className="inline-flex items-center gap-2 text-sm font-bold text-[#004DEB] transition-colors hover:text-[#0038B8]"
                                    >
                                        Apply for Position →
                                    </button>
                                    <span className="text-xs text-[#94A3B8] font-mono">
                                        {job.req_code || `REQ-${job.id}09`}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {/* Application Form */}
            <section
                id="application-form"
                className="bg-white px-6 py-24 border-t border-[#DCE4F0]"
            >
                <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-16">
                    <div>
                        {(content?.apply_badge ?? 'Direct Application') && (
                            <span className="inline-block rounded-full bg-[#E0FAFF] px-4 py-1 text-xs font-bold tracking-wider text-[#009FCE] uppercase border border-[#00D0F4]/40 mb-3">
                                {content?.apply_badge ?? 'Direct Application'}
                            </span>
                        )}
                        <h2 className="text-3xl font-extrabold sm:text-4xl text-[#0F172A]">
                            {content?.apply_heading ?? 'Start Your Application'}
                        </h2>
                        <p className="mt-4 text-base text-[#64748B] leading-relaxed">
                            {selectedJob
                                ? `You are applying for: ${selectedJob.title} (${selectedJob.department}). Tell us about your journey and attach your CV or portfolio.`
                                : (content?.apply_description ??
                                  'Select a position above, or submit a general inquiry to introduce yourself to our hiring team.')}
                        </p>

                        <div className="mt-8 space-y-4">
                            {highlights.map((item, idx) => (
                                <div
                                    key={idx}
                                    className="flex items-start gap-3"
                                >
                                    <CheckCircle2 className="h-5 w-5 text-[#059669] shrink-0 mt-0.5" />
                                    <p className="text-sm text-[#0F172A] font-medium">
                                        {item}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-3xl border border-[#DCE4F0] bg-[#F8FAFC] p-8 shadow-xs">
                        {submitted ? (
                            <div className="py-12 text-center">
                                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF2FF] text-[#059669]">
                                    <CheckCircle2 className="h-10 w-10" />
                                </div>
                                <h3 className="mt-5 text-2xl font-bold text-[#0F172A]">
                                    Application Received!
                                </h3>
                                <p className="mt-3 text-sm text-[#64748B] max-w-md mx-auto">
                                    Thank you for applying. Our recruitment team
                                    will review your submission and contact you
                                    via email shortly.
                                </p>
                                <button
                                    type="button"
                                    onClick={() => setSubmitted(false)}
                                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#004DEB] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#0038B8]"
                                >
                                    Submit Another Application
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-2">
                                        Position *
                                    </label>
                                    <select
                                        value={data.job_title}
                                        onChange={(e) => {
                                            const found =
                                                jobs.find(
                                                    (j) =>
                                                        j.title ===
                                                        e.target.value,
                                                ) ?? null;
                                            selectRole(found);
                                            setData('job_title', e.target.value);
                                        }}
                                        className="w-full rounded-xl border border-[#DCE4F0] bg-white px-4 py-3 text-sm font-semibold text-[#0F172A] shadow-xs focus:border-[#004DEB] focus:outline-none"
                                    >
                                        <option value="General Application">
                                            General Application
                                        </option>
                                        {jobs.map((j) => (
                                            <option key={j.id} value={j.title}>
                                                {j.title} ({j.department})
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-2">
                                            Full Name *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={data.name}
                                            onChange={(e) =>
                                                setData('name', e.target.value)
                                            }
                                            placeholder="Jane Doe"
                                            className="w-full rounded-xl border border-[#DCE4F0] bg-white px-4 py-3 text-sm text-[#0F172A] shadow-xs focus:border-[#004DEB] focus:outline-none focus:ring-1 focus:ring-[#004DEB]"
                                        />
                                        {errors.name && (
                                            <p className="mt-1 text-xs font-semibold text-red-600">
                                                {errors.name}
                                            </p>
                                        )}
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-2">
                                            Email Address *
                                        </label>
                                        <input
                                            type="email"
                                            required
                                            value={data.email}
                                            onChange={(e) =>
                                                setData('email', e.target.value)
                                            }
                                            placeholder="jane@example.com"
                                            className="w-full rounded-xl border border-[#DCE4F0] bg-white px-4 py-3 text-sm text-[#0F172A] shadow-xs focus:border-[#004DEB] focus:outline-none focus:ring-1 focus:ring-[#004DEB]"
                                        />
                                        {errors.email && (
                                            <p className="mt-1 text-xs font-semibold text-red-600">
                                                {errors.email}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-2">
                                            Phone Number
                                        </label>
                                        <input
                                            type="tel"
                                            value={data.phone}
                                            onChange={(e) =>
                                                setData('phone', e.target.value)
                                            }
                                            placeholder="+880 1XXXXXXXXX"
                                            className="w-full rounded-xl border border-[#DCE4F0] bg-white px-4 py-3 text-sm text-[#0F172A] shadow-xs focus:border-[#004DEB] focus:outline-none focus:ring-1 focus:ring-[#004DEB]"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-2">
                                            GitHub / LinkedIn / Portfolio URL
                                        </label>
                                        <input
                                            type="text"
                                            value={data.portfolio}
                                            onChange={(e) =>
                                                setData(
                                                    'portfolio',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="https://github.com/username"
                                            className="w-full rounded-xl border border-[#DCE4F0] bg-white px-4 py-3 text-sm text-[#0F172A] shadow-xs focus:border-[#004DEB] focus:outline-none focus:ring-1 focus:ring-[#004DEB]"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-2">
                                        Upload CV / Resume (PDF, DOC, DOCX)
                                    </label>
                                    <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-[#DCE4F0] bg-white px-4 py-3 text-sm text-[#64748B] hover:border-[#004DEB]">
                                        <Upload className="h-4 w-4 text-[#004DEB]" />
                                        <span className="truncate">
                                            {data.resume
                                                ? data.resume.name
                                                : 'Choose CV file (max 10 MB)'}
                                        </span>
                                        <input
                                            type="file"
                                            accept=".pdf,.doc,.docx"
                                            className="hidden"
                                            onChange={(e) =>
                                                setData(
                                                    'resume',
                                                    e.target.files?.[0] ?? null,
                                                )
                                            }
                                        />
                                    </label>
                                    {errors.resume && (
                                        <p className="mt-1 text-xs font-semibold text-red-600">
                                            {errors.resume}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-2">
                                        Cover Note / Highlighted Projects
                                    </label>
                                    <textarea
                                        rows={4}
                                        value={data.message}
                                        onChange={(e) =>
                                            setData('message', e.target.value)
                                        }
                                        placeholder="Briefly tell us what you enjoy building and what technologies you are currently excited about..."
                                        className="w-full rounded-xl border border-[#DCE4F0] bg-white px-4 py-3 text-sm text-[#0F172A] shadow-xs focus:border-[#004DEB] focus:outline-none focus:ring-1 focus:ring-[#004DEB]"
                                    />
                                </div>

                                <label className="flex items-start gap-2.5 text-xs text-[#475569]">
                                    <input
                                        type="checkbox"
                                        checked={data.consent}
                                        onChange={(e) => setData('consent', e.target.checked)}
                                        required
                                        className="mt-0.5 rounded border-[#DCE4F0]"
                                    />
                                    <span>
                                        I consent to Codlexa storing my application and CV privately for hiring review under our{' '}
                                        <a href="/privacy" className="font-semibold text-[#004DEB] underline">
                                            Privacy Policy
                                        </a>.
                                    </span>
                                </label>
                                {errors.consent && (
                                    <p className="mt-1 text-xs font-semibold text-red-600">
                                        {errors.consent}
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#004DEB] py-3.5 px-6 text-sm font-bold text-white shadow-md transition hover:bg-[#0038B8] disabled:opacity-60"
                                >
                                    <Send className="h-4 w-4" />
                                    {processing
                                        ? 'Submitting Application...'
                                        : 'Submit Application'}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </section>

            <SiteFooter />
        </div>
    );
}
