'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Icon from '@/components/Icon';
import { CHAPTERS, mediaItem, nextProject, R2, SKILLS, STATUSES, type MediaItem, type Project } from '@/data/projects';
import MEDIA_SIZES from '@/data/media-sizes.json';
import { localePath, type Locale } from '@/lib/i18n';
import { useUnlockScroll } from '@/lib/useUnlockScroll';
import styles from './ProjectPage.module.css';

// Project page (every project):
// first screen = the project at once, its visual playing softly blurred behind.
// On load, the title, the subtitle and the context paragraph come in word by word
// (rising from a mask, blurred then sharp). On the first scroll, the fact sheet on
// the right fades up line by line and the background blurs more; back at the top it
// leaves again. Then "Contexte" → the work, with short editorial texts and
// captions → the next project, which opens on its own when you keep scrolling to
// the very end of the page. Texts fade in.

const COPY = {
    fr: {
        back: 'Retour à l\'accueil',
        role: 'Rôle',
        client: 'Client',
        date: 'Date',
        status: 'Statut',
        skills: 'Compétences',
        tools: 'Outils',
        credits: 'Crédits',
        next: 'Projet suivant',
        keepScrolling: 'Continuez à défiler',
        nextBand: 'Continuez à défiler pour passer au projet suivant',
        soundOn: 'Activer le son de la vidéo',
        soundOff: 'Couper le son de la vidéo',
        close: 'Fermer',
    },
    en: {
        back: 'Back to home',
        role: 'Role',
        client: 'Client',
        date: 'Date',
        status: 'Status',
        skills: 'Skills',
        tools: 'Tools',
        credits: 'Credits',
        next: 'Next project',
        keepScrolling: 'Keep scrolling',
        nextBand: 'Keep scrolling to go to the next project',
        soundOn: 'Turn the video sound on',
        soundOff: 'Mute the video',
        close: 'Close',
    },
};

/**
 * Text that comes in word by word: each word rises from behind a mask, blurred then
 * sharp. `start` = delay before the first word, `step` = delay between words (ms).
 */
function Words({ text, start, step }: Readonly<{ text: string; start: number; step: number }>) {
    return text.split(' ').map((word, i) => (
        <Fragment key={i}>
            {i > 0 && ' '}
            <span className={styles.mask} style={{ '--t': `${start + i * step}ms` } as React.CSSProperties}>
                <span className={styles.word}>{word}</span>
            </span>
        </Fragment>
    ));
}

/** At the bottom of the page, how much scrolling fills the next-project line (px):
 *  bigger = you need to scroll more before the next project opens. */
const NEXT_PULL_PX = 1100;
/** Pause once the line is full, before the next project opens (ms). */
const NEXT_DELAY_MS = 400;

/** Same breakpoint as the phone layout in ProjectPage.module.css. */
const PHONE = '(max-width: 768px)';

/** Number of words, to chain one text after another. */
const count = (text: string) => text.split(' ').length;

/** Next's image optimizer: serves a resized copy instead of the multi-megabyte original. */
function srcSet(src: string) {
    return [828, 1200, 1920].map((w) => `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=80 ${w}w`).join(', ');
}

/** A visual's proportions (width / height), measured by scripts/media-sizes.py. */
function ratioOf(src: string) {
    const path = src.replace(/^video:/, '').replace(R2, '${R2}');
    return (MEDIA_SIZES as Record<string, number>)[path] ?? 1;
}

/**
 * Splits a gallery into rows: three per row, never one alone at the end
 * (4 → 2 + 2, 5 → 3 + 2, 7 → 3 + 2 + 2…). Each row is then laid out at one height.
 */
function toRows<T>(items: T[]): T[][] {
    const sizes: number[] = [];
    let left = items.length;
    while (left > 0) {
        const size = left === 4 ? 2 : Math.min(3, left);
        sizes.push(size);
        left -= size;
    }
    let i = 0;
    return sizes.map((size) => items.slice(i, (i += size)));
}

function Media({ item, lang, onOpen }: Readonly<{ item: MediaItem; lang: Locale; onOpen: () => void }>) {
    const isVideo = item.src.startsWith('video:');
    const url = isVideo ? item.src.slice('video:'.length) : item.src;
    const caption = item.caption?.[lang];
    const ratio = ratioOf(item.src);
    // In a row, each visual takes a width proportional to its shape: they all end up the same height.
    const shape = { '--ratio': ratio } as React.CSSProperties;
    return (
        <figure className={styles.figure} style={shape} data-reveal>
            {isVideo ? (
                item.controls ? (
                    <video className={styles.media} src={url} controls playsInline preload="metadata" />
                ) : (
                    // Click: opens large (lightbox), with sound and controls.
                    <button type="button" className={styles.zoom} onClick={onOpen} aria-label={caption}>
                        <video className={styles.media} src={url} autoPlay loop muted playsInline preload="metadata" data-sound />
                    </button>
                )
            ) : (
                <button type="button" className={styles.zoom} onClick={onOpen} aria-label={caption}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        className={styles.media}
                        src={`/_next/image?url=${encodeURIComponent(url)}&w=1200&q=80`}
                        srcSet={srcSet(url)}
                        sizes="(max-width: 768px) 50vw, 33vw"
                        alt={caption ?? ''}
                        loading="lazy"
                    />
                </button>
            )}
            {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
        </figure>
    );
}

export default function ProjectPage({ project, lang }: Readonly<{ project: Project; lang: Locale }>) {
    useUnlockScroll();
    const t = COPY[lang];
    const next = nextProject(project.slug);
    const rootRef = useRef<HTMLElement>(null);
    const heroRef = useRef<HTMLElement>(null);
    const nextRef = useRef<HTMLDivElement>(null);
    const router = useRouter();
    const nextHref = localePath(lang, `/projects/${next.slug}`);
    const [muted, setMuted] = useState(true);
    const [lightbox, setLightbox] = useState<string | null>(null);
    const [entered, setEntered] = useState(false);
    const [factsIn, setFactsIn] = useState(false);

    // On load: the title, subtitle and context come in (after the first paint, so it animates).
    useEffect(() => {
        const id = window.setTimeout(() => setEntered(true), 60);
        return () => window.clearTimeout(id);
    }, []);

    // Sound follows what you are watching: once it is on, the most visible video on screen
    // plays with sound (and plays, even if the browser had paused it off screen); the
    // others stay muted. Scrolling hands the sound over from one video to the next.
    useEffect(() => {
        const root = rootRef.current;
        if (!root) return;
        const videos = Array.from(root.querySelectorAll<HTMLVideoElement>('video[data-sound]'));
        let raf = 0;
        const update = () => {
            raf = 0;
            let best: HTMLVideoElement | null = null;
            let bestShown = 0;
            for (const v of videos) {
                const r = v.getBoundingClientRect();
                const shown = Math.max(0, Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0)) * Math.max(0, r.width);
                if (shown > bestShown) {
                    bestShown = shown;
                    best = v;
                }
            }
            for (const v of videos) {
                const loud = !muted && v === best;
                v.muted = !loud;
                if (loud && v.paused) v.play().catch(() => {});
            }
        };
        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(update);
        };
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', onScroll);
            cancelAnimationFrame(raf);
        };
    }, [muted]);

    // Every visual that opens large, in page order: the lightbox goes from one to the next.
    const gallery = project.chapters
        .flatMap((c) => c.media.map(mediaItem))
        .filter((m) => !(m.src.startsWith('video:') && m.controls));
    const shownAt = lightbox ? gallery.findIndex((m) => m.src === lightbox) : -1;
    const step = (direction: number) => {
        if (shownAt < 0) return;
        setLightbox(gallery[(shownAt + direction + gallery.length) % gallery.length].src);
    };
    const swipeX = useRef(0);

    useEffect(() => {
        if (!lightbox) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setLightbox(null);
            else if (e.key === 'ArrowLeft') step(-1);
            else if (e.key === 'ArrowRight') step(1);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    });

    // Hero background: blurs and darkens a little more as you scroll past it (--p goes 0 → 1).
    useEffect(() => {
        const hero = heroRef.current;
        if (!hero) return;
        let raf = 0;
        const update = () => {
            raf = 0;
            const p = Math.min(1, Math.max(0, window.scrollY / (hero.offsetHeight * 0.75)));
            hero.style.setProperty('--p', p.toFixed(3));
            // Phones: the sheet is below the text, so it simply comes in as you scroll to it.
            // Elsewhere, arriving lower in the page (reload, anchor): it is simply there.
            if (window.matchMedia(PHONE).matches) setFactsIn(window.scrollY > 24);
            else if (window.scrollY > 24) setFactsIn(true);
        };
        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(update);
        };
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', onScroll);
            cancelAnimationFrame(raf);
        };
    }, []);

    // The fact sheet comes in on the first scroll down, and the page stays still while it
    // does (so it can be read); then the page scrolls normally. Back at the top, scrolling
    // up once more sends it away, and it will come in again.
    useEffect(() => {
        if (window.matchMedia(PHONE).matches) return; // phones: see the scroll handler above
        // The page stays still just until the last line of the sheet has come in.
        const rows = document.querySelectorAll(`.${styles.fact}`).length;
        const LOCK_MS = Math.max(0, rows - 1) * 70 + 550;
        let shown = window.scrollY > 24;
        let lockedUntil = 0;
        let locking = false;
        let touchY = 0;

        const show = () => {
            shown = true;
            setFactsIn(true);
            locking = true;
            lockedUntil = performance.now() + LOCK_MS;
        };
        const hide = () => {
            shown = false;
            setFactsIn(false);
        };
        /** Should this scroll gesture be held? (direction: 1 = down, -1 = up) */
        const hold = (direction: number, now: number) => {
            if (locking) {
                // A short, fixed pause: just long enough for the sheet to come in.
                if (now < lockedUntil) return true;
                locking = false;
            }
            if (window.scrollY > 2) return false;
            if (direction > 0 && !shown) {
                show();
                return true;
            }
            if (direction < 0 && shown) hide();
            return false;
        };

        const onWheel = (e: WheelEvent) => {
            if (e.deltaY !== 0 && hold(Math.sign(e.deltaY), performance.now())) e.preventDefault();
        };
        const onTouchStart = (e: TouchEvent) => {
            touchY = e.touches[0].clientY;
        };
        const onTouchMove = (e: TouchEvent) => {
            const dy = touchY - e.touches[0].clientY;
            if (Math.abs(dy) < 6) return;
            if (hold(Math.sign(dy), performance.now()) && e.cancelable) e.preventDefault();
        };
        const onKey = (e: KeyboardEvent) => {
            const down = ['ArrowDown', 'PageDown', ' ', 'End'].includes(e.key);
            const up = ['ArrowUp', 'PageUp', 'Home'].includes(e.key);
            if ((down || up) && hold(down ? 1 : -1, performance.now())) e.preventDefault();
        };

        window.addEventListener('wheel', onWheel, { passive: false });
        window.addEventListener('touchstart', onTouchStart, { passive: true });
        window.addEventListener('touchmove', onTouchMove, { passive: false });
        window.addEventListener('keydown', onKey);
        return () => {
            window.removeEventListener('wheel', onWheel);
            window.removeEventListener('touchstart', onTouchStart);
            window.removeEventListener('touchmove', onTouchMove);
            window.removeEventListener('keydown', onKey);
        };
    }, []);

    // The next project, at the end of the page. Once at the very bottom, scrolling on
    // (wheel, swipe or keys) fills its line — scrolling back up empties it — and when it
    // is full, the next project opens. A trackpad's inertia after a flick to the bottom
    // (ever-smaller movements) does not count; real scrolling does, straight away.
    useEffect(() => {
        const wrap = nextRef.current;
        const block = wrap?.querySelector<HTMLElement>('[data-next-screen]');
        if (!wrap || !block) return;
        router.prefetch(nextHref);
        let go = 0;
        let armed = false;
        let lastWheel = 0;
        let lastAbs = 0;
        let touchY = 0;
        let timer = 0;
        let gone = false;
        let raf = 0;

        const atBottom = () => window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
        const setGo = (value: number) => {
            go = Math.min(1, Math.max(0, value));
            wrap.style.setProperty('--go', go.toFixed(3));
            if (go >= 1 && !timer && !gone) {
                timer = window.setTimeout(() => {
                    gone = true;
                    router.push(nextHref);
                }, NEXT_DELAY_MS);
            } else if (go < 1 && timer) {
                window.clearTimeout(timer);
                timer = 0;
            }
        };
        /** Feeds a scroll amount (px, + = down). Returns true if it was used by the line. */
        const pull = (dy: number) => {
            if (dy > 0 && atBottom() && armed) {
                setGo(go + dy / NEXT_PULL_PX);
                return true;
            }
            if (dy < 0 && go > 0) {
                setGo(go + dy / NEXT_PULL_PX);
                return true;
            }
            return false;
        };

        const onWheel = (e: WheelEvent) => {
            const now = performance.now();
            const gap = now - lastWheel;
            const abs = Math.abs(e.deltaY);
            // Inertia only ever slows down: a pause, or a movement growing again, means a hand.
            if (atBottom() && !armed && (gap > 90 || abs > lastAbs * 1.1 + 1)) armed = true;
            lastWheel = now;
            lastAbs = abs;
            if (pull(e.deltaY)) e.preventDefault();
        };
        const onTouchStart = (e: TouchEvent) => {
            touchY = e.touches[0].clientY;
            if (atBottom()) armed = true; // a new swipe, started at the bottom
        };
        const onTouchMove = (e: TouchEvent) => {
            const y = e.touches[0].clientY;
            const dy = (touchY - y) * 1.6;
            touchY = y;
            if (pull(dy) && e.cancelable) e.preventDefault();
        };
        const onKey = (e: KeyboardEvent) => {
            const down = ['ArrowDown', 'PageDown', ' '].includes(e.key);
            const up = ['ArrowUp', 'PageUp'].includes(e.key);
            if (down && atBottom()) armed = true;
            if ((down || up) && pull((down ? 1 : -1) * NEXT_PULL_PX * 0.25)) e.preventDefault();
        };
        // How much of the block is on screen (for its fade-in); leaving the bottom disarms.
        const onScroll = () => {
            if (raf) return;
            raf = requestAnimationFrame(() => {
                raf = 0;
                const r = block.getBoundingClientRect();
                const np = Math.min(1, Math.max(0, (window.innerHeight - r.top) / r.height));
                wrap.style.setProperty('--np', np.toFixed(3));
                if (!atBottom()) armed = false;
            });
        };

        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        window.addEventListener('wheel', onWheel, { passive: false });
        window.addEventListener('touchstart', onTouchStart, { passive: true });
        window.addEventListener('touchmove', onTouchMove, { passive: false });
        window.addEventListener('keydown', onKey);
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            window.removeEventListener('wheel', onWheel);
            window.removeEventListener('touchstart', onTouchStart);
            window.removeEventListener('touchmove', onTouchMove);
            window.removeEventListener('keydown', onKey);
            cancelAnimationFrame(raf);
            window.clearTimeout(timer);
        };
    }, [router, nextHref]);

    // Soft fade-up of texts and visuals as they enter the screen.
    useEffect(() => {
        const root = rootRef.current;
        if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        root.dataset.anim = 'on';
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        (e.target as HTMLElement).dataset.in = 'true';
                        io.unobserve(e.target);
                    }
                });
            },
            { rootMargin: '0px 0px -12% 0px' },
        );
        root.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, []);

    const facts: { label: string; value: React.ReactNode }[] = [
        { label: t.role, value: project.role[lang] },
        ...(project.client ? [{ label: t.client, value: project.client }] : []),
        { label: t.date, value: project.period[lang] },
        { label: t.status, value: STATUSES[project.status][lang] },
        { label: t.skills, value: project.skills.map((s) => SKILLS[s][lang]).join(', ') },
        { label: t.tools, value: project.tools.join(', ') },
    ];
    const credits = project.credits ?? [];
    // The sound button shows as soon as the page has a video playing on its own.
    const hasSound =
        !!project.hero.video ||
        project.chapters.some((c) => c.media.map(mediaItem).some((m) => m.src.startsWith('video:') && !m.controls));
    const delay = (i: number) => ({ '--d': `${i * 70}ms` }) as React.CSSProperties;

    return (
        <main ref={rootRef} className={styles.page}>
            <Link href={localePath(lang, '/')} className={styles.back} aria-label={t.back}>
                <Icon name="arrow" rotate={180} />
            </Link>

            {/* First screen: the visual in the background, the project and its facts on top */}
            <header ref={heroRef} className={styles.hero} data-facts={factsIn}>
                {project.hero.video ? (
                    <video className={styles.heroMedia} src={project.hero.video} autoPlay loop muted playsInline data-sound />
                ) : project.hero.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className={styles.heroMedia} src={project.hero.image} alt="" />
                ) : null}
                <div className={styles.heroShade} />

                <div className={styles.heroInner}>
                    {(() => {
                        // One after another: title, then subtitle, then the context paragraph.
                        const title = project.hero.main;
                        const sub = project.hero.sub[lang];
                        const intro = project.intro[lang];
                        const subStart = 150 + count(project.hero.main) * 110 + 120;
                        const introStart = subStart + count(sub) * 55 + 180;
                        return (
                            <div className={styles.heroText} data-in={entered}>
                                <h1 className={styles.title}>
                                    <span className={styles.titleMain}>
                                        <Words text={title} start={150} step={110} />
                                    </span>
                                    <span className={styles.subtitle}>
                                        <Words text={sub} start={subStart} step={55} />
                                    </span>
                                </h1>
                                <p className={styles.intro}>
                                    <Words text={intro} start={introStart} step={14} />
                                </p>
                                {project.link && (
                                    <a
                                        className={styles.visit}
                                        href={project.link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{ '--t': `${introStart + count(intro) * 14 + 200}ms` } as React.CSSProperties}
                                    >
                                        {project.link.label[lang]}
                                        <Icon name="out" className="icon-r" />
                                    </a>
                                )}
                            </div>
                        );
                    })()}
                    <dl className={styles.facts} data-in={factsIn}>
                        {facts.map((f, i) => (
                            <div key={f.label} className={styles.fact} style={delay(i)}>
                                <dt>{f.label}</dt>
                                <dd>{f.value}</dd>
                            </div>
                        ))}
                        {credits.length > 0 && (
                            <div className={styles.fact} style={delay(facts.length)}>
                                <dt>{t.credits}</dt>
                                <dd>
                                    <ul className={styles.credits}>
                                        {credits.map((c) => (
                                            <li key={c.role.en}>
                                                <span>{c.role[lang]}</span> {typeof c.who === 'string' ? c.who : c.who[lang]}
                                            </li>
                                        ))}
                                    </ul>
                                </dd>
                            </div>
                        )}
                    </dl>
                </div>

                {hasSound && (
                    <button
                        type="button"
                        className={styles.mute}
                        onClick={() => setMuted((m) => !m)}
                        aria-pressed={!muted}
                        aria-label={muted ? t.soundOn : t.soundOff}
                    >
                        <Icon name={muted ? 'mute' : 'sound'} />
                    </button>
                )}
            </header>

            {/* Chapters: only "Contexte" gets a title; the rest is the work itself. */}
            {project.chapters.map((chapter, ci) => {
                const items = chapter.media.map(mediaItem);
                const isContext = chapter.kind === 'context';
                // A single visual (outside "Contexte", which sets it beside its text) fills the screen.
                const layout = isContext && items.length === 1 ? 'single' : items.length === 1 ? 'full' : 'rows';
                return (
                    <section key={`${chapter.kind}-${ci}`} className={styles.chapter} data-layout={layout}>
                        {isContext ? (
                            <div className={styles.chapterHead}>
                                <h2 className={styles.chapterTitle} data-reveal>{CHAPTERS.context[lang]}</h2>
                                {chapter.text && <p className={styles.chapterText} data-reveal style={delay(1)}>{chapter.text[lang]}</p>}
                            </div>
                        ) : (
                            chapter.text && <p className={styles.lead} data-reveal>{chapter.text[lang]}</p>
                        )}
                        <div className={styles.grid}>
                            {toRows(items).map((row, ri) => (
                                <div key={ri} className={styles.row}>
                                    {row.map((item) => (
                                        <Media key={item.src} item={item} lang={lang} onOpen={() => setLightbox(item.src)} />
                                    ))}
                                </div>
                            ))}
                        </div>
                    </section>
                );
            })}

            {/* Next project: a band that says so, then its screen; keep scrolling and it opens */}
            <div ref={nextRef} className={styles.nextWrap}>
                <p className={styles.nextBand} data-next-band>
                    {t.nextBand}
                    <Icon name="arrow" rotate={90} className="icon-r" />
                </p>
                <Link href={nextHref} className={styles.next} data-next-screen>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className={styles.nextMedia} src={next.hero.image ?? next.cover.poster ?? next.cover.image} alt="" loading="lazy" />
                    <span className={styles.nextShade} />
                    <span className={styles.nextInner}>
                        <span className={styles.nextLabel}>{t.next}</span>
                        <span className={styles.nextTitle}>
                            {next.hero.main}
                            <Icon name="arrow" className={styles.nextArrow} />
                        </span>
                    </span>
                    <span className={styles.nextProgress} aria-hidden="true">
                        <span className={styles.nextHint}>{t.keepScrolling}</span>
                        <span className={styles.nextLine} />
                    </span>
                </Link>
            </div>

            {lightbox && (
                // Click on the left half: previous visual; right half: next one (or arrow keys, or
                // a swipe). The cross or Escape closes it.
                <div
                    className={styles.lightbox}
                    onClick={(e) => step(e.clientX < window.innerWidth / 2 ? -1 : 1)}
                    onTouchStart={(e) => (swipeX.current = e.touches[0].clientX)}
                    onTouchEnd={(e) => {
                        const dx = e.changedTouches[0].clientX - swipeX.current;
                        if (Math.abs(dx) > 50) step(dx > 0 ? -1 : 1);
                    }}
                    role="dialog"
                    aria-modal="true"
                >
                    {lightbox.startsWith('video:') ? (
                        // Videos play large with sound and their controls (a click on them does not navigate).
                        <video
                            key={lightbox}
                            src={lightbox.slice('video:'.length)}
                            controls
                            autoPlay
                            loop
                            playsInline
                            onClick={(e) => e.stopPropagation()}
                        />
                    ) : (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img key={lightbox} src={`/_next/image?url=${encodeURIComponent(lightbox)}&w=1920&q=85`} alt={gallery[shownAt]?.caption?.[lang] ?? ''} />
                    )}
                    {gallery[shownAt]?.caption?.[lang] && <p className={styles.lightboxInfo}>{gallery[shownAt].caption![lang]}</p>}
                    <button
                        type="button"
                        className={styles.lightboxClose}
                        aria-label={t.close}
                        onClick={(e) => {
                            e.stopPropagation();
                            setLightbox(null);
                        }}
                    >
                        <Icon name="close" />
                    </button>
                </div>
            )}
        </main>
    );
}
