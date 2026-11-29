'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import type { BiblioItem, BiblioKind } from '@/data/bibliotheque';
import styles from './Bibliotheque.module.css';
import Icon from '@/components/Icon';

const KINDS: { key: BiblioKind; label: string }[] = [
    { key: 'inspiration', label: 'Inspirations' },
    { key: 'source', label: 'Sources de veille' },
    { key: 'artist', label: 'Artistes & studios' },
    { key: 'type', label: 'Typographie' },
    { key: 'color', label: 'Couleur' },
    { key: 'tool', label: 'Outils' },
    { key: 'read', label: 'À lire' },
];

// Display order of the categories inside each space.
const CATEGORY_ORDER = [
    'Scrollytelling', 'Exploration', 'Typo', 'Couleur', 'Interaction', 'Interface OS', '3D / WebGL', 'Minimal',
    'Portfolio', 'Produit', 'Craft UI', 'Veille graphique', 'Branding', 'Prix & palmarès', 'Art', 'Magazine',
    'Designers', 'Studios', 'Photographes', 'Illustrateurs', 'Typographes', 'Réalisateurs',
    'Bibliothèques de fontes', 'Fonderies', 'Outils & apprentissage', 'Mockups', 'Images & photos',
    'Icônes & animations', 'IA générative', 'Son', '3D & TouchDesigner', 'Ressources & générateurs',
    'Palettes & générateurs', 'Dégradés', 'Accessibilité', 'Inspiration couleur', 'Articles', 'Livres', 'Événements',
];

const WIN_WIDTH = 520;
const GAP = 16;
const MIN_WIN_H = 320;

interface OpenWindow {
    id: string;
    x: number;
    y: number;
    z: number;
}

function domainOf(url: string) {
    try {
        const u = new URL(url);
        const path = u.pathname.length > 1 ? u.pathname.replace(/\/$/, '') : '';
        return u.hostname.replace(/^www\./, '') + path;
    } catch {
        return url;
    }
}

const safeUrl = (url: string) => (url.startsWith('https://') ? url : null);

function hash(s: string) {
    let h = 0;
    for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    return h;
}

function Cover({ item, big = false }: { item: BiblioItem; big?: boolean }) {
    const href = safeUrl(item.url);
    const [broken, setBroken] = useState(false);
    const showImage = item.image && !broken;
    const inner = (
        <div className={`${styles.cover} ${styles[`tone${hash(item.name) % 4}`]} ${big ? styles.coverBig : ''}`}>
            {showImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.image!} alt={`Aperçu de ${item.name}`} loading="lazy" decoding="async" onError={() => setBroken(true)} />
            ) : (
                <span className={styles.word}>{item.name}</span>
            )}
            {!big && item.love && <span className={styles.love}><Icon name="heart" className="icon-l" />Coup de cœur</span>}
            {href && <span className={styles.openHint}>Ouvrir le site<Icon name="out" className="icon-r" /></span>}
        </div>
    );
    if (!href) return inner;
    return (
        <a className={styles.coverLink} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Ouvrir ${item.name} dans un nouvel onglet`}>
            {inner}
        </a>
    );
}

export default function Bibliotheque({ items }: { items: BiblioItem[] }) {
    const [kind, setKind] = useState<BiblioKind>('inspiration');
    const [cat, setCat] = useState<string | null>(null);
    const [loveOnly, setLoveOnly] = useState(false);
    const [query, setQuery] = useState('');
    const [windows, setWindows] = useState<OpenWindow[]>([]);
    const zRef = useRef(100);
    const openedRef = useRef(0);
    const [viewport, setViewport] = useState({ w: 1280, h: 800, mobile: false });

    // The home page locks html/body for its drag canvas; this page scrolls normally.
    useEffect(() => {
        const html = document.documentElement;
        const body = document.body;
        const previous = {
            htmlOverflow: html.style.overflow,
            htmlTouchAction: html.style.touchAction,
            bodyOverflow: body.style.overflow,
            bodyPosition: body.style.position,
            bodyHeight: body.style.height,
        };
        html.style.overflow = 'auto';
        html.style.touchAction = 'auto';
        body.style.overflow = 'auto';
        body.style.position = 'static';
        body.style.height = 'auto';
        return () => {
            html.style.overflow = previous.htmlOverflow;
            html.style.touchAction = previous.htmlTouchAction;
            body.style.overflow = previous.bodyOverflow;
            body.style.position = previous.bodyPosition;
            body.style.height = previous.bodyHeight;
        };
    }, []);

    useEffect(() => {
        const update = () => setViewport({ w: window.innerWidth, h: window.innerHeight, mobile: window.innerWidth <= 640 });
        update();
        window.addEventListener('resize', update);
        return () => window.removeEventListener('resize', update);
    }, []);

    const byId = useMemo(() => new Map(items.map((item) => [item.id, item])), [items]);
    const counts = useMemo(() => {
        const c = new Map<BiblioKind, number>();
        for (const item of items) c.set(item.kind, (c.get(item.kind) ?? 0) + 1);
        return c;
    }, [items]);

    const inKind = useMemo(() => items.filter((item) => item.kind === kind), [items, kind]);
    const categories = useMemo(() => {
        const present = new Map<string, number>();
        for (const item of inKind) for (const c of item.cats) present.set(c, (present.get(c) ?? 0) + 1);
        return [...present.entries()].sort((a, b) => {
            const ia = CATEGORY_ORDER.indexOf(a[0]);
            const ib = CATEGORY_ORDER.indexOf(b[0]);
            return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
        });
    }, [inKind]);
    const loveCount = inKind.filter((item) => item.love).length;

    const visible = useMemo(() => {
        const words = query.toLowerCase().split(/\s+/).filter(Boolean);
        return inKind.filter((item) => {
            if (cat && !item.cats.includes(cat)) return false;
            if (loveOnly && !item.love) return false;
            if (!words.length) return true;
            const hay = [item.name, item.url, ...item.keywords, ...item.cats].join(' ').toLowerCase();
            return words.every((w) => hay.includes(w));
        });
    }, [inKind, cat, loveOnly, query]);

    const switchKind = (k: BiblioKind) => {
        setKind(k);
        setCat(null);
        setLoveOnly(false);
    };

    // ---------- windows ----------
    const fitY = useCallback((y: number) => Math.max(GAP, Math.min(y, viewport.h - MIN_WIN_H - GAP)), [viewport.h]);

    const openWindow = (id: string) => {
        setWindows((current) => {
            const z = ++zRef.current;
            const existing = current.find((w) => w.id === id);
            if (existing) return current.map((w) => (w.id === id ? { ...w, z } : w));
            const offset = (openedRef.current++ % 6) * 24;
            const width = Math.min(WIN_WIDTH, viewport.w - 32);
            const x = Math.max(GAP, Math.min(viewport.w - width - GAP, viewport.w / 2 - width / 2 + offset - 60));
            return [...current, { id, x, y: fitY(24 + offset), z }];
        });
    };
    const closeWindow = (id: string) => setWindows((current) => current.filter((w) => w.id !== id));
    const focusWindow = (id: string) => {
        const z = ++zRef.current;
        setWindows((current) => current.map((w) => (w.id === id ? { ...w, z } : w)));
    };
    const moveWindow = (id: string, x: number, y: number) => {
        setWindows((current) => current.map((w) => (w.id === id ? { ...w, x, y } : w)));
    };

    // Click outside every window closes them; Escape closes the top one.
    useEffect(() => {
        if (!windows.length) {
            openedRef.current = 0;
            return;
        }
        const onPointerDown = (e: PointerEvent) => {
            const target = e.target as Element;
            if (target.closest(`.${styles.win}, .${styles.metaBtn}`)) return;
            setWindows([]);
        };
        const onKey = (e: KeyboardEvent) => {
            if (e.key !== 'Escape') return;
            setWindows((current) => {
                if (!current.length) return current;
                const top = current.reduce((a, b) => (a.z > b.z ? a : b));
                return current.filter((w) => w.id !== top.id);
            });
        };
        document.addEventListener('pointerdown', onPointerDown);
        window.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('pointerdown', onPointerDown);
            window.removeEventListener('keydown', onKey);
        };
    }, [windows.length]);

    const topZ = windows.length ? Math.max(...windows.map((w) => w.z)) : 0;

    return (
        <main className={styles.page}>
            <Link href="/" className={styles.back} aria-label="Retour au portfolio"><Icon name="arrow" rotate={180} /></Link>

            <header className={styles.top}>
                <p className={styles.eyebrow}>
                    <span>Agathe Rapin</span>
                    <span className={styles.accent}>{items.length} ressources en libre accès</span>
                </p>
                <h1 className={styles.title}>Bibliothèque <em>graphique</em></h1>
                <p className={styles.lede}>
                    Ici <i>no gatekeeping</i> ! Accédez librement à mes ressources : des sites que j'adore, de quoi trouver un peu d'inspiration, des artistes, des fonderies.. et tout plein de super choses.
                    <br></br>Je crois que j'aime en apprendre sur le design plus que le pratiquer lol.
                </p>

                <div className={styles.kinds} role="group" aria-label="Espaces">
                    {KINDS.map(({ key, label }) => (
                        <button key={key} type="button" aria-pressed={kind === key} onClick={() => switchKind(key)}>
                            {label} <span className={styles.n}>{counts.get(key) ?? 0}</span>
                        </button>
                    ))}
                </div>

                <div className={styles.toolbar}>
                    <label className={styles.search} htmlFor="biblio-search">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                            <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.6" />
                            <path d="m11 11 3.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                        </svg>
                        <input
                            id="biblio-search"
                            type="search"
                            placeholder="Chercher un site, un mot-clé…"
                            autoComplete="off"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                    </label>
                    <span className={styles.count}>{visible.length} / {inKind.length} sites</span>
                </div>

                <div className={styles.chipsScroll}>
                    <div className={styles.chips} role="group" aria-label="Filtres">
                        <button type="button" className={styles.chip} aria-pressed={!cat && !loveOnly} onClick={() => { setCat(null); setLoveOnly(false); }}>
                            Tout <span className={styles.n}>{inKind.length}</span>
                        </button>
                        {loveCount > 0 && (
                            <button type="button" className={`${styles.chip} ${styles.sep}`} aria-pressed={loveOnly} onClick={() => setLoveOnly((v) => !v)}>
                                <Icon name="heart" className="icon-l" />Coups de cœur <span className={styles.n}>{loveCount}</span>
                            </button>
                        )}
                        {categories.map(([name, n], i) => (
                            <button
                                key={name}
                                type="button"
                                className={`${styles.chip} ${i === 0 ? styles.sep : ''}`}
                                aria-pressed={cat === name}
                                onClick={() => setCat((current) => (current === name ? null : name))}
                            >
                                {name} <span className={styles.n}>{n}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </header>

            {visible.length ? (
                <section className={styles.grid} aria-live="polite">
                    {visible.map((item) => (
                        <article key={item.id} className={styles.card}>
                            <Cover item={item} />
                            <button type="button" className={styles.metaBtn} onClick={() => openWindow(item.id)} aria-label={`Ouvrir la fiche de ${item.name}`}>
                                <span className={styles.name}>{item.name}</span>
                                <span className={styles.domain}>{domainOf(item.url)}</span>
                                {item.keywords.length > 0 && (
                                    <span className={styles.kw}>
                                        {item.keywords.slice(0, 4).map((k) => <span key={k}>{k}</span>)}
                                    </span>
                                )}
                            </button>
                        </article>
                    ))}
                </section>
            ) : (
                <div className={styles.empty}>
                    <strong>Rien ne correspond</strong>
                    <span>Retire un filtre ou change ta recherche.</span>
                </div>
            )}

            {windows.map((w) => {
                const item = byId.get(w.id);
                if (!item) return null;
                return (
                    <Window
                        key={w.id}
                        item={item}
                        state={w}
                        focused={w.z === topZ}
                        viewport={viewport}
                        onClose={() => closeWindow(w.id)}
                        onFocus={() => focusWindow(w.id)}
                        onMove={(x, y) => moveWindow(w.id, x, y)}
                        onPickCategory={(c) => { setCat(c); setLoveOnly(false); }}
                    />
                );
            })}
        </main>
    );
}

function Window({
    item, state, focused, viewport, onClose, onFocus, onMove, onPickCategory,
}: {
    item: BiblioItem;
    state: OpenWindow;
    focused: boolean;
    viewport: { w: number; h: number; mobile: boolean };
    onClose: () => void;
    onFocus: () => void;
    onMove: (x: number, y: number) => void;
    onPickCategory: (c: string) => void;
}) {
    const drag = useRef<{ sx: number; sy: number; ox: number; oy: number } | null>(null);
    const [dragging, setDragging] = useState(false);
    const href = safeUrl(item.url);
    const maxHeight = viewport.mobile ? undefined : Math.max(160, Math.min(760, viewport.h - state.y - GAP));

    const onBarDown = (e: React.PointerEvent<HTMLDivElement>) => {
        if (viewport.mobile || e.button !== 0) return;
        if ((e.target as Element).closest('button')) return;
        drag.current = { sx: e.clientX, sy: e.clientY, ox: state.x, oy: state.y };
        e.currentTarget.setPointerCapture(e.pointerId);
        setDragging(true);
    };
    const onBarMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (!drag.current) return;
        const { sx, sy, ox, oy } = drag.current;
        const x = Math.max(80 - WIN_WIDTH, Math.min(viewport.w - 80, ox + e.clientX - sx));
        const y = Math.max(0, Math.min(viewport.h - 44, oy + e.clientY - sy));
        onMove(x, y);
    };
    const onBarUp = () => {
        drag.current = null;
        setDragging(false);
    };

    return (
        <section
            className={`${styles.win} ${focused ? styles.focused : ''} ${dragging ? styles.dragging : ''}`}
            style={viewport.mobile ? { zIndex: state.z } : { left: state.x, top: state.y, zIndex: state.z, maxHeight }}
            role="dialog"
            aria-label={item.name}
            onPointerDown={onFocus}
        >
            <div className={styles.bar} onPointerDown={onBarDown} onPointerMove={onBarMove} onPointerUp={onBarUp} onPointerCancel={onBarUp}>
                <span className={styles.dot} />
                <span className={styles.barTitle}>{domainOf(item.url)}</span>
                <button type="button" className={styles.x} onClick={onClose} aria-label="Fermer la fenêtre"><Icon name="close" /></button>
            </div>
            <div className={styles.winBody}>
                <Cover item={item} big />
                <h2 className={styles.winTitle}>{item.name}</h2>
                {href ? (
                    <a className={styles.visit} href={href} target="_blank" rel="noopener noreferrer">Visiter le site<Icon name="out" className="icon-r" /></a>
                ) : (
                    <span className={styles.domain}>{domainOf(item.url)}</span>
                )}
                {item.cats.length > 0 && (
                    <div className={styles.field}>
                        <span className={styles.label}>Catégories</span>
                        <div className={styles.chips}>
                            {item.cats.map((c) => (
                                <button key={c} type="button" className={styles.chip} aria-pressed={false} onClick={() => onPickCategory(c)}>{c}</button>
                            ))}
                        </div>
                    </div>
                )}
                {item.keywords.length > 0 && (
                    <div className={styles.field}>
                        <span className={styles.label}>Mots-clés</span>
                        <span className={styles.kw}>{item.keywords.map((k) => <span key={k}>{k}</span>)}</span>
                    </div>
                )}
            </div>
        </section>
    );
}
