import { useState } from 'react';
import { getMilestones } from '../data/journey.js';
import { useLang } from '../i18n/useLang.js';

export default function Journey() {
    const { lang, t } = useLang();
    const milestones = getMilestones(lang);
    const [expandedKey, setExpandedKey] = useState(null);

    const toggleItem = (key) => {
        setExpandedKey((prev) => (prev === key ? null : key));
    };

    return (
        <section id="journey" className="py-16 md:py-24 px-6 md:px-16 max-w-7xl mx-auto border-t border-line">
            {/* Header Journey (Centered seperti referensi) */}
            <div data-reveal className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
                <span className="text-xs font-mono tracking-widest uppercase text-fg-subtle">
                    {t.journey.kicker}
                </span>
                <h2 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tight mt-2">
                    {t.journey.titleLine1}{' '}
                    <span className="text-accent-text">
                        {t.journey.titleLine2}
                    </span>
                </h2>
                <p className="text-fg-muted text-sm md:text-base font-light mt-3">
                    {t.journey.intro}
                </p>
            </div>

            {/* Vertical Alternating Timeline */}
            <div className="relative max-w-5xl mx-auto">
                {/* Garis vertikal utama: di kiri pada mobile, di tengah pada desktop */}
                <div
                    aria-hidden="true"
                    className="absolute left-3.5 md:left-1/2 top-2 bottom-2 w-[2px] -translate-x-1/2 bg-line"
                />

                <ol className="space-y-8 md:space-y-12">
                    {milestones.map((item, index) => {
                        const itemKey = `${item.period}-${item.role}`;
                        const isRight = index % 2 === 0;
                        const isExpanded = expandedKey === itemKey;

                        return (
                            <li
                                key={itemKey}
                                data-reveal
                                style={{ '--reveal-delay': `${index * 90}ms` }}
                                className="relative pl-11 md:pl-0 md:grid md:grid-cols-2 md:gap-12 items-start"
                            >
                                {/* Node bulat double-ring di atas garis timeline */}
                                <span
                                    aria-hidden="true"
                                    className="absolute left-3.5 md:left-1/2 top-7 -translate-x-1/2 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-canvas border-2 border-accent shadow-sm"
                                >
                                    {index === 0 && (
                                        <span className="absolute inline-flex h-full w-full rounded-full bg-accent/50 motion-safe:animate-ping" />
                                    )}
                                    <span className="relative h-2.5 w-2.5 rounded-full bg-accent" />
                                </span>

                                {/* Kartu Milestone (bergantian kanan-kiri di desktop) */}
                                <div
                                    className={
                                        isRight
                                            ? 'md:col-start-2 md:pl-4'
                                            : 'md:col-start-1 md:pr-4'
                                    }
                                >
                                    <article className="bg-surface p-6 md:p-7 rounded-2xl border border-line shadow-sm hover:border-fg/35 hover:shadow-md transition-all duration-300">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <span className="font-mono text-xs font-semibold text-fg dark:text-accent-text">
                                                {item.period}
                                            </span>
                                            <span className="font-mono text-[10px] uppercase tracking-widest text-fg-subtle">
                                                // {item.kind}
                                            </span>
                                        </div>

                                        <h3 className="text-lg md:text-xl font-bold tracking-tight text-fg mt-2">
                                            {item.role}{' '}
                                            <span className="font-normal text-fg-subtle">
                                                @ {item.organization}
                                            </span>
                                        </h3>

                                        <p className="mt-2.5 text-fg-muted text-sm font-light leading-relaxed">
                                            {item.description}
                                        </p>

                                        {/* Detail tambahan saat tombol pill dibuka */}
                                        {isExpanded && item.highlights?.length > 0 && (
                                            <div className="mt-4 pt-4 border-t border-line space-y-3 animate-[fadeIn_0.25s_ease-out]">
                                                <ul className="space-y-1.5 text-xs md:text-sm text-fg-muted font-light list-disc pl-4">
                                                    {item.highlights.map((point) => (
                                                        <li key={point}>{point}</li>
                                                    ))}
                                                </ul>
                                                {item.link && (
                                                    <a
                                                        href={item.link.href}
                                                        className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-fg dark:text-accent-text hover:underline"
                                                    >
                                                        {item.link.label} <span aria-hidden="true">↗</span>
                                                    </a>
                                                )}
                                            </div>
                                        )}

                                        {/* Tombol Pill "Learn More / Selengkapnya" */}
                                        <div className="mt-5">
                                            <button
                                                type="button"
                                                onClick={() => toggleItem(itemKey)}
                                                aria-expanded={isExpanded}
                                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-surface-muted text-fg border border-line hover:bg-accent hover:text-accent-ink hover:border-accent active:scale-[0.97] transition-all duration-200 cursor-pointer"
                                            >
                                                {isExpanded ? t.journey.showLess : t.journey.learnMore}
                                                <span
                                                    aria-hidden="true"
                                                    className={`transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                                                >
                                                    ↓
                                                </span>
                                            </button>
                                        </div>
                                    </article>
                                </div>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </section>
    );
}
