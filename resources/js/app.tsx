import { createInertiaApp } from '@inertiajs/react';
import CookieConsent from '@/components/cookie-consent';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { initializeTheme } from '@/hooks/use-appearance';
import AppLayout from '@/layouts/app-layout';
import AuthLayout from '@/layouts/auth-layout';
import SettingsLayout from '@/layouts/settings/layout';

const appName = import.meta.env.VITE_APP_NAME || 'CODLEXA';

void createInertiaApp({
    title: (title) =>
        title
            ? title.includes(appName)
                ? title
                : `${title} | ${appName}`
            : appName,
    layout: (name) => {
        switch (true) {
            case name === 'welcome':
                return null;
            case name.startsWith('site/'):
                return null;
            case name.startsWith('auth/'):
                return AuthLayout;
            case name.startsWith('settings/'):
                return [AppLayout, SettingsLayout];
            default:
                return AppLayout;
        }
    },
    strictMode: true,
    withApp(app) {
        const isAdminRoute =
            typeof window !== 'undefined' &&
            /^\/(dashboard|settings|user-messages|login|register)/.test(
                window.location.pathname,
            );

        return (
            <TooltipProvider delayDuration={0}>
                {app}
                {!isAdminRoute && <CookieConsent />}
                <Toaster />
            </TooltipProvider>
        );
    },
    progress: {
        color: '#4B5563',
    },
});

// Keep the document in light mode, regardless of browser or saved preferences.
initializeTheme();
