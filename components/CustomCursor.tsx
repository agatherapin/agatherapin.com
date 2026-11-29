'use client';

import { useEffect, useRef } from 'react';

// Desktop cursor: a live chrome 3D star (lib/icons/chrome.ts) that spins with
// the speed of the mouse — including while dragging the canvas — plus a
// contextual label ("glisser" / "ouvrir"). The flat star stays as a fallback
// until the 3D is ready, or if WebGL is not available.

const HOVER_SELECTOR = '.item, button, a, .modal-gallery-item';
// Sizes come from globals.css (--cursor-size, --cursor-hover-scale).
function cssNumber(name: string, fallback: number) {
    const v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name));
    return Number.isFinite(v) ? v : fallback;
}

const LABELS = {
    fr: { open: 'ouvrir', drag: 'glisser' },
    en: { open: 'open', drag: 'drag' },
};

export default function CustomCursor() {
    const dotRef = useRef<HTMLDivElement>(null);
    const chromeRef = useRef<HTMLCanvasElement>(null);
    const labelRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const dot = dotRef.current;
        const canvas = chromeRef.current;
        const label = labelRef.current;
        if (!dot || !canvas || !label) return;

        const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        if (isTouchDevice || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        // The canvas is drawn at its largest (hover) size and scaled DOWN at
        // rest, so the star stays sharp. Sizes follow globals.css live.
        let size = cssNumber('--cursor-size', 44);
        let hoverScale = cssNumber('--cursor-hover-scale', 1.3);

        let x = window.innerWidth / 2;
        let y = window.innerHeight / 2;
        let lastX = x;
        let lastY = y;
        let hovering = false;
        let dragging = false;
        let alive = true;

        function place() {
            dot!.style.transform = `translate(calc(${x}px - 50%), calc(${y}px - 50%))`;
            const full = size * hoverScale;
            canvas!.style.transform = `translate(${x - full / 2}px, ${y - full / 2}px) scale(${hovering ? 1 : 1 / hoverScale})`;
            label!.style.transform = `translate(${x + size * 0.55}px, ${y - 9}px)`;
        }
        place();

        function handleMouseMove(e: MouseEvent) {
            x = e.clientX;
            y = e.clientY;
            place();
        }

        function updateLabel(target: Element | null) {
            const labels = document.documentElement.lang === 'en' ? LABELS.en : LABELS.fr;
            let text = '';
            if (dragging || target?.closest('.intro-overlay, .modal.active, .header')) text = '';
            else if (target?.closest('.item')) text = labels.open;
            else if (target?.closest('.scroll-container')) text = labels.drag;
            label!.textContent = text;
            label!.classList.toggle('visible', text !== '');
        }

        function handleCursorOver(e: MouseEvent) {
            if ((e.target as Element).closest(HOVER_SELECTOR)) {
                hovering = true;
                dot!.classList.add('hover');
                place();
            }
            updateLabel(e.target as Element);
        }

        function handleCursorOut(e: MouseEvent) {
            if ((e.target as Element).closest(HOVER_SELECTOR)) {
                hovering = false;
                dot!.classList.remove('hover');
                place();
            }
        }

        // The canvas code announces drags: hide the label, let the star spin.
        function handleHide() {
            dragging = true;
            label!.classList.remove('visible');
            if (!canvas!.classList.contains('ready')) dot!.style.visibility = 'hidden';
        }
        function handleShow() {
            dragging = false;
            dot!.style.visibility = '';
        }

        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseover', handleCursorOver);
        document.addEventListener('mouseout', handleCursorOut);
        window.addEventListener('cursor:hide', handleHide);
        window.addEventListener('cursor:show', handleShow);

        // Live chrome star, loaded after the page is interactive.
        let raf = 0;
        let stage: import('@/lib/icons/chrome').ChromeStage | null = null;
        const idle = (cb: () => void) => {
            if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(cb, { timeout: 2000 });
            else setTimeout(cb, 600);
        };
        idle(async () => {
            try {
                const { createChromeStage, CHROME } = await import('@/lib/icons/chrome');
                if (!alive) return;
                stage = createChromeStage(canvas);
                const resize = () => {
                    size = cssNumber('--cursor-size', 44);
                    hoverScale = cssNumber('--cursor-hover-scale', 1.3);
                    const full = Math.round(size * hoverScale);
                    stage?.setSize(full, full, Math.min(window.devicePixelRatio, 2));
                    place();
                };
                resize();
                // Re-render at the right resolution whenever the size changes (CSS edit, zoom, screen change).
                new ResizeObserver(resize).observe(canvas);
                stage.setIcon('star');
                canvas.classList.add('ready');
                dot.style.display = 'none';

                let spin = 0;
                let spinVelocity = 0;
                let tilt = 0;
                const start = performance.now();
                const frame = () => {
                    if (!alive || !stage) return;
                    const t = (performance.now() - start) / 1000;
                    const vx = x - lastX;
                    const vy = y - lastY;
                    lastX = x;
                    lastY = y;
                    // Horizontal speed spins the star, vertical speed tilts it.
                    spinVelocity = (spinVelocity + vx * 0.004) * 0.93;
                    spin += spinVelocity;
                    tilt += (Math.max(-0.6, Math.min(0.6, vy * 0.02)) - tilt) * 0.15;
                    const wobbleY = reduced ? 0 : Math.sin(t * 0.5) * 0.6;
                    const wobbleX = reduced ? 0 : Math.sin(t * 0.8) * 0.08;
                    stage.render(CHROME.pose.rx + wobbleX + tilt, CHROME.pose.ry + wobbleY + spin);
                    raf = requestAnimationFrame(frame);
                };
                frame();
            } catch {
                // No WebGL: keep the flat star.
                canvas.style.display = 'none';
            }
        });

        return () => {
            alive = false;
            cancelAnimationFrame(raf);
            stage?.dispose();
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseover', handleCursorOver);
            document.removeEventListener('mouseout', handleCursorOut);
            window.removeEventListener('cursor:hide', handleHide);
            window.removeEventListener('cursor:show', handleShow);
        };
    }, []);

    return (
        <>
            <div className="cursor-dot" ref={dotRef} />
            <canvas className="cursor-chrome" ref={chromeRef} aria-hidden="true" />
            <span className="cursor-label" ref={labelRef} aria-hidden="true" />
        </>
    );
}
