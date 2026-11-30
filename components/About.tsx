import Link from 'next/link';
import { SKILLS } from '@/data/projects';
import { localePath, type Locale } from '@/lib/i18n';
import Icon from '@/components/Icon';

// "À propos" content, shown in the panel opened from the home header.
// Facts come from the CV (Documents/CV_Design_FR.pdf) — keep them in sync.

export const CV_HREF: Record<Locale, string> = {
    fr: '/cv/Agathe-Rapin-CV-FR.pdf',
    en: '/cv/Agathe-Rapin-CV-EN.pdf',
};

const TOOLS = ['Figma', 'Illustrator', 'Photoshop', 'After Effects', 'InDesign', 'Premiere Pro', 'TouchDesigner', 'Blender', 'HTML/CSS'];

const COPY = {
    fr: {
        tagline: 'Je construis des expériences, pas de simples sites.',
        intro: 'Junior Digital Designer basée à Nantes, je conçois des sites, des interactions et du motion, avec un regard de directrice artistique. L\'interaction au service du propos, jamais du décor.',
        looking: 'Je cherche un poste de web / UI designer ou de directrice artistique junior, et je prends des missions en freelance.',
        statLabel: 'de projets retenus',
        statDetail: 'Lauréate notamment pour Repars, La Cale 2 Créateurs, la Prestige 2026 du CJD et le festival Chtiiing ! 2025.',
        experience: 'Expériences',
        jobs: [
            { place: 'Tamisée', what: 'Stage design graphique & web', when: 'avril – juin 2026' },
            { place: 'Propulsion Music Family', what: 'Stage design graphique', when: 'fév. – mars 2025' },
        ],
        education: 'Formation',
        school: [
            { place: 'E-artsup, Nantes', what: 'Bachelor design graphique & direction artistique', when: '2023 – 2026' },
        ],
        skills: 'Compétences',
        tools: 'Outils',
        languages: 'Langues',
        languagesText: 'Français (langue maternelle), anglais (bilingue, C2)',
        contact: 'Contact',
        cv: 'Télécharger mon CV',
        cvOther: 'English CV',
        more: 'Ailleurs sur le site',
        library: 'Bibliothèque graphique',
        archives: 'Archives',
        replay: 'Revoir l\'intro',
    },
    en: {
        tagline: 'I build experiences, not just websites.',
        intro: 'Junior Digital Designer based in Nantes, France, I design websites, interactions and motion, with an art director\'s eye. Interaction that serves the message, never decoration.',
        looking: 'I\'m looking for a web / UI designer or junior art director position, and I take on freelance projects.',
        statLabel: 'of my projects selected',
        statDetail: 'Winning projects include Repars, La Cale 2 Créateurs, CJD\'s Prestige 2026 and the Chtiiing! 2025 festival.',
        experience: 'Experience',
        jobs: [
            { place: 'Tamisée', what: 'Graphic & web design internship', when: 'April – June 2026' },
            { place: 'Propulsion Music Family', what: 'Graphic design internship', when: 'Feb. – March 2025' },
        ],
        education: 'Education',
        school: [
            { place: 'E-artsup, Nantes', what: 'Bachelor in graphic design & art direction', when: '2023 – 2026' },
        ],
        skills: 'Skills',
        tools: 'Tools',
        languages: 'Languages',
        languagesText: 'French (native), English (bilingual, C2)',
        contact: 'Contact',
        cv: 'Download my resume',
        cvOther: 'CV en français',
        more: 'Elsewhere on the site',
        library: 'Design library',
        archives: 'Archives',
        replay: 'Replay the intro',
    },
};

export default function About({ lang }: Readonly<{ lang: Locale }>) {
    const t = COPY[lang];
    const other: Locale = lang === 'fr' ? 'en' : 'fr';

    return (
        <div className="about">
            <p className="about-name">Agathe Rapin</p>
            <p className="about-tagline">{t.tagline}</p>
            <p className="about-text">{t.intro}</p>
            <p className="about-text about-looking">
                <span className="available-dot" aria-hidden="true" />
                {t.looking}
            </p>

            <div className="about-actions">
                <a className="about-cta" href={CV_HREF[lang]} download>{t.cv}<Icon name="arrow" rotate={90} className="icon-r" /></a>
                <a className="about-cta about-cta--ghost" href="mailto:agatherapinpro@gmail.com">agatherapinpro@gmail.com</a>
            </div>

            <div className="about-stat">
                <span className="about-stat-number">75&nbsp;%</span>
                <span className="about-stat-label">{t.statLabel}</span>
                <span className="about-stat-detail">{t.statDetail}</span>
            </div>

            <section className="about-section">
                <h3>{t.experience}</h3>
                <ul className="about-list">
                    {t.jobs.map((j) => (
                        <li key={j.place}><b>{j.place}</b><span>{j.what}</span><i>{j.when}</i></li>
                    ))}
                </ul>
            </section>

            <section className="about-section">
                <h3>{t.education}</h3>
                <ul className="about-list">
                    {t.school.map((j) => (
                        <li key={j.place}><b>{j.place}</b><span>{j.what}</span><i>{j.when}</i></li>
                    ))}
                </ul>
            </section>

            <section className="about-section">
                <h3>{t.skills}</h3>
                <p className="about-tags">{Object.values(SKILLS).map((s) => s[lang]).join(' · ')}</p>
            </section>

            <section className="about-section">
                <h3>{t.tools}</h3>
                <p className="about-tags">{TOOLS.join(' · ')}</p>
            </section>

            <section className="about-section">
                <h3>{t.languages}</h3>
                <p className="about-tags">{t.languagesText}</p>
            </section>

            <section className="about-section">
                <h3>{t.contact}</h3>
                <p className="about-links">
                    <a href="mailto:agatherapinpro@gmail.com">agatherapinpro@gmail.com</a>
                    <a href="https://www.instagram.com/agatherapin/" target="_blank" rel="noopener noreferrer">Instagram @agatherapin<Icon name="out" className="icon-r" /></a>
                    <a href={CV_HREF[other]} download>{t.cvOther}<Icon name="arrow" rotate={90} className="icon-r" /></a>
                </p>
            </section>

            <section className="about-section">
                <h3>{t.more}</h3>
                <p className="about-links">
                    <Link href={localePath(lang, '/bibliotheque')}>{t.library}<Icon name="arrow" className="icon-r" /></Link>
                    <Link href={localePath(lang, '/archive')}>{t.archives}<Icon name="arrow" className="icon-r" /></Link>
                    <a href={`${localePath(lang, '/')}?intro`}>{t.replay}<Icon name="replay" className="icon-r" /></a>
                </p>
            </section>
        </div>
    );
}
