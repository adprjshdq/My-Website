import { useEffect, useRef, useState } from 'react';

/* Elemen yang membuat ring membesar saat di-hover. */
const INTERACTIVE_SELECTOR = 'a, button, [role="button"], input, textarea, select, summary, label[for]';

/**
 * Mouse follower dekoratif untuk desktop (pointer: fine),
 * dan touch tap-glow ringan untuk perangkat sentuh (pointer: coarse).
 */
export default function MouseFollower({ enabled = true }) {
    const glowRef = useRef(null);
    const ringRef = useRef(null);
    const activeRef = useRef(false);
    const [visible, setVisible] = useState(false);
    const [active, setActive] = useState(false);
    const [pressed, setPressed] = useState(false);
    const [ripples, setRipples] = useState([]);

    useEffect(() => {
        if (!enabled || typeof window === 'undefined') return undefined;

        // Hormati preferensi "kurangi gerakan": tidak ada follower / tap-glow sama sekali.
        if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;

        const isFinePointer = window.matchMedia?.('(pointer: fine)').matches;

        // Mode Sentuh (Mobile / Tablet): efek tap-glow lime singkat saat layar disentuh.
        if (!isFinePointer) {
            const timers = new Set();

            const handleTouchDown = (event) => {
                if (event.pointerType && event.pointerType !== 'touch') return;
                const id = `${Date.now()}-${Math.random()}`;
                const nextRipple = { id, x: event.clientX, y: event.clientY };

                setRipples((prev) => [...prev.slice(-2), nextRipple]);

                const timer = window.setTimeout(() => {
                    setRipples((prev) => prev.filter((item) => item.id !== id));
                    timers.delete(timer);
                }, 480);
                timers.add(timer);
            };

            window.addEventListener('pointerdown', handleTouchDown, { passive: true });
            return () => {
                window.removeEventListener('pointerdown', handleTouchDown);
                timers.forEach((timer) => window.clearTimeout(timer));
            };
        }

        const glow = glowRef.current;
        const ring = ringRef.current;
        if (!glow || !ring) return undefined;

        const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
        const glowPos = { ...target };
        const ringPos = { ...target };
        let frame = 0;
        let started = false;

        const render = () => {
            glowPos.x += (target.x - glowPos.x) * 0.08;
            glowPos.y += (target.y - glowPos.y) * 0.08;
            ringPos.x += (target.x - ringPos.x) * 0.22;
            ringPos.y += (target.y - ringPos.y) * 0.22;

            glow.style.transform = `translate3d(${glowPos.x}px, ${glowPos.y}px, 0) translate(-50%, -50%)`;
            ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%)`;

            frame = requestAnimationFrame(render);
        };

        const handleMove = (event) => {
            if (event.pointerType && event.pointerType !== 'mouse') return;

            target.x = event.clientX;
            target.y = event.clientY;

            if (!started) {
                started = true;
                glowPos.x = ringPos.x = event.clientX;
                glowPos.y = ringPos.y = event.clientY;
                setVisible(true);
            }

            const isInteractive =
                event.target instanceof Element && Boolean(event.target.closest(INTERACTIVE_SELECTOR));

            // Update state hanya saat berubah, bukan setiap gerakan mouse.
            if (isInteractive !== activeRef.current) {
                activeRef.current = isInteractive;
                setActive(isInteractive);
            }
        };

        const handleDown = () => setPressed(true);
        const handleUp = () => setPressed(false);
        const handleLeave = () => setVisible(false);
        const handleEnter = () => {
            if (started) setVisible(true);
        };
        const handleBlur = () => {
            setVisible(false);
            setPressed(false);
        };

        window.addEventListener('pointermove', handleMove, { passive: true });
        window.addEventListener('pointerdown', handleDown);
        window.addEventListener('pointerup', handleUp);
        document.documentElement.addEventListener('mouseleave', handleLeave);
        document.documentElement.addEventListener('mouseenter', handleEnter);
        window.addEventListener('blur', handleBlur);

        frame = requestAnimationFrame(render);

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('pointermove', handleMove);
            window.removeEventListener('pointerdown', handleDown);
            window.removeEventListener('pointerup', handleUp);
            document.documentElement.removeEventListener('mouseleave', handleLeave);
            document.documentElement.removeEventListener('mouseenter', handleEnter);
            window.removeEventListener('blur', handleBlur);
        };
    }, [enabled]);

    const ringScale = pressed ? 'scale-75' : active ? 'scale-150' : 'scale-100';

    return (
        <>
            {/* Desktop pointer follower */}
            <div
                aria-hidden="true"
                data-mouse-follower
                className={`pointer-events-none fixed inset-0 z-[90] overflow-hidden transition-opacity duration-300 ${visible && enabled ? 'opacity-100' : 'opacity-0'
                    }`}
            >
                <div
                    ref={glowRef}
                    className="absolute left-0 top-0 h-64 w-64 rounded-full bg-accent/20 blur-3xl will-change-transform"
                />
                <div ref={ringRef} className="absolute left-0 top-0 will-change-transform">
                    <div
                        className={`h-9 w-9 rounded-full border transition-[transform,background-color,border-color] duration-300 ease-out ${ringScale} ${active
                            ? 'border-accent bg-accent/20'
                            : 'border-accent/70'
                            }`}
                    />
                </div>
            </div>

            {/* Mobile touch tap-glow */}
            {enabled && ripples.length > 0 && (
                <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] overflow-hidden">
                    {ripples.map((ripple) => (
                        <span
                            key={ripple.id}
                            style={{ left: ripple.x, top: ripple.y }}
                            className="fixed h-24 w-24 rounded-full bg-accent/35 blur-xl animate-[tapRipple_450ms_ease-out_forwards]"
                        />
                    ))}
                </div>
            )}
        </>
    );
}
