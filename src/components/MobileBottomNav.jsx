import { useEffect, useState } from 'react';
import fotoAdipraja from '../assets/foto-hero.png';
import useActiveSection from '../hooks/useActiveSection';
import { useLang } from '../i18n/useLang.js';

/**
 * Floating bottom navigation dock khusus tampilan mobile (< 768px).
 * Tersembunyi di tablet, laptop, dan desktop (`md:hidden`).
 */
export default function MobileBottomNav() {
    const { t } = useLang();
    const [assistantOpen, setAssistantOpen] = useState(false);

    const isCertificatesPage = window.location.pathname.replace(/\/$/, '') === '/certificates';
    const activeSection = useActiveSection(['about', 'projects', 'expertise', 'journey', 'contact']);
    const active = isCertificatesPage ? '' : (activeSection || 'home');

    useEffect(() => {
        const onAssistantVisibility = (event) => setAssistantOpen(Boolean(event.detail));
        window.addEventListener('assistant:visibility', onAssistantVisibility);
        return () => window.removeEventListener('assistant:visibility', onAssistantVisibility);
    }, []);

    if (assistantOpen) return null;

    const handleHomeClick = (event) => {
        if (isCertificatesPage) return;
        event.preventDefault();
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
        window.history.replaceState(null, '', '/');
    };

    const items = [
        {
            id: 'home',
            label: t.nav.home,
            href: '/',
            onClick: handleHomeClick,
            renderIcon: (isActive) => (
                <svg aria-hidden="true" className="h-5 w-5" fill={isActive ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m3 10.5 9-7.5 9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1v-9.5Z" />
                </svg>
            ),
        },
        {
            id: 'projects',
            label: t.nav.projects,
            href: isCertificatesPage ? '/#projects' : '#projects',
            renderIcon: (isActive) => (
                <svg aria-hidden="true" className="h-5 w-5" fill={isActive ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <rect x="3.5" y="4.5" width="17" height="15" rx="3" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="m10 9.5 5 2.5-5 2.5v-5Z" fill={isActive ? 'var(--night)' : 'currentColor'} stroke="none" />
                </svg>
            ),
        },
        {
            id: 'contact',
            label: t.nav.contact,
            href: isCertificatesPage ? '/#contact' : '#contact',
            hasDot: true,
            renderIcon: (isActive) => (
                <svg aria-hidden="true" className="h-5 w-5" fill={isActive ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 3 10 14M21 3l-7 18-4-7-7-4 18-7Z" />
                </svg>
            ),
        },
        {
            id: 'expertise',
            label: t.nav.expertise,
            href: isCertificatesPage ? '/#expertise' : '#expertise',
            renderIcon: () => (
                <svg aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m8 9-4 3 4 3m8-6 4 3-4 3m-5 2 2-10" />
                </svg>
            ),
        },
        {
            id: 'about',
            label: t.nav.about,
            href: isCertificatesPage ? '/#about' : '#about',
            isAvatar: true,
            renderIcon: (isActive) => (
                <img
                    src={fotoAdipraja}
                    alt=""
                    className={`h-7 w-7 rounded-full object-cover object-top bg-surface-muted transition ${isActive ? 'ring-2 ring-accent' : 'ring-1 ring-white/35'
                        }`}
                />
            ),
        },
    ];

    return (
        <nav
            aria-label={t.nav.mobileLabel}
            className="md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[min(92vw,23rem)]"
        >
            <div className="flex items-center justify-between rounded-full bg-night/95 backdrop-blur-md border border-night-line px-2.5 py-2 shadow-[0_14px_40px_rgba(0,0,0,0.45)]">
                {items.map((item) => {
                    const isActive = active === item.id;

                    return (
                        <a
                            key={item.id}
                            href={item.href}
                            onClick={item.onClick}
                            aria-label={item.label}
                            aria-current={isActive ? 'location' : undefined}
                            className={`relative flex h-11 items-center justify-center rounded-full transition-all duration-200 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${item.isAvatar ? 'px-3' : 'w-12'
                                } ${isActive
                                    ? 'bg-white/14 text-accent-text'
                                    : 'text-night-fg/80 hover:text-night-fg'
                                }`}
                        >
                            {item.renderIcon(isActive)}
                            {item.hasDot && (
                                <span
                                    aria-hidden="true"
                                    className="absolute right-2.5 bottom-2.5 h-2 w-2 rounded-full bg-accent ring-2 ring-night"
                                />
                            )}
                        </a>
                    );
                })}
            </div>
        </nav>
    );
}
