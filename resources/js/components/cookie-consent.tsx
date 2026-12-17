import { Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';

const STORAGE_KEY = 'codlexa_cookie_consent';

export default function CookieConsent() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (!saved) {
                setVisible(true);
            }
        } catch {
            // Ignore storage access errors
        }
    }, []);

    const accept = () => {
        try {
            localStorage.setItem(STORAGE_KEY, 'accepted');
        } catch {
            // Ignore
        }
        window.dispatchEvent(new Event('codlexa:cookie-consent-accepted'));
        setVisible(false);
    };

    const decline = () => {
        try {
            localStorage.setItem(STORAGE_KEY, 'essential');
        } catch {
            // Ignore
        }
        setVisible(false);
    };

    if (!visible) return null;

    return (
        <aside
            aria-label="Cookie consent"
            className="fixed bottom-4 left-4 right-4 z-[999] mx-auto max-w-2xl rounded-2xl border border-[#DCE4F0] bg-white/95 p-4 shadow-xl backdrop-blur-md sm:p-5"
        >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="text-xs leading-relaxed text-[#475569] sm:text-sm">
                    We use essential cookies to keep the site working and optional analytics cookies only with your consent. Read our{' '}
                    <Link
                        href="/cookies"
                        className="font-semibold text-[#004DEB] underline underline-offset-2"
                    >
                        Cookie Policy
                    </Link>{' '}
                    and{' '}
                    <Link
                        href="/privacy"
                        className="font-semibold text-[#004DEB] underline underline-offset-2"
                    >
                        Privacy Policy
                    </Link>
                    .
                </div>
                <div className="flex shrink-0 items-center gap-2">
                    <button
                        type="button"
                        onClick={decline}
                        className="rounded-lg border border-[#DCE4F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#475569] transition hover:bg-[#F8FAFC]"
                    >
                        Essential Only
                    </button>
                    <button
                        type="button"
                        onClick={accept}
                        className="rounded-lg bg-[#004DEB] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0038B8]"
                    >
                        Accept Analytics
                    </button>
                </div>
            </div>
        </aside>
    );
}
