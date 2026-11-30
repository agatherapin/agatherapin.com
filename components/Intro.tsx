'use client';

import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import Icon from '@/components/Icon';
import { CV_HREF } from '@/components/About';
import type { Locale } from '@/lib/i18n';
import { INTRO_SEEN_KEY } from '@/lib/intro';
import { TOOL_LOGOS } from '@/lib/icons/tools';
import { getProject } from '@/data/projects';
import styles from './Intro.module.css';

// Home intro, shown on the first visit only. Built block by block.
//
// Block 1 — text. On arrival the whole block is blurred. As you scroll, the
// text comes out of the blur piece by piece (cut at each full stop and comma);
// a piece that is sharp stays sharp, so at the end the whole block is readable.
// The first piece ("Construire des expériences,") is always sharp.
// The text is signed "Agathe Rapin" (pink Instrument Serif, "Rapin" in italics)
// right after the last word, on the last line; the signature is always sharp.
//
// Once fully revealed, block 1 fades away in place before the next passage.
//
// Block 2 — skills. Straight after block 1: the sentence "La polyvalence au
// service de la création" (Instrument Serif, "polyvalence" and "création" in
// italics) comes in word by word, each word rising from behind a mask, blurred
// then sharp, while five tall bands (the skills) rise in. Scrolling back up sends
// the words down again; coming back replays them.
// As you scroll, the bands open one after another into a card filled with a
// visual from a project, the skill name at the bottom left, and below it the
// logos of the tools used for that skill. The band
// where you are is bright pink, the others darken the further away they are.
// The opening follows the scroll with its own extra inertia.
//
// Block 3 — call to action, four buttons: index, canvas, email, CV.
// The blocks overlap a little so they follow each other without empty screens.

// One entry per sentence. Put \n where a new line must start (anywhere in a sentence).
// On computers the lines never re-wrap on their own: the \n decide them.
const TEXT = {
    fr: [
        'Construire des expériences, pas de simples sites.',
        '\nJe suis designer graphique et développeuse créative, \nje vous accompagne dans vos projets de la conception \nà la création.',
        'Penser, accompagner, créer.',
    ],
    en: [
        'Building experiences, not just websites.',
        '\nI\'m a graphic designer and creative developer, \nsupporting your projects \nfrom concept to creation.',
        'Think, support, create.',
    ],
};

const COPY = {
    fr: {
        skip: 'Passer l\'intro',
        hurry: 'Pour les pressés',
        explore: 'Pour les explorateurs',
        work: 'Travaillons ensemble',
        hire: 'Recrutez-moi dans votre équipe',
    },
    en: {
        skip: 'Skip intro',
        hurry: 'In a hurry',
        explore: 'For explorers',
        work: 'Let\'s work together',
        hire: 'Hire me for your team',
    },
};

const EMAIL = 'agatherapinpro@gmail.com';

/**
 * Cuts the text after each comma and full stop: "Penser, accompagner, créer." → 3 pieces.
 * Each piece is a list of lines: a \n inside it means "new line here".
 */
function pieces(sentences: string[]) {
    return sentences
        .flatMap((sentence) => sentence.match(/[^,.]+[,.]?/g) ?? [sentence])
        .map((p) => p.replace(/^ +| +$/g, ''))
        .filter((p) => p.trim())
        .map((p) => p.split('\n').map((line) => line.trim()));
}

/** Number of pieces, from the start, that are sharp from the very first frame and never blur. */
const ALWAYS_SHARP = 1;

/** Block 2 sentence (the parts are joined on one line). *Words between stars* are set in italics. */
const TRANSITION = {
    fr: ['La *polyvalence*', 'au service', 'de la *création*'],
    en: ['*Versatility*', 'in the service', 'of *creation*'],
};

// ---------- RÉGLAGES DU BLOC 2 (phrase + compétences) ----------
// La progression du passage va de 0 (il arrive) à 1 (il part).
// Sa longueur de scroll se règle dans Intro.module.css (.transition, height).
/** La phrase et les bandes apparaissent entre ces deux moments (la phrase part dès le premier). */
const SKILLS_IN = [0.024, 0.097];
/** Les bandes s'ouvrent l'une après l'autre entre ces deux moments (la dernière se referme à la fin). */
const OPEN = [0.121, 0.827];
/** Puis la phrase et les bandes repartent (l'arrivée à l'envers) entre ces deux moments. */
const SKILLS_OUT = [0.86, 0.96];
/** Part du temps où une bande reste ouverte sans bouger (0 = jamais, 0.8 = longtemps). */
const HOLD = 0.6;
/** Le rose s'éteint sur cette distance (en nombre de bandes) autour de la bande ouverte. */
const PINK_REACH = 1.6;
/** Inertie des bandes : plus c'est petit, plus elles suivent le scroll avec retard et souplesse (0.04 à 0.2). */
const CARD_INERTIA = 0.07;
// Tailles des bandes et des logos : Intro.module.css (--pill-h, --narrow, --wide).
// -------------------------------------------------------------------

/** The five skills: name, the project whose visual illustrates it, the tools used for it. */
const SKILL_CARDS = [
    { name: { fr: 'Web design & interactif', en: 'Web & interactive design' }, project: 'wandanlage', tools: ['Figma', 'HTML/CSS', 'TouchDesigner'] },
    { name: { fr: 'Motion design', en: 'Motion design' }, project: 'motion-for-muji', tools: ['After Effects', 'Premiere Pro', 'Blender'] },
    { name: { fr: 'Identité visuelle', en: 'Visual identity' }, project: 'tamisee', tools: ['Illustrator', 'Photoshop'] },
    { name: { fr: 'Direction artistique', en: 'Art direction' }, project: 'interferences', tools: ['Photoshop', 'Figma'] },
    { name: { fr: 'Édition & typographie', en: 'Editorial & typography' }, project: 'typographic-lexicon', tools: ['InDesign', 'Illustrator'] },
];

/** Splits "La *polyvalence* au…" into words, keeping track of the italic ones. */
function transitionWords(text: string) {
    let italic = false;
    return text.split(' ').map((raw) => {
        const startsItalic = raw.startsWith('*');
        if (startsItalic) italic = true;
        const word = raw.replace(/\*/g, '');
        const isItalic = italic;
        if (raw.endsWith('*') || (startsItalic && raw.length > 1 && raw.slice(1).includes('*'))) italic = false;
        return { word, italic: isItalic };
    });
}

/** Share of block 1's scroll used to fade it away once revealed. */
const BLOCK1_EXIT = 0.22;

type Phase = 'playing' | 'leaving' | 'done';

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeInOut = (v: number) => (v < 0.5 ? 4 * v ** 3 : 1 - (-2 * v + 2) ** 3 / 2);
const range = (v: number, [a, b]: number[]) => clamp01((v - a) / (b - a));
/** Item i of n gets its own slice of p, slightly after the previous one. */
const stagger = (p: number, i: number, n: number, step = 0.12) => clamp01((p * (1 + (n - 1) * step) - i * step));

function markSeen() {
    try {
        localStorage.setItem(INTRO_SEEN_KEY, '1');
    } catch {
        /* private mode: the intro will simply show again next time */
    }
}

export default function Intro({ lang }: Readonly<{ lang: Locale }>) {
    const t = COPY[lang];
    const rootRef = useRef<HTMLDivElement>(null);
    const blockRef = useRef<HTMLElement>(null);
    const transitionRef = useRef<HTMLElement>(null);
    const stageRef = useRef<HTMLDivElement>(null);

    const phaseRef = useRef<Phase>('playing');
    const [phase, setPhase] = useState<Phase>('playing');

    // An inline script in the layout already hid the intro before paint for returning visitors.
    useEffect(() => {
        const forced = new URLSearchParams(window.location.search).has('intro');
        if (!forced && document.documentElement.dataset.introSeen) {
            phaseRef.current = 'done';
            setPhase('done');
        }
    }, []);

    /** Closes the intro; `view` opens the home on the canvas or on the index. */
    const finish = useCallback((view?: 'canvas' | 'index') => {
        if (phaseRef.current !== 'playing') return;
        if (view) window.dispatchEvent(new CustomEvent('portfolio:view', { detail: view }));
        phaseRef.current = 'leaving';
        setPhase('leaving');
        markSeen();
        window.setTimeout(() => {
            phaseRef.current = 'done';
            setPhase('done');
        }, 700);
    }, []);

    // Scroll-driven, with a little inertia so the blur eases in and out.
    useEffect(() => {
        const root = rootRef.current;
        if (!root || phase !== 'playing') return;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let raf = 0;
        let smooth = root.scrollTop;

        let openAt: number | null = null; // which band is open, with its own inertia

        function renderSkills(tp: number) {
            const stage = stageRef.current;
            if (!stage) return;

            // The sentence comes in with the bands, and leaves when the passage is gone
            // (scrolled past): coming back from either side replays its reveal.
            const phrase = stage.querySelector<HTMLElement>('[data-line]');
            // "false" = not yet (below its mask), "true" = shown, "out" = gone upwards.
            if (phrase) phrase.dataset.in = tp < SKILLS_IN[0] ? 'false' : tp < SKILLS_OUT[0] ? 'true' : 'out';

            // Bands and logos rise in, one after another.
            const appear = range(tp, SKILLS_IN);
            const pills = Array.from(stage.querySelectorAll<HTMLElement>('[data-pill]'));
            // …and leave upwards, in the same order: the first band (Web design) blurs and
            // goes up first, the last one (Édition) stays sharp until the end.
            const leave = range(tp, SKILLS_OUT);
            pills.forEach((el, i) => {
                el.style.setProperty('--in', stagger(appear, i, pills.length).toFixed(3));
                el.style.setProperty('--out', stagger(leave, i, pills.length).toFixed(3));
            });

            // Which band is open: goes from -1 (none) to the last band, pausing on each one,
            // and follows the scroll with extra inertia.
            // One extra step at the end: past the last band, so it closes again.
            const raw = range(tp, OPEN) * (pills.length + 1) - 1;
            const n = Math.floor(raw);
            const goal = Math.min(pills.length, n + easeInOut(clamp01((raw - n - HOLD / 2) / (1 - HOLD))));
            if (openAt === null || reduced) openAt = goal;
            else openAt += (goal - openAt) * CARD_INERTIA;
            if (Math.abs(goal - openAt) < 0.001) openAt = goal;
            const f = openAt;
            pills.forEach((el, i) => {
                const d = Math.abs(i - f);
                const open = clamp01(1 - d);
                el.style.setProperty('--wt', open.toFixed(3));
                // The open band shows its visual, so its closest neighbours carry the bright pink.
                el.style.setProperty('--pink', clamp01(1 - Math.max(0, d - 0.8) / PINK_REACH).toFixed(3));
                const video = el.querySelector('video');
                if (video) {
                    if (open > 0.4 && video.paused) video.play().catch(() => {});
                    else if (open <= 0.4 && !video.paused) video.pause();
                }
            });

            return f !== goal; // still moving
        }

        let skillsMoving = false;
        function render() {
            const target = root!.scrollTop;
            smooth += (target - smooth) * (reduced ? 1 : 0.12);
            if (Math.abs(target - smooth) < 0.5) smooth = target;

            const block = blockRef.current;
            if (block) {
                const sentences = Array.from(block.querySelectorAll<HTMLElement>('[data-sentence]'));
                const span = block.offsetHeight - root!.clientHeight; // scroll while the block is pinned
                const raw = span > 0 ? clamp01((smooth - block.offsetTop) / span) : 1;
                // First part of the scroll: reveal. Last part: the whole block fades away.
                const p = clamp01(raw / (1 - BLOCK1_EXIT));
                const exit = clamp01((raw - (1 - BLOCK1_EXIT)) / BLOCK1_EXIT);
                block.style.setProperty('--exit', exit.toFixed(3));
                const n = sentences.length - ALWAYS_SHARP;
                sentences.forEach((el, i) => {
                    // Each piece gets its own slice of the scroll; once revealed it stays sharp.
                    const k = i < ALWAYS_SHARP ? 1 : clamp01(p * n - (i - ALWAYS_SHARP));
                    el.style.setProperty('--k', k.toFixed(3));
                });
            }

            const transition = transitionRef.current;
            if (transition) {
                const span = transition.offsetHeight - root!.clientHeight;
                const tp = span > 0 ? clamp01((smooth - transition.offsetTop) / span) : 0;
                // Fades in, holds, fades out at the very end.
                const fade = clamp01(tp / 0.06) * (1 - clamp01((tp - 0.96) / 0.04));
                transition.style.setProperty('--fade', fade.toFixed(3));
                skillsMoving = renderSkills(tp) ?? false;
            }

            raf = smooth !== target || skillsMoving ? requestAnimationFrame(render) : 0;
        }

        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(render);
        };
        const onResize = () => onScroll();
        render();
        root.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onResize);
        return () => {
            root.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onResize);
            cancelAnimationFrame(raf);
        };
    }, [phase, finish]);

    // Keyboard: the canvas listens to arrow keys too, so take them first while the intro plays.
    useEffect(() => {
        if (phase !== 'playing') return;
        function onKey(e: KeyboardEvent) {
            const root = rootRef.current;
            if (!root) return;
            if (e.key === 'Escape') {
                finish();
                return;
            }
            const down = ['ArrowDown', 'ArrowRight', 'PageDown', ' '].includes(e.key);
            const up = ['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key);
            if (!down && !up) return;
            e.preventDefault();
            e.stopPropagation();
            root.scrollBy({ top: (down ? 1 : -1) * root.clientHeight * 0.3, behavior: 'smooth' });
        }
        window.addEventListener('keydown', onKey, true);
        return () => window.removeEventListener('keydown', onKey, true);
    }, [phase, finish]);

    if (phase === 'done') return null;

    return (
        <div ref={rootRef} className={`${styles.intro} intro-overlay`} data-phase={phase} role="dialog" aria-label="Introduction">
            {/* Block 1 — text revealed sentence by sentence (pinned while it reveals) */}
            <section ref={blockRef} className={styles.block}>
                <div className={styles.pin}>
                    <p className={styles.text}>
                        {pieces(TEXT[lang]).map((piece, i) => (
                            <span
                                key={i}
                                data-sentence
                                className={styles.sentence}
                                style={i < ALWAYS_SHARP ? ({ '--k': 1 } as React.CSSProperties) : undefined}
                            >
                                {piece.map((line, j) => (
                                    <Fragment key={j}>
                                        {j > 0 && <>{' '}<br /></>}
                                        {/* "je" never ends a line on its own (non-breaking space after it) */}
                                        {line.replace(/\b(je|Je|I) /g, '$1\u00a0')}
                                    </Fragment>
                                ))}{' '}
                            </span>
                        ))}
                        {/* Signature, right after the last word, always sharp. */}
                        <span className={styles.signature}>
                            Agathe <i>Rapin</i>
                        </span>
                    </p>
                </div>
            </section>
            {/* Block 2 — the sentence and the skills */}
            <section ref={transitionRef} className={styles.transition}>
                <div ref={stageRef} className={`${styles.pin} ${styles.stage}`}>
                    <div className={styles.skillsWrap}>
                        <div className={styles.skillsGroup}>
                            <p
                                className={`${styles.line} ${styles.smallPhrase}`}
                                data-line
                                data-in="false"
                                aria-label={TRANSITION[lang].join(' ').replace(/\*/g, '')}
                            >
                                {transitionWords(TRANSITION[lang].join(' ')).map((w, wi) => (
                                    <Fragment key={wi}>
                                        {wi > 0 && ' '}
                                        <span className={styles.mask} aria-hidden="true">
                                            <span
                                                className={w.italic ? styles.wordItalic : styles.word}
                                                style={{ '--i': wi } as React.CSSProperties}
                                            >
                                                {w.word}
                                            </span>
                                        </span>
                                    </Fragment>
                                ))}
                            </p>
                            <ul className={styles.pills} aria-label={lang === 'fr' ? 'Mes compétences' : 'My skills'}>
                                {SKILL_CARDS.map((card) => {
                                    const cover = getProject(card.project)?.cover;
                                    return (
                                        <li key={card.project} className={styles.skill} data-pill>
                                            <div className={styles.pill}>
                                                {cover?.video ? (
                                                    <video
                                                        className={styles.pillMedia}
                                                        src={cover.video}
                                                        poster={cover.poster ?? cover.image}
                                                        muted
                                                        loop
                                                        playsInline
                                                        preload="none"
                                                    />
                                                ) : cover ? (
                                                    // eslint-disable-next-line @next/next/no-img-element
                                                    <img className={styles.pillMedia} src={cover.image} alt="" loading="lazy" />
                                                ) : null}
                                                <span className={styles.pillShade} />
                                                <h3 className={styles.pillTitle}>{card.name[lang]}</h3>
                                                <span className={styles.pillLabel} aria-hidden="true">{card.name[lang]}</span>
                                            </div>
                                            <ul className={styles.skillTools} aria-label={lang === 'fr' ? 'Outils' : 'Tools'}>
                                                {card.tools.map((name, ti) => {
                                                    const tool = TOOL_LOGOS.find((t) => t.name === name);
                                                    if (!tool) return null;
                                                    return (
                                                        <li key={name} className={styles.tool} style={{ '--t': ti } as React.CSSProperties}>
                                                            <svg viewBox="0 0 24 24" className={styles.logo} role="img" aria-label={tool.name}>
                                                                {tool.path ? (
                                                                    <path d={tool.path} />
                                                                ) : (
                                                                    <>
                                                                        <rect x="0" y="1.5" width="24" height="21" rx="4" />
                                                                        <text x="12" y="16.4" textAnchor="middle" className={styles.tileText}>{tool.tile}</text>
                                                                    </>
                                                                )}
                                                            </svg>
                                                        </li>
                                                    );
                                                })}
                                            </ul>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Block 3 — call to action */}
            <section className={styles.cta}>
                <nav className={styles.ctaGrid} aria-label="Introduction">
                    <button type="button" className={styles.ctaButton} onClick={() => finish('index')}>
                        {t.hurry}
                        <Icon name="arrow" className={styles.ctaIcon} />
                    </button>
                    <button type="button" className={styles.ctaButton} onClick={() => finish('canvas')}>
                        {t.explore}
                        <Icon name="eye" className={styles.ctaIcon} />
                    </button>
                    <a className={`${styles.ctaButton} ${styles.ctaMain}`} href={`mailto:${EMAIL}`}>
                        {t.work}
                        <Icon name="mail" className={styles.ctaIcon} />
                    </a>
                    <a className={`${styles.ctaButton} ${styles.ctaMain}`} href={CV_HREF[lang]} download>
                        {t.hire}
                        <Icon name="arrow" rotate={90} className={styles.ctaIcon} />
                    </a>
                </nav>
            </section>

            <button type="button" className={styles.skip} onClick={() => finish()}>
                {t.skip}
                <Icon name="arrow" className="icon-r" />
            </button>
        </div>
    );
}
