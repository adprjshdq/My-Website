/* Sumber data video karya.
   Berkas video diambil otomatis dari src/assets/videos/<slug>.<ext>, sama
   seperti pratinjau proyek di src/assets/projects/. Untuk menambah video:
   taruh berkasnya di folder tersebut dengan nama sesuai `slug`, lalu tambahkan
   satu entri di `videoFacts` di bawah.

   `ratio` diisi manual ('portrait' untuk 9:16, 'landscape' untuk 16:9) karena
   dimensi video tidak dibaca saat build. */

const videoModules = import.meta.glob('../assets/videos/*.{mp4,webm}', {
    eager: true,
    import: 'default',
});

const sources = Object.fromEntries(
    Object.entries(videoModules).map(([path, src]) => [
        path.split('/').pop().replace(/\.(mp4|webm)$/i, ''),
        src,
    ])
);

/* Poster opsional: src/assets/videos/<slug>-poster.<ext>. Tanpa poster, kartu
   video tetap tampil sebagai bingkai gelap dengan tombol putar. */
const posterModules = import.meta.glob('../assets/videos/*-poster.{webp,png,jpg,jpeg}', {
    eager: true,
    import: 'default',
});

const posters = Object.fromEntries(
    Object.entries(posterModules).map(([path, src]) => [
        path.split('/').pop().replace(/-poster\.(webp|png|jpe?g)$/i, ''),
        src,
    ])
);

export const videoFacts = [
    {
        slug: 'one-only_Typescript',
        published: true,
        ratio: 'portrait',
        duration: 54,
        /* Isi dengan slug proyek (lihat projectsCore.js) bila video ini juga
           layak tampil di dalam modal studi kasus proyek tersebut. */
        projectSlug: null,
        tags: ['TypeScript', 'Creative Coding'],
        title: {
            id: 'One Only — TypeScript',
            en: 'One Only — TypeScript',
        },
        summary: {
            id: 'Eksperimen kreatif: potongan TypeScript yang dirangkai menjadi animasi ketikan. Bukan demo aplikasi, melainkan cara saya bermain dengan tipe, sintaks, dan ritme kode.',
            en: 'A creative experiment: a TypeScript snippet arranged into a typing animation. Not an app demo — a way of playing with types, syntax, and the rhythm of code.',
        },
    },
];

const pickText = (value, lang) => (typeof value === 'string' ? value : value[lang] ?? value.en ?? value.id);

export function formatDuration(totalSeconds) {
    if (!Number.isFinite(totalSeconds) || totalSeconds <= 0) return '';

    const minutes = Math.floor(totalSeconds / 60);
    const seconds = Math.round(totalSeconds % 60);

    return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

export function getVideos(lang) {
    const key = lang === 'id' ? 'id' : 'en';

    return videoFacts
        .filter((video) => video.published !== false)
        .map((video) => ({
            ...video,
            title: pickText(video.title, key),
            summary: pickText(video.summary, key),
            src: sources[video.slug],
            poster: posters[video.slug],
        }))
        .filter((video) => Boolean(video.src));
}
