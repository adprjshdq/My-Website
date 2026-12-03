import { useState } from 'react';
import { useLang } from '../i18n/useLang.js';

const SKILL_GROUPS = {
    id: {
        left: [
            {
                id: 'html-css',
                title: 'HTML5 & CSS3',
                subtitle: 'Fondasi & Tata Letak Web',
                tags: ['HTML5', 'CSS3', 'Responsive'],
                icon: 'code',
                path: 'M 0 54 L 58 54 Q 70 54 70 66 L 70 368 Q 70 380 82 380 L 110 380',
                delay: '0s',
            },
            {
                id: 'javascript',
                title: 'JavaScript',
                subtitle: 'Logika Interaktif & ES6+',
                tags: ['ES6+', 'DOM', 'Fetch API'],
                icon: 'braces',
                path: 'M 0 162 L 42 162 Q 54 162 54 174 L 54 382 Q 54 394 66 394 L 110 394',
                delay: '0.6s',
            },
            {
                id: 'react',
                title: 'React',
                subtitle: 'Antarmuka Berbasis Komponen',
                tags: ['React 19', 'Hooks', 'SPA'],
                icon: 'atom',
                path: 'M 0 270 L 28 270 Q 40 270 40 282 L 40 396 Q 40 408 52 408 L 110 408',
                delay: '1.2s',
            },
            {
                id: 'tailwind-vite',
                title: 'Tailwind CSS & Vite',
                subtitle: 'Styling Cepat & Build Modern',
                tags: ['Tailwind CSS', 'Vite', 'UI/UX'],
                icon: 'wind',
                path: 'M 0 378 L 22 378 Q 30 378 30 390 L 30 410 Q 30 422 42 422 L 110 422',
                delay: '1.8s',
            },
        ],
        right: [
            {
                id: 'node-express',
                title: 'Node.js & Express',
                subtitle: 'Runtime Server & REST API',
                tags: ['Node.js', 'Express.js', 'REST API'],
                icon: 'server',
                path: 'M 220 54 L 162 54 Q 150 54 150 66 L 150 368 Q 150 380 138 380 L 110 380',
                delay: '0.3s',
            },
            {
                id: 'laravel-php',
                title: 'Laravel & PHP',
                subtitle: 'Arsitektur Backend & MVC',
                tags: ['Laravel', 'PHP', 'Auth / API'],
                icon: 'layers',
                path: 'M 220 162 L 178 162 Q 166 162 166 174 L 166 382 Q 166 394 154 394 L 110 394',
                delay: '0.9s',
            },
            {
                id: 'mysql',
                title: 'MySQL',
                subtitle: 'Basis Data Relasional',
                tags: ['MySQL', 'Schema', 'Query'],
                icon: 'database',
                path: 'M 220 270 L 192 270 Q 180 270 180 282 L 180 396 Q 180 408 168 408 L 110 408',
                delay: '1.5s',
            },
            {
                id: 'tools-ai',
                title: 'Git, VS Code & AI',
                subtitle: 'Kontrol Versi & Alur Kerja',
                tags: ['Git & GitHub', 'VS Code', 'npm', 'Antigravity', 'Gemini', 'Opencode'],
                icon: 'git',
                path: 'M 220 378 L 198 378 Q 190 378 190 390 L 190 410 Q 190 422 178 422 L 110 422',
                delay: '2.1s',
            },
        ],
    },
    en: {
        left: [
            {
                id: 'html-css',
                title: 'HTML5 & CSS3',
                subtitle: 'Web Foundation & Layout',
                tags: ['HTML5', 'CSS3', 'Responsive'],
                icon: 'code',
                path: 'M 0 54 L 58 54 Q 70 54 70 66 L 70 368 Q 70 380 82 380 L 110 380',
                delay: '0s',
            },
            {
                id: 'javascript',
                title: 'JavaScript',
                subtitle: 'Interactive Logic & ES6+',
                tags: ['ES6+', 'DOM', 'Fetch API'],
                icon: 'braces',
                path: 'M 0 162 L 42 162 Q 54 162 54 174 L 54 382 Q 54 394 66 394 L 110 394',
                delay: '0.6s',
            },
            {
                id: 'react',
                title: 'React',
                subtitle: 'Component-Based UI',
                tags: ['React 19', 'Hooks', 'SPA'],
                icon: 'atom',
                path: 'M 0 270 L 28 270 Q 40 270 40 282 L 40 396 Q 40 408 52 408 L 110 408',
                delay: '1.2s',
            },
            {
                id: 'tailwind-vite',
                title: 'Tailwind CSS & Vite',
                subtitle: 'Utility Styling & Fast Build',
                tags: ['Tailwind CSS', 'Vite', 'UI/UX'],
                icon: 'wind',
                path: 'M 0 378 L 22 378 Q 30 378 30 390 L 30 410 Q 30 422 42 422 L 110 422',
                delay: '1.8s',
            },
        ],
        right: [
            {
                id: 'node-express',
                title: 'Node.js & Express',
                subtitle: 'Server Runtime & REST API',
                tags: ['Node.js', 'Express.js', 'REST API'],
                icon: 'server',
                path: 'M 220 54 L 162 54 Q 150 54 150 66 L 150 368 Q 150 380 138 380 L 110 380',
                delay: '0.3s',
            },
            {
                id: 'laravel-php',
                title: 'Laravel & PHP',
                subtitle: 'Backend Architecture & MVC',
                tags: ['Laravel', 'PHP', 'Auth / API'],
                icon: 'layers',
                path: 'M 220 162 L 178 162 Q 166 162 166 174 L 166 382 Q 166 394 154 394 L 110 394',
                delay: '0.9s',
            },
            {
                id: 'mysql',
                title: 'MySQL',
                subtitle: 'Relational Database',
                tags: ['MySQL', 'Schema', 'Query'],
                icon: 'database',
                path: 'M 220 270 L 192 270 Q 180 270 180 282 L 180 396 Q 180 408 168 408 L 110 408',
                delay: '1.5s',
            },
            {
                id: 'tools-ai',
                title: 'Git, VS Code & AI',
                subtitle: 'Version Control & Workflow',
                tags: ['Git & GitHub', 'VS Code', 'npm', 'Antigravity', 'Gemini', 'Opencode'],
                icon: 'git',
                path: 'M 220 378 L 198 378 Q 190 378 190 390 L 190 410 Q 190 422 178 422 L 110 422',
                delay: '2.1s',
            },
        ],
    },
};

function SkillIcon({ name }) {
    const props = {
        'aria-hidden': true,
        className: 'h-5 w-5',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: '1.8',
        viewBox: '0 0 24 24',
    };

    switch (name) {
        case 'code':
            return (
                <svg {...props}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="m8 9-4 3 4 3m8-6 4 3-4 3m-5 2 2-10" />
                </svg>
            );
        case 'braces':
            return (
                <svg {...props}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 4a2 2 0 0 0-2 2v3a2 2 0 0 1-2 2 2 2 0 0 1 2 2v3a2 2 0 0 0 2 2m8-14a2 2 0 0 1 2 2v3a2 2 0 0 0 2 2 2 2 0 0 0-2 2v3a2 2 0 0 1-2 2" />
                </svg>
            );
        case 'atom':
            return (
                <svg {...props}>
                    <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
                    <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(30 12 12)" />
                    <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(-30 12 12)" />
                    <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(90 12 12)" />
                </svg>
            );
        case 'wind':
            return (
                <svg {...props}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h11a3 3 0 1 0-3-3m-8 7h14a3 3 0 1 1-3 3M3 14h6" />
                </svg>
            );
        case 'server':
            return (
                <svg {...props}>
                    <rect x="4" y="4" width="16" height="6" rx="2" />
                    <rect x="4" y="14" width="16" height="6" rx="2" />
                    <path strokeLinecap="round" d="M8 7h.01M8 17h.01" />
                </svg>
            );
        case 'layers':
            return (
                <svg {...props}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="m12 4 8 4.5-8 4.5-8-4.5L12 4Zm-8 8.5 8 4.5 8-4.5M4 16.5 12 21l8-4.5" />
                </svg>
            );
        case 'database':
            return (
                <svg {...props}>
                    <ellipse cx="12" cy="6" rx="7" ry="3" />
                    <path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6" />
                    <path d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" />
                </svg>
            );
        case 'git':
        default:
            return (
                <svg {...props}>
                    <circle cx="6" cy="6" r="2.2" />
                    <circle cx="18" cy="8" r="2.2" />
                    <circle cx="6" cy="18" r="2.2" />
                    <path strokeLinecap="round" d="M6 8.2v7.6M15.8 8.5C13 9 10 11.5 6 15.8" />
                </svg>
            );
    }
}

function SkillCard({ item, isActive, onActivate, onClear, onToggle }) {
    return (
        <button
            type="button"
            onMouseEnter={() => onActivate(item.id)}
            onMouseLeave={onClear}
            onFocus={() => onActivate(item.id)}
            onBlur={onClear}
            onClick={() => onToggle(item.id)}
            aria-pressed={isActive}
            className={`group w-full text-left rounded-2xl border p-4 md:p-5 transition-all duration-300 cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${isActive
                ? 'border-accent bg-surface shadow-lg shadow-accent/10 -translate-y-0.5'
                : 'border-line bg-surface-muted/80 hover:border-fg/35 hover:bg-surface'
                }`}
        >
            <div className="flex items-center gap-4">
                <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors duration-300 ${isActive
                        ? 'border-accent bg-accent text-accent-ink'
                        : 'border-line bg-canvas text-fg group-hover:border-fg/40'
                        }`}
                >
                    <SkillIcon name={item.icon} />
                </span>

                <div className="min-w-0 flex-1">
                    <h3 className="text-sm md:text-base font-bold tracking-tight text-fg">
                        {item.title}
                    </h3>
                    <p className="text-xs font-light text-fg-subtle truncate">
                        {item.subtitle}
                    </p>
                </div>

                <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full transition-all duration-300 ${isActive ? 'bg-accent scale-125' : 'bg-line'
                        }`}
                />
            </div>

            {/* Sub-tags teknologi */}
            <div className="mt-3 pt-3 border-t border-line/70 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                    <span
                        key={tag}
                        className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full border transition-colors duration-200 ${isActive
                            ? 'border-accent/60 bg-accent/20 text-fg font-semibold'
                            : 'border-line bg-canvas text-fg-muted'
                            }`}
                    >
                        {tag}
                    </span>
                ))}
            </div>
        </button>
    );
}

export default function Expertise() {
    const { lang, t } = useLang();
    const groups = SKILL_GROUPS[lang] ?? SKILL_GROUPS.en;
    const allSkills = [...groups.left, ...groups.right];

    const [hoveredId, setHoveredId] = useState(null);
    const [lockedId, setLockedId] = useState(null);
    const activeId = hoveredId ?? lockedId;

    const handleToggle = (id) => {
        setLockedId((prev) => (prev === id ? null : id));
    };

    return (
        <section id="expertise" className="py-16 md:py-24 px-6 md:px-16 max-w-7xl mx-auto border-t border-line">
            {/* Header Centered (gaya TECH STACK referensi) */}
            <div data-reveal className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
                <span className="text-xs font-mono tracking-widest uppercase text-fg-subtle">
                    {t.expertise.kicker}
                </span>
                <h2 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tight mt-2">
                    {t.expertise.titleLine1}{' '}
                    <span className="text-accent-text">
                        {t.expertise.titleLine2}
                    </span>
                </h2>
                <p className="text-fg-muted text-sm md:text-base font-light mt-3">
                    {t.expertise.intro}
                </p>
            </div>

            {/* Circuit Board Hub-and-Spoke Layout */}
            <div
                data-reveal
                style={{ '--reveal-delay': '120ms' }}
                className="relative max-w-6xl mx-auto"
            >
                {/* Mobile vertical circuit spine behind cards */}
                <svg
                    aria-hidden="true"
                    viewBox="0 0 24 400"
                    preserveAspectRatio="none"
                    className="lg:hidden pointer-events-none absolute left-1/2 top-4 bottom-16 w-6 -translate-x-1/2 z-0"
                >
                    <line
                        x1="12"
                        y1="0"
                        x2="12"
                        y2="400"
                        stroke="var(--line)"
                        strokeWidth="2"
                    />
                    <line
                        x1="12"
                        y1="0"
                        x2="12"
                        y2="400"
                        stroke="var(--accent)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeDasharray="28 140"
                        style={{ animation: 'circuitFlow 2.8s linear infinite' }}
                        className="motion-reduce:hidden"
                    />
                </svg>

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_220px_1fr] gap-4 lg:gap-0 items-stretch">
                    {/* Kolom Kiri (Frontend) */}
                    <div className="flex flex-col justify-between gap-4">
                        {groups.left.map((item) => (
                            <SkillCard
                                key={item.id}
                                item={item}
                                isActive={activeId === item.id}
                                onActivate={setHoveredId}
                                onClear={() => setHoveredId(null)}
                                onToggle={handleToggle}
                            />
                        ))}
                    </div>

                    {/* Jalur Sirkuit SVG + Core Hub </> (Desktop) */}
                    <div className="hidden lg:flex relative flex-col items-center justify-end">
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 220 432"
                            preserveAspectRatio="none"
                            className="absolute inset-0 h-full w-full pointer-events-none"
                        >
                            {allSkills.map((item) => {
                                const isActive = activeId === item.id;
                                return (
                                    <g key={item.id}>
                                        {/* Jalur dasar */}
                                        <path
                                            d={item.path}
                                            fill="none"
                                            stroke={isActive ? 'var(--accent)' : 'var(--line)'}
                                            strokeWidth={isActive ? '2.4' : '1.5'}
                                            className="transition-all duration-300"
                                        />
                                        {/* Denyut sinyal cahaya mengalir */}
                                        <path
                                            d={item.path}
                                            fill="none"
                                            stroke="var(--accent)"
                                            strokeWidth={isActive ? '3' : '2'}
                                            strokeLinecap="round"
                                            strokeDasharray="24 140"
                                            style={{
                                                animation: `circuitFlow 2.8s linear infinite`,
                                                animationDelay: item.delay,
                                            }}
                                            className="motion-reduce:hidden"
                                        />
                                    </g>
                                );
                            })}
                        </svg>

                        {/* Core Hub Chip </> */}
                        <div className="relative z-10 mb-1 flex flex-col items-center">
                            <div
                                className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-accent bg-night text-accent-text font-mono text-lg font-bold shadow-lg motion-safe:animate-[hubPulse_3s_ease-in-out_infinite]"
                                title="Fullstack Core"
                            >
                                &lt;/&gt;
                            </div>
                        </div>
                    </div>

                    {/* Kolom Kanan (Backend & Tools) */}
                    <div className="flex flex-col justify-between gap-4">
                        {groups.right.map((item) => (
                            <SkillCard
                                key={item.id}
                                item={item}
                                isActive={activeId === item.id}
                                onActivate={setHoveredId}
                                onClear={() => setHoveredId(null)}
                                onToggle={handleToggle}
                            />
                        ))}
                    </div>
                </div>

                {/* Core Hub </> versi Mobile (dengan garis penghubung vertikal beranimasi) */}
                <div className="relative z-10 mt-6 flex lg:hidden flex-col items-center">
                    <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-accent bg-night text-accent-text font-mono text-base font-bold shadow-md motion-safe:animate-[hubPulse_3s_ease-in-out_infinite]">
                        &lt;/&gt;
                    </div>
                </div>
            </div>
        </section>
    );
}
