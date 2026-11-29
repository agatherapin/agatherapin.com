'use client';

import Link from 'next/link';
import type { ArchiveVersion } from '@/data/archives';
import { localePath, type Locale } from '@/lib/i18n';
import { useUnlockScroll } from '@/lib/useUnlockScroll';
import styles from './ArchiveList.module.css';
import Icon from '@/components/Icon';

const COPY = {
    fr: {
        back: 'Retour au site',
        title: 'Archives',
        lede: 'Chaque version de ce site reste en ligne, telle qu\'elle était. Pas en capture d\'écran : vous pouvez vous y promener.',
        current: 'Version actuelle',
        currentName: 'En construction',
        currentConcept: 'Celle que vous êtes en train de visiter.',
        visit: 'Visiter',
        now: 'Depuis novembre 2026',
    },
    en: {
        back: 'Back to the site',
        title: 'Archives',
        lede: 'Every version of this site stays online, exactly as it was. Not as a screenshot: you can wander around in it.',
        current: 'Current version',
        currentName: 'Under construction',
        currentConcept: 'The one you are visiting right now.',
        visit: 'Visit',
        now: 'Since November 2026',
    },
};

export default function ArchiveList({ lang, versions }: Readonly<{ lang: Locale; versions: ArchiveVersion[] }>) {
    useUnlockScroll();
    const t = COPY[lang];
    const nextNumber = versions.length + 1;

    return (
        <main className={styles.page}>
            <Link href={localePath(lang, '/')} className={styles.back}><Icon name="arrow" rotate={180} className="icon-l" />{t.back}</Link>

            <header className={styles.header}>
                <h1 className={styles.title}>{t.title}</h1>
                <p className={styles.lede}>{t.lede}</p>
            </header>

            <ol className={styles.list}>
                <li className={`${styles.row} ${styles.rowCurrent}`}>
                    <Link href={localePath(lang, '/')} className={styles.link}>
                        <div className={`${styles.thumb} ${styles.thumbCurrent}`} aria-hidden="true">
                            <span>v{nextNumber}</span>
                        </div>
                        <div className={styles.meta}>
                            <span className={styles.num}>v{nextNumber} · <i>{t.current}</i></span>
                            <span className={styles.name}>{t.currentName}</span>
                            <span className={styles.period}>{t.now}</span>
                            <span className={styles.concept}>{t.currentConcept}</span>
                        </div>
                    </Link>
                </li>

                {versions.map((v) => (
                    <li key={v.id} className={styles.row}>
                        {/* Plain <a>: archived versions are separate sites, loaded from scratch. */}
                        <a href={v.href} className={styles.link}>
                            <div className={styles.thumb}>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={v.thumbnail} alt="" loading="lazy" />
                            </div>
                            <div className={styles.meta}>
                                <span className={styles.num}>{v.id}</span>
                                <span className={styles.name}>{v.name[lang]}</span>
                                <span className={styles.period}>{v.period[lang]}</span>
                                <span className={styles.concept}>{v.concept[lang]}</span>
                                <span className={styles.visit}>{t.visit}<Icon name="arrow" className="icon-r" /></span>
                            </div>
                        </a>
                    </li>
                ))}
            </ol>
        </main>
    );
}
