import { useCallback, useEffect, useRef, useState } from 'react';
import ScrollProgress from './ScrollProgress';
import MobileMenu from './MobileMenu';
import LanguageToggle from './LanguageToggle';
import ThemeToggle from './ThemeToggle';
import useActiveSection from '../hooks/useActiveSection';
import { useLang } from '../i18n/useLang.js';

/* id section sengaja tetap bahasa Inggris dan tidak ikut berubah saat bahasa
   diganti, supaya anchor serta indikator menu aktif tetap bekerja. */
const NAV_ITEMS = [
    { id: 'home', key: 'home' },
    { id: 'about', key: 'about' },
    { id: 'projects', key: 'projects' },
    { id: 'expertise', key: 'expertise' },
    { id: 'certificates', key: 'certificates' },
    { id: 'journey', key: 'journey' },
];

export default function Navbar() {
    const { t } = useLang();

    // 'contact' ikut dipantau supaya tidak ada menu yang tetap terlihat aktif
    // saat pengunjung sudah berada di area footer/kontak.
    const isCertificatesPage = window.location.pathname.replace(/\/$/, '') === '/certificates';
    const activeSection = useActiveSection([
        ...NAV_ITEMS.filter((item) => item.id !== 'certificates' && item.id !== 'home').map((item) => item.id),
        'contact',
    ]);
    const active = isCertificatesPage ? 'certificates' : (activeSection || 'home');
    const isContact = active === 'contact';

    const [menuOpen, setMenuOpen] = useState(false);
    const toggleRef = useRef(null);
    const closeMenu = useCallback(() => setMenuOpen(false), []);

    const items = NAV_ITEMS.map((item) => ({
        ...item,
        label: t.nav[item.key],
        href:
            item.id === 'home'
                ? '/'
                : item.id === 'certificates'
                  ? '/certificates'
                  : isCertificatesPage
                    ? `/#${item.id}`
                    : `#${item.id}`,
    }));

    // Tutup drawer otomatis ketika layar melebar ke ukuran desktop,
    // supaya tidak ada dua navigasi aktif sekaligus.
    useEffect(() => {
        if (!menuOpen) return undefined;

        const query = window.matchMedia('(min-width: 1024px)');
        const handleChange = (event) => {
            if (event.matches) setMenuOpen(false);
        };

        query.addEventListener('change', handleChange);
        return () => query.removeEventListener('change', handleChange);
    }, [menuOpen]);

    const handleHomeClick = (event) => {
        if (isCertificatesPage) return;
        event.preventDefault();
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
        window.history.replaceState(null, '', '/');
    };

    return (
        <>
            <header
                data-active={active || undefined}
                className="w-full px-6 md:px-12 py-5 flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-4 sticky top-0 bg-canvas/80 backdrop-blur-md z-50"
            >
                {/* 1. Logo Teks "ADIPRAJA" */}
                <a
                    href="/"
                    className="lg:justify-self-start font-bold tracking-wider text-sm md:text-base uppercase text-fg rounded-sm transition hover:text-accent-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg/40 focus-visible:ring-offset-4 focus-visible:ring-offset-canvas"
                >
                    ADIPRAJA
                </a>

                {/* 2. Kapsul Menu Navigasi (presisi di tengah pada desktop) */}
                <nav
                    aria-label={t.nav.mainLabel}
                    className="hidden lg:flex lg:justify-self-center items-center gap-1 rounded-full bg-night p-1.5 border border-night-line shadow-md"
                >
                    {items.map(({ id, label, href }) => {
                        const isActive = active === id;

                        return (
                            <a
                                key={id}
                                href={href}
                                onClick={id === 'home' ? handleHomeClick : undefined}
                                aria-current={isActive ? 'location' : undefined}
                                className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-[11px] font-medium tracking-wider transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${isActive
                                    ? 'bg-white text-neutral-900 font-semibold shadow-sm'
                                    : 'text-night-muted hover:text-night-fg'
                                    }`}
                            >
                                {label}
                            </a>
                        );
                    })}
                </nav>

                {/* 3. Tombol Kanan: Language Pill, Theme Pill, Contact Pill */}
                <div className="lg:justify-self-end flex items-center gap-2.5 md:gap-3">
                    <LanguageToggle variant="pill" />
                    <ThemeToggle variant="pill" className="hidden md:inline-flex" />

                    <a
                        href={isCertificatesPage ? '/#contact' : '#contact'}
                        aria-current={isContact ? 'location' : undefined}
                        className={`hidden md:inline-flex whitespace-nowrap items-center gap-1.5 rounded-full bg-night text-night-fg border border-night-line px-5 py-2.5 text-xs font-semibold tracking-wider shadow-md transition-all duration-200 hover:bg-accent hover:text-accent-ink hover:border-accent active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg/50 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas ${isContact ? 'ring-2 ring-accent/60' : ''
                            }`}
                    >
                        {t.nav.contact}
                        <svg aria-hidden="true" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M7 17 17 7M9 7h8v8" />
                        </svg>
                    </a>

                    <button
                        ref={toggleRef}
                        type="button"
                        onClick={() => setMenuOpen((isOpen) => !isOpen)}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-menu"
                        aria-haspopup="dialog"
                        aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
                        className="lg:hidden relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-night text-night-fg border border-night-line shadow-sm transition-colors before:absolute before:-inset-1 before:content-[''] hover:border-accent hover:text-accent-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg/40 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                    >
                        <span aria-hidden="true" className="flex flex-col items-end gap-[5px]">
                            <span className="block h-[1.5px] w-5 bg-current" />
                            <span className="block h-[1.5px] w-3.5 bg-current" />
                        </span>
                    </button>
                </div>

                {/* 4. Progress bar scroll (menempel di tepi bawah header) */}
                <ScrollProgress />
            </header>

            <MobileMenu
                id="mobile-menu"
                open={menuOpen}
                onClose={closeMenu}
                items={items.filter((item) => item.id !== 'home')}
                active={active}
                returnFocusRef={toggleRef}
            />
        </>
    );
}
