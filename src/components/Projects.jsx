import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import CaseStudyModal from './CaseStudyModal';
import { getProjects } from '../data/projects';
import { useLang } from '../i18n/useLang.js';

function getCircularOffset(index, activeIndex, total) {
    let diff = index - activeIndex;
    const half = Math.floor(total / 2);
    if (diff > half) diff -= total;
    if (diff < -half) diff += total;
    return diff;
}

export default function Projects() {
    const [activeProject, setActiveProject] = useState(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const triggerRef = useRef(null);
    const touchStartXRef = useRef(null);

    const { lang, t } = useLang();
    const projects = useMemo(() => getProjects(lang), [lang]);
    const total = projects.length;
    const currentProject = projects[activeIndex] ?? projects[0];

    const goPrev = useCallback(() => {
        if (total === 0) return;
        setActiveIndex((prev) => (prev - 1 + total) % total);
    }, [total]);

    const goNext = useCallback(() => {
        if (total === 0) return;
        setActiveIndex((prev) => (prev + 1) % total);
    }, [total]);

    /* Auto-slide halus setiap 4.5 detik, berhenti saat di-hover/sentuh,
       modal terbuka, atau user memilih kurangi gerak. */
    useEffect(() => {
        if (total <= 1 || isPaused || activeProject) return undefined;
        if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;

        const timer = window.setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % total);
        }, 4500);

        return () => window.clearInterval(timer);
    }, [total, isPaused, activeProject]);

    const openProject = (project, trigger) => {
        triggerRef.current = trigger;
        setActiveProject(project);
    };

    const closeProject = useCallback(() => setActiveProject(null), []);

    const handleTouchStart = (event) => {
        setIsPaused(true);
        touchStartXRef.current = event.touches[0]?.clientX ?? null;
    };

    const handleTouchEnd = (event) => {
        const startX = touchStartXRef.current;
        const endX = event.changedTouches[0]?.clientX;
        touchStartXRef.current = null;
        setIsPaused(false);

        if (startX == null || endX == null) return;
        const delta = endX - startX;
        if (Math.abs(delta) < 40) return;

        if (delta < 0) goNext();
        else goPrev();
    };

    const handleCarouselKeyDown = (event) => {
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            goPrev();
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            goNext();
        }
    };

    return (
        <section id="projects" className="py-16 md:py-24 px-6 md:px-16 max-w-7xl mx-auto border-t border-line overflow-hidden">
            {/* Header Bagian Projects (Centered seperti Technical Skills) */}
            <div data-reveal className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
                <span className="text-xs font-mono tracking-widest uppercase text-fg-subtle">
                    {t.projects.kicker}
                </span>
                <h2 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tight mt-2">
                    {t.projects.titleLine1}{' '}
                    <span className="inline-flex items-center text-accent-text">
                        {t.projects.titleLine2}
                        <span
                            aria-hidden="true"
                            className="ml-1.5 inline-block h-[0.9em] w-[3px] bg-fg motion-safe:animate-[blinkCursor_1.1s_steps(2,start)_infinite]"
                        />
                    </span>
                </h2>
                <p className="text-fg-muted text-sm md:text-base font-light mt-3">
                    {t.projects.intro}
                </p>
            </div>

            {/* Coverflow 3D Gallery */}
            <div
                data-reveal
                style={{ '--reveal-delay': '150ms' }}
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onFocusCapture={() => setIsPaused(true)}
                onBlurCapture={() => setIsPaused(false)}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                onKeyDown={handleCarouselKeyDown}
                tabIndex={0}
                aria-roledescription="carousel"
                aria-label={t.projects.kicker}
                className="relative outline-none focus-visible:ring-2 focus-visible:ring-fg/30 rounded-2xl"
            >
                {/* Track kartu bertumpuk */}
                <div className="relative h-[220px] sm:h-[290px] md:h-[360px] flex items-center justify-center select-none">
                    {projects.map((project, index) => {
                        const offset = getCircularOffset(index, activeIndex, total);
                        const absOffset = Math.abs(offset);
                        const isCenter = offset === 0;

                        const translatePct = offset * 48;
                        const scale = isCenter ? 1 : absOffset === 1 ? 0.84 : 0.68;
                        const rotateDeg = offset * -8;
                        const opacity = isCenter ? 1 : absOffset === 1 ? 0.72 : 0.32;
                        const zIndex = isCenter ? 30 : absOffset === 1 ? 20 : 10;

                        return (
                            <button
                                key={project.id}
                                type="button"
                                onClick={(event) => {
                                    if (isCenter) {
                                        openProject(project, event.currentTarget);
                                    } else {
                                        setActiveIndex(index);
                                    }
                                }}
                                aria-label={
                                    isCenter
                                        ? t.projects.cardAria(project.title)
                                        : project.title
                                }
                                aria-current={isCenter ? 'true' : undefined}
                                style={{
                                    transform: `perspective(900px) translateX(${translatePct}%) scale(${scale}) rotateY(${rotateDeg}deg)`,
                                    opacity,
                                    zIndex,
                                }}
                                className={`group absolute w-[76%] sm:w-[60%] md:w-[50%] max-w-[540px] aspect-[16/10] overflow-hidden rounded-2xl border bg-surface transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${isCenter
                                    ? 'border-accent/70 shadow-2xl ring-1 ring-accent/25'
                                    : 'border-line shadow-lg hover:opacity-90'
                                    }`}
                            >
                                {project.image ? (
                                    <img
                                        src={project.image}
                                        alt={project.imageAlt}
                                        width="1440"
                                        height="900"
                                        loading="lazy"
                                        decoding="async"
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                                    />
                                ) : (
                                    <span className="flex h-full w-full flex-col items-center justify-center gap-2 bg-surface-muted px-6 text-center">
                                        <span className="font-mono text-[10px] uppercase tracking-widest text-fg-subtle">
                                            {t.projects.previewSoon}
                                        </span>
                                        <span className="text-xl md:text-2xl font-extrabold uppercase tracking-tight text-fg">
                                            {project.title}
                                        </span>
                                    </span>
                                )}

                                {!isCenter && (
                                    <span
                                        aria-hidden="true"
                                        className="pointer-events-none absolute inset-0 bg-canvas/25 dark:bg-black/35 transition-opacity duration-300"
                                    />
                                )}
                            </button>
                        );
                    })}

                    {/* Tombol navigasi kiri / kanan */}
                    <button
                        type="button"
                        onClick={goPrev}
                        aria-label={t.projects.prevProject}
                        className="absolute left-0 md:left-2 z-40 inline-flex h-9 w-9 md:h-10 md:w-10 items-center justify-center rounded-full border border-line bg-surface/90 text-fg shadow-md backdrop-blur transition hover:border-fg hover:bg-accent hover:text-accent-ink active:scale-90 cursor-pointer"
                    >
                        ←
                    </button>
                    <button
                        type="button"
                        onClick={goNext}
                        aria-label={t.projects.nextProject}
                        className="absolute right-0 md:right-2 z-40 inline-flex h-9 w-9 md:h-10 md:w-10 items-center justify-center rounded-full border border-line bg-surface/90 text-fg shadow-md backdrop-blur transition hover:border-fg hover:bg-accent hover:text-accent-ink active:scale-90 cursor-pointer"
                    >
                        →
                    </button>
                </div>

                {/* Petunjuk swipe khusus mobile */}
                <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-widest text-fg-subtle sm:hidden">
                    ← {lang === 'id' ? 'Geser' : 'Swipe'} →
                </p>

                {/* Indikator titik */}
                <div className="mt-5 flex items-center justify-center gap-2">
                    {projects.map((project, index) => {
                        const isActive = index === activeIndex;
                        return (
                            <button
                                key={project.id}
                                type="button"
                                onClick={() => setActiveIndex(index)}
                                aria-label={project.title}
                                aria-pressed={isActive}
                                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${isActive
                                    ? 'w-7 bg-accent'
                                    : 'w-2 bg-line hover:bg-fg-subtle'
                                    }`}
                            />
                        );
                    })}
                </div>

                {/* Info Proyek Aktif */}
                {currentProject && (
                    <div
                        key={currentProject.id}
                        className="mt-7 md:mt-9 text-center max-w-2xl mx-auto px-2 animate-[fadeIn_0.35s_ease-out]"
                    >
                        <div className="mb-2 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-fg-subtle">
                            <span>{currentProject.id} / {currentProject.category}</span>
                            <span aria-hidden="true">•</span>
                            <span>{currentProject.year}</span>
                        </div>

                        <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight text-fg">
                            {currentProject.title}
                        </h3>

                        <p className="mt-3 text-sm md:text-base font-light leading-relaxed text-fg-muted">
                            {currentProject.summary}
                        </p>

                        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                            {currentProject.tech.map((item) => (
                                <span
                                    key={item}
                                    className="rounded-full bg-surface-muted border border-line px-3 py-1 font-mono text-[11px] text-fg-muted"
                                >
                                    {item}
                                </span>
                            ))}
                        </div>

                        <div className="mt-6">
                            <button
                                type="button"
                                aria-haspopup="dialog"
                                onClick={(event) => openProject(currentProject, event.currentTarget)}
                                className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-fg underline decoration-accent decoration-2 underline-offset-8 transition hover:text-fg-muted active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg/40 focus-visible:ring-offset-4 focus-visible:ring-offset-canvas"
                            >
                                {t.projects.viewProject} <span aria-hidden="true">→</span>
                            </button>
                        </div>
                    </div>
                )}
            </div>

            <CaseStudyModal
                project={activeProject}
                onClose={closeProject}
                returnFocusRef={triggerRef}
            />
        </section>
    );
}
