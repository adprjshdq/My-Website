import { useLang } from '../i18n/useLang.js';

const OPTIONS = [
    { code: 'id', label: 'ID', full: 'Bahasa Indonesia' },
    { code: 'en', label: 'EN', full: 'English' },
];

/* Toggle ID | EN. Dipakai di navbar desktop, drawer mobile, dan halaman CV. */
export default function LanguageToggle({ className = '', variant = 'default' }) {
    const { lang, setLang, t } = useLang();

    if (variant === 'pill') {
        return (
            <div
                role="group"
                aria-label={t.nav.language}
                className={`inline-flex items-center rounded-full bg-night p-1 border border-night-line shadow-sm font-mono text-[11px] uppercase tracking-wider ${className}`}
            >
                {OPTIONS.map((option) => {
                    const isActive = lang === option.code;

                    return (
                        <button
                            key={option.code}
                            type="button"
                            onClick={() => setLang(option.code)}
                            aria-pressed={isActive}
                            title={option.full}
                            className={`rounded-full px-3 py-1.5 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${isActive
                                ? 'bg-white text-neutral-900 font-bold shadow-sm'
                                : 'text-night-muted hover:text-night-fg'
                                }`}
                        >
                            {option.label}
                        </button>
                    );
                })}
            </div>
        );
    }

    return (
        <div
            role="group"
            aria-label={t.nav.language}
            className={`inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest ${className}`}
        >
            {OPTIONS.map((option, index) => {
                const isActive = lang === option.code;

                return (
                    <span key={option.code} className="inline-flex items-center gap-1">
                        {index > 0 && (
                            <span aria-hidden="true" className="text-fg-subtle">
                                |
                            </span>
                        )}
                        <button
                            type="button"
                            onClick={() => setLang(option.code)}
                            aria-pressed={isActive}
                            title={option.full}
                            className={`rounded-sm px-0.5 py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg/40 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas ${
                                isActive
                                    ? 'font-bold text-fg'
                                    : 'text-fg-subtle hover:text-fg'
                            }`}
                        >
                            {option.label}
                        </button>
                    </span>
                );
            })}
        </div>
    );
}
