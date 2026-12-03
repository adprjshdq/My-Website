import { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import VideoPlayer from './VideoPlayer';
import { formatDuration } from '../data/videos';
import { useLang } from '../i18n/useLang.js';

export default function CaseStudyModal({ project, onClose, returnFocusRef }) {
    const { t } = useLang();
    const panelRef = useRef(null);
    const titleId = useId();
    const descId = useId();

    useEffect(() => {
        if (!project) return undefined;

        const { style } = document.body;
        const scrollY = window.scrollY;
        const previous = {
            position: style.position,
            top: style.top,
            left: style.left,
            right: style.right,
            width: style.width,
            overflow: style.overflow,
        };

        style.position = 'fixed';
        style.top = `-${scrollY}px`;
        style.left = '0';
        style.right = '0';
        style.width = '100%';
        style.overflow = 'hidden';

        const trigger = returnFocusRef?.current;

        const focusTimer = window.setTimeout(() => {
            panelRef.current?.focus({ preventScroll: true });
        }, 60);

        const focusables = () => [
            ...(panelRef.current?.querySelectorAll('a[href], button:not([disabled])') ?? []),
        ];

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                onClose();
                return;
            }

            if (event.key !== 'Tab') return;

            const nodes = focusables();
            if (!nodes.length) return;

            const first = nodes[0];
            const last = nodes[nodes.length - 1];
            const activeEl = document.activeElement;

            if (event.shiftKey && (activeEl === first || activeEl === panelRef.current)) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && activeEl === last) {
                event.preventDefault();
                first.focus();
            }
        };

        document.addEventListener('keydown', handleKeyDown);

        return () => {
            window.clearTimeout(focusTimer);
            document.removeEventListener('keydown', handleKeyDown);

            Object.assign(style, previous);
            window.scrollTo({ top: scrollY, behavior: 'instant' });

            if (trigger && trigger.offsetParent !== null) {
                trigger.focus({ preventScroll: true });
            }
        };
        // Cukup bergantung pada proyek yang dibuka; modal di-mount/unmount bersamaan.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [project]);

    if (!project) return null;

    return createPortal(
        <div className="fixed inset-0 z-[70] flex items-end justify-center md:items-center md:p-6">
            <div
                aria-hidden="true"
                onClick={onClose}
                className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-[fadeIn_200ms_ease-out]"
            />

            <div
                ref={panelRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                aria-describedby={descId}
                tabIndex={-1}
                className="relative flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-2xl bg-canvas shadow-2xl dark:bg-surface outline-none animate-[modalIn_260ms_cubic-bezier(0.16,1,0.3,1)] md:max-h-[88vh] md:max-w-3xl md:rounded-2xl"
            >
                <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 md:px-8">
                    <div className="min-w-0">
                        <span className="block font-mono text-[10px] uppercase tracking-widest text-fg-subtle">
                            {project.id} / {project.category} · {project.year}
                        </span>
                        <h2
                            id={titleId}
                            className="mt-1 text-xl font-extrabold uppercase leading-tight tracking-tight md:text-2xl"
                        >
                            {project.title}
                        </h2>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label={t.caseStudy.close}
                        className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-fg/15 text-fg transition-colors hover:bg-fg hover:text-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg/40 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                    >
                        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                            <path d="M6 6l12 12M18 6L6 18" />
                        </svg>
                    </button>
                </div>

                <div className="overflow-y-auto overscroll-contain px-5 pb-8 md:px-8">
                    {project.video && (
                        <div className="mt-5">
                            <h3 className="mb-2 font-mono text-[11px] uppercase tracking-widest text-fg-subtle">
                                // {t.caseStudy.video}
                            </h3>
                            <VideoPlayer
                                src={project.video.src}
                                poster={project.video.poster ?? project.image}
                                title={project.video.title}
                                ratio={project.video.ratio}
                                playLabel={t.videos.play}
                                playAria={t.videos.playAria(project.video.title)}
                                duration={formatDuration(project.video.duration)}
                                className={project.video.ratio === 'portrait' ? 'mx-auto max-w-[16rem]' : ''}
                            />
                        </div>
                    )}

                    {project.image ? (
                        <img
                            src={project.image}
                            alt={project.imageAlt}
                            className="mt-5 w-full rounded-xl border border-line bg-canvas"
                        />
                    ) : (
                        <div
                            aria-hidden="true"
                            className="mt-5 flex aspect-[16/10] w-full flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-line bg-canvas px-6 text-center"
                        >
                            <span className="font-mono text-[10px] uppercase tracking-widest text-fg-subtle">
                                {t.caseStudy.previewSoon}
                            </span>
                            <span className="max-w-[26ch] text-2xl font-extrabold uppercase leading-none tracking-tight text-fg">
                                {project.title}
                            </span>
                            <span className="font-mono text-[10px] uppercase tracking-widest text-fg-subtle">
                                {project.tech.join(' · ')}
                            </span>
                        </div>
                    )}

                    <p id={descId} className="mt-5 text-sm font-light leading-relaxed text-fg-muted md:text-base">
                        {project.summary}
                    </p>

                    <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-line py-4 font-mono text-[11px] md:grid-cols-3">
                        <div>
                            <dt className="uppercase tracking-widest text-fg-subtle">{t.caseStudy.role}</dt>
                            <dd className="mt-1 font-sans text-sm font-semibold text-fg">{project.role}</dd>
                        </div>
                        <div>
                            <dt className="uppercase tracking-widest text-fg-subtle">{t.caseStudy.year}</dt>
                            <dd className="mt-1 font-sans text-sm font-semibold text-fg">{project.year}</dd>
                        </div>
                        <div className="col-span-2 md:col-span-1">
                            <dt className="uppercase tracking-widest text-fg-subtle">{t.caseStudy.stack}</dt>
                            <dd className="mt-1 font-sans text-sm font-semibold text-fg">
                                {project.tech.join(' · ')}
                            </dd>
                        </div>
                    </dl>

                    <div className="mt-6 space-y-6">
                        {project.sections.map((section) => (
                            <div key={section.label}>
                                <h3 className="font-mono text-[11px] uppercase tracking-widest text-fg-subtle">
                                    // {section.label}
                                </h3>
                                {section.body && (
                                    <p className="mt-2 text-sm font-light leading-relaxed text-fg-muted">
                                        {section.body}
                                    </p>
                                )}
                                {section.bullets && (
                                    <ul className="mt-2 space-y-1.5">
                                        {section.bullets.map((item) => (
                                            <li
                                                key={item}
                                                className="flex items-start gap-2 text-sm font-light leading-relaxed text-fg-muted"
                                            >
                                                <span
                                                    aria-hidden="true"
                                                    className="mt-2 block h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                                                />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="mt-7">
                        <h3 className="font-mono text-[11px] uppercase tracking-widest text-fg-subtle">
                            // {t.caseStudy.features}
                        </h3>
                        <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {project.features.map((feature) => (
                                <li key={feature} className="flex items-start gap-2 text-sm font-light text-fg-muted">
                                    <span aria-hidden="true" className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="mt-8 flex flex-wrap gap-3 border-t border-line pt-6">
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-3 text-xs font-semibold uppercase tracking-wider text-canvas transition-colors hover:bg-fg/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg/40 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                        >
                            GitHub <span aria-hidden="true">↗</span>
                        </a>
                        {project.live && (
                            <a
                                href={project.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-full border border-fg/25 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-fg transition-colors hover:bg-accent hover:text-accent-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg/40 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                            >
                                {t.caseStudy.live} <span aria-hidden="true">↗</span>
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </div>,
        document.body,
    );
}
