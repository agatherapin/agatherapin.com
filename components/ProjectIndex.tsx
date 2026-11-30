'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { projects, projectsByDate, SKILLS, STATUSES, type Project } from '@/data/projects';
import { localePath, type Locale } from '@/lib/i18n';
import styles from './ProjectIndex.module.css';

// Index view: the same projects as the canvas, as a typographic list.
// Desktop: the cover follows the cursor while hovering a row.
// Phone: each row has a full-width image whose frame opens like a curtain
// (only its height changes) as the row reaches the middle of the screen.

const COPY = {
    fr: { no: 'N°', project: 'Projet', skills: 'Compétences', year: 'Année', status: 'Statut', empty: 'Aucun projet pour ce filtre.' },
    en: { no: 'No', project: 'Project', skills: 'Skills', year: 'Year', status: 'Status', empty: 'No project matches this filter.' },
};

function coverStill(p: Project) {
    return p.cover.still ?? p.cover.poster ?? p.cover.image;
}

export default function ProjectIndex({ lang, filters }: Readonly<{ lang: Locale; filters: string[] }>) {
    const t = COPY[lang];
    const rootRef = useRef<HTMLDivElement>(null);
    const previewRef = useRef<HTMLDivElement>(null);
    const spacerRef = useRef<HTMLDivElement>(null);
    const [hovered, setHovered] = useState<string | null>(null);

    // Most recent first (La Pampa, ongoing, on top).
    const visible = projectsByDate.filter(
        (p) => filters.includes('all') || p.skills.some((s) => filters.includes(s)),
    );

    // Desktop: cover follows the cursor with a little lag.
    useEffect(() => {
        const preview = previewRef.current;
        if (!preview) return;
        let x = window.innerWidth / 2;
        let y = window.innerHeight / 2;
        let cx = x;
        let cy = y;
        let raf = 0;
        function onMove(e: MouseEvent) {
            x = e.clientX;
            y = e.clientY;
            if (!raf) raf = requestAnimationFrame(tick);
        }
        function tick() {
            cx += (x - cx) * 0.18;
            cy += (y - cy) * 0.18;
            preview!.style.transform = `translate(${cx + 28}px, ${cy - 120}px)`;
            raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.5 ? requestAnimationFrame(tick) : 0;
        }
        window.addEventListener('mousemove', onMove);
        return () => {
            window.removeEventListener('mousemove', onMove);
            cancelAnimationFrame(raf);
        };
    }, []);

    // Phone: curtain effect. Exactly one frame is open at a time: as you scroll,
    // the current frame closes while the next one opens by the same amount, so
    // the list keeps the same total height and the page never jumps. The frame
    // really changes height (the image stays still inside it), so the texts
    // stick to the visible band instead of leaving empty space.
    useEffect(() => {
        const root = rootRef.current;
        const spacer = spacerRef.current;
        if (!root || !spacer) return;
        const small = window.matchMedia('(max-width: 768px)');
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
        const CLOSED_RATIO = 0.16; // visible share of a closed frame
        let raf = 0;
        let rows: HTMLElement[] = [];
        let frames: HTMLElement[] = [];
        let closedTops: number[] = [];
        let openH = 0;
        let closedH = 0;

        const smooth = (t: number) => t * t * (3 - 2 * t);

        function reset() {
            frames.forEach((f) => f.style.removeProperty('height'));
            spacer!.style.height = '0px';
        }

        function measure() {
            rows = Array.from(root!.querySelectorAll<HTMLElement>('[data-row]'));
            frames = rows.map((r) => r.querySelector<HTMLElement>('[data-curtain]')!);
            if (!small.matches || reduced.matches || rows.length === 0) {
                reset();
                rows = [];
                return;
            }
            openH = Math.round(frames[0].getBoundingClientRect().width * 1.25); // 4:5 frame
            closedH = Math.round(openH * CLOSED_RATIO);
            root!.style.setProperty('--open-h', `${openH}px`);
            // Measure every row in its closed state.
            frames.forEach((f) => { f.style.height = `${closedH}px`; });
            const first = rows[0].offsetTop;
            closedTops = rows.map((r) => r.offsetTop - first);
            const lastClosed = rows[rows.length - 1].offsetHeight;
            const closedTotal = closedTops[closedTops.length - 1] + lastClosed;
            // Leave enough room after the list for the last frame to open fully.
            const style = getComputedStyle(root!);
            const padTop = parseFloat(style.paddingTop);
            const padBottom = parseFloat(style.paddingBottom);
            const needed = root!.clientHeight + closedTops[closedTops.length - 1];
            const content = padTop + closedTotal + (openH - closedH) + padBottom;
            spacer!.style.height = `${Math.max(0, needed - content)}px`;
            update();
        }

        function update() {
            raf = 0;
            if (rows.length === 0) return;
            const y = root!.scrollTop;
            let k = 0;
            while (k < closedTops.length - 1 && y >= closedTops[k + 1]) k++;
            const span = k < closedTops.length - 1 ? closedTops[k + 1] - closedTops[k] : 1;
            const t = k < closedTops.length - 1 ? smooth(Math.min(1, Math.max(0, (y - closedTops[k]) / span))) : 0;
            frames.forEach((f, i) => {
                let open = 0;
                if (i === k) open = 1 - t;
                else if (i === k + 1) open = t;
                f.style.height = `${closedH + open * (openH - closedH)}px`;
            });
        }

        function schedule() {
            if (!raf) raf = requestAnimationFrame(update);
        }

        measure();
        root.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', measure);
        small.addEventListener('change', measure);
        return () => {
            root.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', measure);
            small.removeEventListener('change', measure);
            cancelAnimationFrame(raf);
            reset();
        };
    }, [visible.length]);

    return (
        <div ref={rootRef} className={styles.index} aria-label="Index">
            <div className={styles.head} aria-hidden="true">
                <span>{t.no}</span>
                <span>{t.project}</span>
                <span>{t.skills}</span>
                <span>{t.year}</span>
                <span>{t.status}</span>
            </div>

            <ol className={styles.list} onMouseLeave={() => setHovered(null)}>
                {visible.map((p) => {
                    const number = String(projectsByDate.indexOf(p) + 1).padStart(2, '0');
                    return (
                        <li key={p.slug} className={styles.row} data-row data-dim={hovered !== null && hovered !== p.slug}>
                            <Link
                                href={localePath(lang, `/projects/${p.slug}`)}
                                className={styles.link}
                                onMouseEnter={() => setHovered(p.slug)}
                                onFocus={() => setHovered(p.slug)}
                            >
                                <span className={styles.frame} data-curtain>
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={coverStill(p)} alt="" loading="lazy" />
                                </span>
                                <span className={styles.no}>{number}</span>
                                <span className={styles.title}>{p.title}</span>
                                <span className={styles.skills}>{p.skills.map((s) => SKILLS[s][lang]).join(', ')}</span>
                                <span className={styles.year}>{p.year}</span>
                                <span className={styles.status}>{STATUSES[p.status][lang]}</span>
                            </Link>
                        </li>
                    );
                })}
            </ol>

            {visible.length === 0 && <p className={styles.empty}>{t.empty}</p>}
            <div ref={spacerRef} aria-hidden="true" />

            <div ref={previewRef} className={styles.preview} data-on={hovered !== null} aria-hidden="true">
                {projects.map((p) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={p.slug} src={coverStill(p)} alt="" data-on={hovered === p.slug} />
                ))}
            </div>
        </div>
    );
}
