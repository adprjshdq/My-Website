export const milestones = [
    {
        period: '2024 – Sekarang',
        kind: 'Pendidikan',
        role: 'S1 Teknik Informatika',
        organization: 'Universitas Perjuangan Tasikmalaya',
        description:
            'Menempuh studi dengan fokus rekayasa perangkat lunak, struktur data, dan pengembangan web',
        highlights: [
            'Mempelajari fondasi algoritma, struktur data, dan basis data relasional.',
            'Aktif mengerjakan proyek aplikasi web berbasis tim maupun individu.',
        ],
        link: { href: '/certificates', label: 'Lihat Sertifikat' },
    },
    {
        period: '2024 – Sekarang',
        kind: 'Praktik',
        role: 'Proyek Web Fullstack',
        organization: 'Mandiri & tugas kuliah',
        description:
            'Membangun aplikasi nyata seperti sistem manajemen Cafe dan pembayaran SPP untuk mengasah alur kerja end-to-end: perancangan antarmuka, API, basis data, sampai versi terkontrol di Git.',
        highlights: [
            'Merancang UI responsif dengan React, Tailwind CSS, dan Blade.',
            'Mengembangkan backend REST API & manajemen database MySQL dengan Laravel / Node.js.',
        ],
        link: { href: '#projects', label: 'Lihat Proyek' },
    },
    {
        period: '2021 – 2024',
        kind: 'Pendidikan',
        role: 'Sekolah Menengah Atas',
        organization: 'MAN 2 Kota Tasikmalaya',
        description:
            'Menyelesaikan pendidikan menengah atas dan mulai belajar pemrograman web secara mandiri.',
        highlights: [
            'Menguasai dasar HTML, CSS, dan JavaScript secara otodidak.',
            'Membangun halaman web statis pertama sebagai fondasi menuju fullstack.',
        ],
    },
];

export const milestonesEn = [
    {
        period: '2024 – Present',
        kind: 'Education',
        role: 'Informatics Engineering (S1)',
        organization: 'Universitas Perjuangan Tasikmalaya',
        description:
            'Studying software engineering, data structures, and web development.',
        highlights: [
            'Building core foundations in algorithms, data structures, and relational databases.',
            'Actively developing web applications through both coursework and independent study.',
        ],
        link: { href: '/certificates', label: 'View Certificates' },
    },
    {
        period: '2024 – Present',
        kind: 'Practice',
        role: 'Fullstack Web Projects',
        organization: 'Independent & coursework',
        description:
            'Building real applications such as a cafe management system and a school tuition payment system to sharpen the end-to-end workflow: interface design, APIs, databases, and version control with Git.',
        highlights: [
            'Designing responsive interfaces with React, Tailwind CSS, and Blade.',
            'Developing backend REST APIs and MySQL schemas with Laravel / Node.js.',
        ],
        link: { href: '#projects', label: 'View Projects' },
    },
    {
        period: '2021 – 2024',
        kind: 'Education',
        role: 'Senior High School',
        organization: 'MAN 2 Kota Tasikmalaya',
        description:
            'Completed secondary education and began learning web programming independently.',
        highlights: [
            'Self-taught the fundamentals of HTML, CSS, and JavaScript.',
            'Built early static web pages as a stepping stone toward fullstack development.',
        ],
    },
];

export function getMilestones(lang) {
    return lang === 'id' ? milestones : milestonesEn;
}
