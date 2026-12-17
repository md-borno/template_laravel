import { useForm } from '@inertiajs/react';
import { FormEvent } from 'react';
import Seo from '@/components/seo';
import SiteNavbar from '@/components/site-navbar';
import SiteFooter from '@/components/site-footer';

export default function ContactUs({ content }: { content?: any }) {
    const { data, setData, post, processing, errors, reset, wasSuccessful } =
        useForm({
            full_name: '',
            email: '',
            phone: '',
            company: '',
            inquiry_type: 'consultation',
            budget_range: '',
            timeline: '',
            subject: '',
            details: '',
            consent: false as boolean,
            website: '',
        });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post('/contact-us', {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    };

    const inputClass =
        'w-full rounded-xl border border-[#DCE4F0] bg-white px-4 py-3.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition focus:border-[#004DEB] focus:outline-none focus:ring-2 focus:ring-[#004DEB]/20';
    const errorClass = 'mt-1.5 text-xs font-semibold text-[#DC2626]';

    const address =
        content?.address ?? "Kuril Bishwa Road, Dhaka\nBangladesh";
    const email = content?.email ?? 'codlexa.info@gmail.com';
    const phone = content?.phone ?? '+880 1706-144654 (Phone / WhatsApp)';
    const hours = content?.hours ?? 'Bangladesh & International Clients';
    const socials = content?.socials ?? {};
    const mapEmbedUrl = content?.map_embed_url ?? '';

    return (
        <div className="flex min-h-screen flex-col bg-[#F8FAFC]">
            <Seo
                title={
                    content?.seo_title ||
                    'Contact CODLEXA | Start Your Next Software Project'
                }
                description={
                    content?.seo_description ||
                    'Connect with CODLEXA today. Discuss your software project requirements, request a consultation, or partner with our expert engineering team.'
                }
            />
            <SiteNavbar />

            <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-16 sm:px-6 lg:px-8 pt-24">
                <div className="mx-auto mb-14 max-w-2xl text-center">
                    {(content?.badge ?? 'Get a Free Consultation') && (
                        <span className="inline-flex rounded-full bg-[#EAF2FF] px-4 py-1 text-xs font-bold tracking-widest text-[#004DEB] uppercase border border-[#DCE4F0]">
                            {content?.badge ?? 'Get a Free Consultation'}
                        </span>
                    )}
                    <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
                        {content?.heading ??
                            'Let’s Solve Your Business Bottleneck'}
                    </h1>
                    <p className="mt-4 text-base leading-relaxed text-[#64748B] sm:text-lg">
                        {content?.description ??
                            'Tell us what is manual, slow, or scattered in your workflow—or ask for a demo of Codlexa Doctor or Camview. We serve clients in Bangladesh and internationally.'}
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
                    {/* Left Column: Contact Info & Socials */}
                    <div className="flex flex-col justify-between space-y-8 rounded-2xl bg-[#0F172A] border border-[#334155] p-8 text-white shadow-xl lg:col-span-5 lg:p-10">
                        <div>
                            <h2 className="text-2xl font-bold tracking-tight text-white">
                                {content?.info_heading ?? 'Contact Information'}
                            </h2>
                            <p className="mt-2 text-sm text-slate-300">
                                {content?.info_subtitle ??
                                    'Feel free to reach out via any of our channels or drop by our office.'}
                            </p>

                            <dl className="mt-8 space-y-6">
                                {address && (
                                    <div className="flex items-start gap-4">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15">
                                            <svg
                                                className="h-5 w-5 text-[#00D0F4]"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                                strokeWidth={2}
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                                />
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                                />
                                            </svg>
                                        </div>
                                        <div>
                                            <dt className="text-xs font-medium uppercase tracking-wider text-slate-400">
                                                Headquarters
                                            </dt>
                                            <dd className="mt-1 text-sm text-slate-100 whitespace-pre-line">
                                                {address}
                                            </dd>
                                        </div>
                                    </div>
                                )}

                                {email && (
                                    <div className="flex items-start gap-4">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15">
                                            <svg
                                                className="h-5 w-5 text-blue-300"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                                strokeWidth={2}
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                                />
                                            </svg>
                                        </div>
                                        <div>
                                            <dt className="text-xs font-medium uppercase tracking-wider text-slate-400">
                                                Direct Email
                                            </dt>
                                            <dd className="mt-1 text-sm text-slate-100">
                                                <a
                                                    href={`mailto:${email}`}
                                                    className="transition hover:text-blue-300"
                                                >
                                                    {email}
                                                </a>
                                            </dd>
                                        </div>
                                    </div>
                                )}

                                {phone && (
                                    <div className="flex items-start gap-4">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15">
                                            <svg
                                                className="h-5 w-5 text-blue-300"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                                strokeWidth={2}
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                                />
                                            </svg>
                                        </div>
                                        <div>
                                            <dt className="text-xs font-medium uppercase tracking-wider text-slate-400">
                                                Call Us
                                            </dt>
                                            <dd className="mt-1 text-sm text-slate-100">
                                                <a
                                                    href={`tel:${phone.replace(/[^+\d]/g, '')}`}
                                                    className="transition hover:text-blue-300"
                                                >
                                                    {phone}
                                                </a>
                                            </dd>
                                        </div>
                                    </div>
                                )}

                                {hours && (
                                    <div className="flex items-start gap-4">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15">
                                            <svg
                                                className="h-5 w-5 text-blue-300"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                                strokeWidth={2}
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                                />
                                            </svg>
                                        </div>
                                        <div>
                                            <dt className="text-xs font-medium uppercase tracking-wider text-slate-400">
                                                Availability
                                            </dt>
                                            <dd className="mt-1 text-sm text-slate-100">
                                                {hours}
                                            </dd>
                                        </div>
                                    </div>
                                )}
                            </dl>
                        </div>

                        {/* Social Links */}
                        <div className="border-t border-white/15 pt-6">
                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                Connect with us
                            </p>
                            <div className="mt-4 flex items-center space-x-3">
                                {socials.twitter && (
                                    <a
                                        href={socials.twitter}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-blue-600 hover:text-white"
                                        aria-label="Twitter / X"
                                    >
                                        <svg
                                            className="h-4 w-4 fill-current"
                                            viewBox="0 0 24 24"
                                        >
                                            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                        </svg>
                                    </a>
                                )}

                                {socials.linkedin && (
                                    <a
                                        href={socials.linkedin}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-blue-600 hover:text-white"
                                        aria-label="LinkedIn"
                                    >
                                        <svg
                                            className="h-4 w-4 fill-current"
                                            viewBox="0 0 24 24"
                                        >
                                            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                                        </svg>
                                    </a>
                                )}

                                {socials.github && (
                                    <a
                                        href={socials.github}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-blue-600 hover:text-white"
                                        aria-label="GitHub"
                                    >
                                        <svg
                                            className="h-4 w-4 fill-current"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                fillRule="evenodd"
                                                clipRule="evenodd"
                                                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                                            />
                                        </svg>
                                    </a>
                                )}

                                {socials.instagram && (
                                    <a
                                        href={socials.instagram}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-blue-600 hover:text-white"
                                        aria-label="Instagram"
                                    >
                                        <svg
                                            className="h-4 w-4 fill-current"
                                            viewBox="0 0 24 24"
                                        >
                                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                        </svg>
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Contact Form */}
                    <div className="rounded-2xl border border-[#DCE4F0] bg-white p-8 shadow-xl shadow-[#004DEB]/5 lg:col-span-7 lg:p-10">
                        {wasSuccessful && (
                            <div className="mb-6 flex items-center gap-3 rounded-xl border border-[#059669]/30 bg-[#059669]/10 p-4 text-sm font-medium text-[#059669]">
                                <svg
                                    className="h-5 w-5 shrink-0 text-[#059669]"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M5 13l4 4L19 7"
                                    />
                                </svg>
                                <span>
                                    Thank you! Your message has been sent. We
                                    will get back to you shortly.
                                </span>
                            </div>
                        )}

                        <form onSubmit={submit} className="space-y-6">
                            <input
                                type="text"
                                name="website"
                                value={data.website}
                                onChange={(e) => setData('website', e.target.value)}
                                className="hidden"
                                tabIndex={-1}
                                autoComplete="off"
                            />
                            <div className="grid gap-6 md:grid-cols-2">
                                <div>
                                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                                        Full Name{' '}
                                        <span className="text-[#DC2626]">
                                            *
                                        </span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Your full name"
                                        className={inputClass}
                                        value={data.full_name}
                                        onChange={(e) =>
                                            setData('full_name', e.target.value)
                                        }
                                        required
                                    />
                                    {errors.full_name && (
                                        <p className={errorClass}>
                                            {errors.full_name}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                                        Inquiry Type
                                    </label>
                                    <select
                                        className={inputClass}
                                        value={data.inquiry_type}
                                        onChange={(e) =>
                                            setData('inquiry_type', e.target.value)
                                        }
                                    >
                                        <option value="consultation">Get a Free Consultation</option>
                                        <option value="project">Project Inquiry</option>
                                        <option value="quote">Request a Quote</option>
                                        <option value="partnership">Partnership Inquiry</option>
                                        <option value="general">General Contact</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid gap-6 md:grid-cols-2">
                                <div>
                                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                                        Email Address{' '}
                                        <span className="text-[#DC2626]">
                                            *
                                        </span>
                                    </label>
                                    <input
                                        type="email"
                                        placeholder="name@company.com"
                                        className={inputClass}
                                        value={data.email}
                                        onChange={(e) =>
                                            setData('email', e.target.value)
                                        }
                                        required
                                    />
                                    {errors.email && (
                                        <p className={errorClass}>
                                            {errors.email}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                                        Phone / WhatsApp
                                    </label>
                                    <input
                                        type="tel"
                                        placeholder="+880 17XX-XXXXXX"
                                        className={inputClass}
                                        value={data.phone}
                                        onChange={(e) =>
                                            setData('phone', e.target.value)
                                        }
                                    />
                                    {errors.phone && (
                                        <p className={errorClass}>
                                            {errors.phone}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="grid gap-6 md:grid-cols-3">
                                <div>
                                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                                        Company / Clinic
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Organisation name"
                                        className={inputClass}
                                        value={data.company}
                                        onChange={(e) =>
                                            setData('company', e.target.value)
                                        }
                                    />
                                </div>
                                <div>
                                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                                        Budget Range (Optional)
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="e.g. Custom quote"
                                        className={inputClass}
                                        value={data.budget_range}
                                        onChange={(e) =>
                                            setData('budget_range', e.target.value)
                                        }
                                    />
                                </div>
                                <div>
                                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                                        Target Timeline
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="e.g. 1–2 months"
                                        className={inputClass}
                                        value={data.timeline}
                                        onChange={(e) =>
                                            setData('timeline', e.target.value)
                                        }
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                                    Subject
                                </label>
                                <input
                                    type="text"
                                    placeholder="How can Codlexa help?"
                                    className={inputClass}
                                    value={data.subject}
                                    onChange={(e) =>
                                        setData('subject', e.target.value)
                                    }
                                />
                                {errors.subject && (
                                    <p className={errorClass}>
                                        {errors.subject}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                                    Message / Details{' '}
                                    <span className="text-[#DC2626]">*</span>
                                </label>
                                <textarea
                                    rows={5}
                                    placeholder="Tell us about your project or what you need assistance with..."
                                    className={inputClass}
                                    value={data.details}
                                    onChange={(e) =>
                                        setData('details', e.target.value)
                                    }
                                    required
                                />
                                {errors.details && (
                                    <p className={errorClass}>
                                        {errors.details}
                                    </p>
                                )}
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
                                    I agree to Codlexa storing my inquiry details to respond to my request, as described in the{' '}
                                    <a href="/privacy" className="font-semibold text-[#004DEB] underline">
                                        Privacy Policy
                                    </a>.
                                </span>
                            </label>
                            {errors.consent && <p className={errorClass}>{errors.consent}</p>}

                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#004DEB] px-6 py-4 text-sm font-bold text-white shadow-md shadow-[#004DEB]/25 transition duration-150 ease-in-out hover:bg-[#0038B8] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#004DEB]/50 disabled:cursor-not-allowed disabled:bg-[#E2E8F0] disabled:text-[#94A3B8]"
                            >
                                {processing ? (
                                    <span>Sending your message...</span>
                                ) : (
                                    <>
                                        <span>Send Message</span>
                                        <svg
                                            className="h-4 w-4"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                            strokeWidth={2}
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M14 5l7 7m0 0l-7 7m7-7H3"
                                            />
                                        </svg>
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>

                {mapEmbedUrl && (
                    <div className="mt-16 overflow-hidden rounded-2xl border border-[#DCE4F0] bg-white p-2 shadow-sm">
                        <iframe
                            title="Office Location Map"
                            src={mapEmbedUrl}
                            className="h-80 w-full rounded-xl border-0"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                )}
            </main>

            <SiteFooter />
        </div>
    );
}
