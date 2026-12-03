import { useState } from 'react';
import VideoPlayer from './VideoPlayer';
import { formatDuration, getVideos } from '../data/videos';
import { useLang } from '../i18n/useLang.js';

export default function VideoShowcase() {
    const { lang, t } = useLang();
    const videos = getVideos(lang);
    const [activeIndex, setActiveIndex] = useState(0);

    // Tanpa video yang siap tampil, section tidak dirender sama sekali.
    if (!videos.length) return null;

    const active = videos[Math.min(activeIndex, videos.length - 1)];
    const isPortrait = active.ratio === 'portrait';

    return (
        <section id="videos" className="py-16 md:py-24 px-6 md:px-16 max-w-7xl mx-auto border-t border-line">
            {/* Header Bagian Video (Centered seperti section lain) */}
            <div data-reveal className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
                <span className="text-xs font-mono tracking-widest uppercase text-fg-subtle">
                    {t.videos.kicker}
                </span>
                <h2 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tight mt-2">
                    {t.videos.titleLine1}{' '}
                    <span className="text-accent-text">
                        {t.videos.titleLine2}
                    </span>
                </h2>
                <p className="text-fg-muted text-sm md:text-base font-light mt-3">
                    {t.videos.intro}
                </p>
            </div>

            <div
                data-reveal
                style={{ '--reveal-delay': '150ms' }}
                className={`mx-auto grid gap-6 lg:gap-10 ${isPortrait
                    ? 'max-w-4xl lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:items-start'
                    : 'max-w-4xl'
                    }`}
            >
                <VideoPlayer
                    key={active.slug}
                    src={active.src}
                    poster={active.poster}
                    title={active.title}
                    ratio={active.ratio}
                    playLabel={t.videos.play}
                    playAria={t.videos.playAria(active.title)}
                    duration={formatDuration(active.duration)}
                />

                <div className="min-w-0">
                    <span className="block font-mono text-[11px] uppercase tracking-widest text-fg-subtle">
                        {t.videos.featured} · {formatDuration(active.duration)}
                    </span>

                    <h3 className="mt-3 text-2xl md:text-3xl font-extrabold uppercase leading-tight tracking-tight">
                        {active.title}
                    </h3>

                    <p className="mt-4 max-w-xl text-sm md:text-base font-light leading-relaxed text-fg-muted">
                        {active.summary}
                    </p>

                    <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-line py-4 font-mono text-[11px]">
                        <div>
                            <dt className="uppercase tracking-widest text-fg-subtle">{t.videos.durationLabel}</dt>
                            <dd className="mt-1 font-sans text-sm font-semibold text-fg">
                                {formatDuration(active.duration)}
                            </dd>
                        </div>
                        <div>
                            <dt className="uppercase tracking-widest text-fg-subtle">{t.videos.formatLabel}</dt>
                            <dd className="mt-1 font-sans text-sm font-semibold text-fg">
                                {isPortrait ? t.videos.formatVertical : t.videos.formatLandscape}
                            </dd>
                        </div>
                    </dl>

                    {active.tags?.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-2">
                            {active.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="text-[11px] font-mono px-3 py-1 rounded-full bg-accent text-accent-ink"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    )}

                    <p className="mt-6 max-w-md text-xs font-light leading-relaxed text-fg-subtle">
                        {t.videos.hint}
                    </p>

                    {videos.length > 1 && (
                        <div className="mt-8 border-t border-line pt-6">
                            <span className="text-[11px] font-mono uppercase tracking-widest text-fg-subtle">
                                {t.videos.more}
                            </span>
                            <div className="mt-3 flex flex-wrap gap-2">
                                {videos.map((video, index) => {
                                    const isActive = index === activeIndex;

                                    return (
                                        <button
                                            key={video.slug}
                                            type="button"
                                            aria-pressed={isActive}
                                            onClick={() => setActiveIndex(index)}
                                            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-widest transition ${isActive
                                                ? 'border-fg bg-accent text-accent-ink'
                                                : 'border-line bg-canvas text-fg-muted hover:border-fg hover:text-fg'
                                                }`}
                                        >
                                            <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                                            {video.title}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
