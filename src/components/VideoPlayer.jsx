import { useState } from 'react';

/* Bingkai video berdasarkan orientasi. Video vertikal (9:16) tidak dipaksa
   menjadi 16:9 supaya tidak ada ruang hitam besar di kiri-kanan. */
const FRAMES = {
    portrait: 'aspect-[9/16]',
    landscape: 'aspect-video',
};

export default function VideoPlayer({
    src,
    poster,
    title,
    ratio = 'landscape',
    playLabel = 'Putar video',
    playAria,
    duration,
    className = '',
}) {
    const [isPlaying, setIsPlaying] = useState(false);
    const frame = FRAMES[ratio] ?? FRAMES.landscape;

    return (
        <div className={`relative overflow-hidden rounded-xl border border-line bg-night ${className}`}>
            {isPlaying ? (
                <video
                    key={src}
                    src={src}
                    poster={poster}
                    controls
                    autoPlay
                    playsInline
                    preload="metadata"
                    aria-label={title}
                    className={`block w-full bg-black object-contain ${frame}`}
                />
            ) : (
                <button
                    type="button"
                    onClick={() => setIsPlaying(true)}
                    aria-label={playAria ?? `${playLabel}: ${title}`}
                    className={`group/play relative flex w-full items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent ${frame}`}
                >
                    {poster && (
                        <img
                            src={poster}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            className="absolute inset-0 h-full w-full object-cover opacity-80 transition duration-500 group-hover/play:scale-[1.02] group-hover/play:opacity-95"
                        />
                    )}
                    <span
                        aria-hidden="true"
                        className="absolute inset-0 bg-night/20 transition-colors duration-300 group-hover/play:bg-night/10"
                    />

                    <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-accent text-accent-ink shadow-lg transition-transform duration-300 group-hover/play:scale-105">
                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="ml-1 h-6 w-6">
                            <path d="M8 5v14l11-7z" />
                        </svg>
                    </span>

                    {playLabel && (
                        <span className="absolute bottom-3 left-3 rounded-full border border-night-line bg-night/80 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-night-fg backdrop-blur">
                            {playLabel}
                        </span>
                    )}
                    {duration && (
                        <span className="absolute bottom-3 right-3 rounded-full border border-night-line bg-night/80 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-night-fg backdrop-blur">
                            {duration}
                        </span>
                    )}
                </button>
            )}
        </div>
    );
}
