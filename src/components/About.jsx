import { useLang } from '../i18n/useLang.js';

export default function About() {
    const { t } = useLang();

    return (
        <section id="about" className="py-16 md:py-24 px-6 md:px-16 max-w-7xl mx-auto border-t border-line">
            {/* Header Centered (seragam dengan section lain) */}
            <div data-reveal className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
                <span className="text-xs font-mono tracking-widest uppercase text-fg-subtle">
                    {t.about.kicker}
                </span>

                <h2 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tight mt-2">
                    {t.about.titleLine1}{' '}
                    <span className="text-accent-text">
                        {t.about.titleLine2}
                    </span>
                </h2>
            </div>

            {/* Bento Layout: Kartu Bio Utama + 3 Kartu Info */}
            <div className="max-w-4xl mx-auto space-y-4">
                <div
                    data-reveal
                    style={{ '--reveal-delay': '80ms' }}
                    className="rounded-2xl border border-line bg-surface p-6 md:p-8 shadow-sm space-y-4 text-fg-muted text-sm md:text-base font-light leading-relaxed"
                >
                    {t.about.paragraphs.map((paragraph) => (
                        <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                    ))}
                </div>

                {/* 3 Kartu Info Singkat */}
                <div
                    data-reveal
                    style={{ '--reveal-delay': '160ms' }}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-4"
                >
                    {/* Campus */}
                    <div className="group rounded-2xl border border-line bg-surface-muted/80 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-fg/35 hover:bg-surface">
                        <div className="flex items-center justify-between mb-3">
                            <span className="font-mono text-[11px] uppercase tracking-widest text-fg-subtle">
                                {t.about.campusLabel}
                            </span>
                            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-canvas text-fg-muted transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
                                <svg aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m12 3 9 4.5-9 4.5-9-4.5L12 3Zm-6 6.5v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5" />
                                </svg>
                            </span>
                        </div>
                        <p className="font-mono text-xs font-semibold text-fg leading-snug">
                            {t.about.campusValue}
                        </p>
                    </div>

                    {/* Focus */}
                    <div className="group rounded-2xl border border-line bg-surface-muted/80 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-fg/35 hover:bg-surface">
                        <div className="flex items-center justify-between mb-3">
                            <span className="font-mono text-[11px] uppercase tracking-widest text-fg-subtle">
                                {t.about.focusLabel}
                            </span>
                            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-canvas text-fg-muted transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
                                <svg aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m8 9-4 3 4 3m8-6 4 3-4 3m-5 2 2-10" />
                                </svg>
                            </span>
                        </div>
                        <p className="font-mono text-xs font-semibold text-fg leading-snug">
                            {t.about.focusValue}
                        </p>
                    </div>

                    {/* Status */}
                    <div className="group rounded-2xl border border-line bg-surface-muted/80 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-fg/35 hover:bg-surface">
                        <div className="flex items-center justify-between mb-3">
                            <span className="font-mono text-[11px] uppercase tracking-widest text-fg-subtle">
                                {t.about.statusLabel}
                            </span>
                            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-canvas">
                                <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                                    <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400/75 motion-safe:animate-ping" />
                                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                                </span>
                            </span>
                        </div>
                        <p className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400 leading-snug">
                            {t.about.statusValue}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
