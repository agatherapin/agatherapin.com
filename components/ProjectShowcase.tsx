'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { allMedia, projects, STATUSES, type Project } from '@/data/projects';
import { localePath, type Locale } from '@/lib/i18n';
import { useUnlockScroll } from '@/lib/useUnlockScroll';
import Icon from '@/components/Icon';

interface ProjectShowcaseProps {
    project: Project;
    lang: Locale;
}

const COPY = {
    fr: {
        scrollHint: 'faites défiler pour découvrir',
        more: 'Découvrir d\'autres projets',
        role: 'rôle',
        client: 'client',
        tools: 'outils',
        soundOn: 'Activer le son de la vidéo',
        soundOff: 'Couper le son de la vidéo',
        close: 'Fermer',
        back: 'Retour à l\'accueil',
        visual: 'visuel',
        sep: '\u00a0: ',
    },
    en: {
        scrollHint: 'scroll down to discover',
        more: 'Discover more projects',
        role: 'role',
        client: 'client',
        tools: 'tools',
        soundOn: 'Turn the video sound on',
        soundOff: 'Mute the video',
        close: 'Close',
        back: 'Back to home',
        visual: 'visual',
        sep: ': ',
    },
};

export default function ProjectShowcase({ project, lang }: Readonly<ProjectShowcaseProps>) {
    const copy = COPY[lang];
    const backgroundVideo = project.hero.video;
    const backgroundImage = project.hero.image;
    const titleLines = [project.hero.main, project.hero.sub[lang]];
    const images = allMedia(project);
    const creditLines: React.ReactNode[] = [
        <span key="intro" className="showcase-credits-intro">{project.intro[lang]}</span>,
        <span key="role">{copy.role}{copy.sep}{project.role[lang]}</span>,
        ...(project.client ? [<span key="client">{copy.client}{copy.sep}{project.client}</span>] : []),
        <span key="period">{project.period[lang]} · {STATUSES[project.status][lang]}</span>,
        ...(project.tools.length ? [<span key="tools">{copy.tools}{copy.sep}{project.tools.join(', ')}</span>] : []),
        ...(project.credits ?? []).map((c) => (
            <span key={`credit-${c.role.en}`}>{c.role[lang]}{copy.sep}{typeof c.who === 'string' ? c.who : c.who[lang]}</span>
        )),
        ...(project.link
            ? [<span key="link"><a href={project.link.href} target="_blank" rel="noopener noreferrer">{project.link.label[lang]}<Icon name="out" className="icon-r" /></a></span>]
            : []),
    ];
    const videoRef = useRef<HTMLVideoElement>(null);
    const heroRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const creditsRef = useRef<HTMLParagraphElement>(null);
    const relatedRef = useRef<HTMLDivElement>(null);
    const relatedHeadingRef = useRef<HTMLParagraphElement>(null);
    const [muted, setMuted] = useState(true);
    const [relatedProjects, setRelatedProjects] = useState<Project[]>([]);
    const [hideCredits, setHideCredits] = useState(false);
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
    const [zoomed, setZoomed] = useState(false);

    useEffect(() => {
        if (videoRef.current) videoRef.current.muted = muted;
    }, [muted]);

    // Pick 3 random other projects to suggest at the bottom of the page.
    // Done on the client only to avoid a hydration mismatch from Math.random().
    useEffect(() => {
        const others = projects.filter((p) => p.slug !== project.slug);
        const shuffled = [...others].sort(() => Math.random() - 0.5);
        setRelatedProjects(shuffled.slice(0, 3));
    }, [project.slug]);

    // Hide the fixed, centered credits once the "discover more projects"
    // heading scrolls into view, so they don't overlap it.
    useEffect(() => {
        const heading = relatedHeadingRef.current;
        if (!heading) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setHideCredits((current) => current || entry.isIntersecting);
            },
            { rootMargin: '0px 0px -35% 0px' }
        );
        observer.observe(heading);

        return () => observer.disconnect();
    }, [relatedProjects]);

    // The credits block is fixed and centered on screen, while the title
    // sits in normal flow with a 30vh top padding. Depending on how tall the
    // credits are and the viewport height, the title can overlap the
    // centered credits. Reduce the title's top padding just enough to keep a
    // gap above the credits, without affecting the scroll-flow behavior.
    useEffect(() => {
        const hero = heroRef.current;
        const title = titleRef.current;
        const credits = creditsRef.current;
        const firstCreditLine = credits?.firstElementChild as HTMLElement | null;
        if (!hero || !title) return;

        const MIN_PADDING_TOP = 96;
        const GAP_ABOVE_CREDITS = 24;

        function updatePadding() {
            const viewportHeight = window.innerHeight;
            const defaultPaddingTop = 0.3 * viewportHeight;

            // Reset to the default padding before measuring, so the
            // calculation always starts from a known baseline.
            hero!.style.setProperty('--hero-padding-top', `${defaultPaddingTop}px`);

            const titleBottom = title!.getBoundingClientRect().bottom;
            const creditsTop = firstCreditLine
                ? firstCreditLine.getBoundingClientRect().top
                : viewportHeight;

            const overlap = titleBottom + GAP_ABOVE_CREDITS - creditsTop;
            const paddingTop = overlap > 0
                ? Math.max(MIN_PADDING_TOP, defaultPaddingTop - overlap)
                : defaultPaddingTop;

            hero!.style.setProperty('--hero-padding-top', `${paddingTop}px`);
        }

        updatePadding();

        const resizeObserver = new ResizeObserver(updatePadding);
        resizeObserver.observe(title);
        if (credits) resizeObserver.observe(credits);
        window.addEventListener('resize', updatePadding);

        return () => {
            resizeObserver.disconnect();
            window.removeEventListener('resize', updatePadding);
        };
    }, []);

    // Lock body scroll while the lightbox is open and allow closing/navigating with the keyboard.
    useEffect(() => {
        setZoomed(false);
        if (lightboxIndex === null) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        function handleKeyDown(e: KeyboardEvent) {
            if (e.key === 'Escape') setLightboxIndex(null);
            if (e.key === 'ArrowLeft') setLightboxIndex((current) => current === null ? null : (current - 1 + images.length) % images.length);
            if (e.key === 'ArrowRight') setLightboxIndex((current) => current === null ? null : (current + 1) % images.length);
        }
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [lightboxIndex, images.length]);

    useUnlockScroll();

    return (
        <section className="showcase">
            {backgroundVideo ? (
                <video
                    ref={videoRef}
                    className="showcase-bg"
                    src={backgroundVideo}
                    autoPlay
                    loop
                    muted
                    playsInline
                />
            ) : backgroundImage ? (
                <div className="showcase-bg showcase-bg-image" style={{ backgroundImage: `url(${backgroundImage})` }} />
            ) : null}
            <div className="showcase-overlay" />

            <Link href={localePath(lang, '/')} className="showcase-back" aria-label={copy.back}><Icon name="arrow" rotate={180} /></Link>

            <p className={`showcase-credits${hideCredits ? ' showcase-credits--hidden' : ''}`} ref={creditsRef}>
                {creditLines}
            </p>

            {backgroundVideo && (
                <button
                    type="button"
                    onClick={() => setMuted((current) => !current)}
                    aria-pressed={!muted}
                    aria-label={muted ? copy.soundOn : copy.soundOff}
                    className="showcase-mute"
                >
                    <Icon name={muted ? 'mute' : 'sound'} className="showcase-icon" />
                </button>
            )}

            <div className="showcase-content">
                <div className="showcase-hero" ref={heroRef}>
                    <h1 className="showcase-title" ref={titleRef}>
                        {titleLines.map((line, index) => (
                            <span key={line} className={index === 0 ? 'showcase-title-main' : 'showcase-title-sub'}>
                                {line}
                            </span>
                        ))}
                    </h1>
                    <p className="showcase-scroll-hint">{copy.scrollHint}<Icon name="arrow" rotate={90} className="icon-r" /></p>
                </div>

                {images.map((src, index) => {
                    const isVideo = src.startsWith('video:');
                    const url = isVideo ? src.slice('video:'.length) : src;
                    const className = `showcase-image ${index % 2 === 0 ? 'showcase-image-front' : 'showcase-image-back'}`;

                    const openLightbox = () => setLightboxIndex(index);

                    return isVideo ? (
                        <video
                            key={src}
                            src={url}
                            className={className}
                            autoPlay
                            loop
                            muted
                            playsInline
                            preload="metadata"
                            onClick={openLightbox}
                        />
                    ) : (
                        <img
                            key={src}
                            src={url}
                            alt={`${project.title} — ${copy.visual} ${index + 1}`}
                            loading="lazy"
                            className={className}
                            onClick={openLightbox}
                        />
                    );
                })}

                {relatedProjects.length > 0 && (
                    <div className="showcase-related" ref={relatedRef}>
                        <p className="showcase-related-heading" ref={relatedHeadingRef}>{copy.more}</p>
                        <div className="showcase-related-grid">
                            {relatedProjects.map((related) => (
                                <Link key={related.slug} href={localePath(lang, `/projects/${related.slug}`)} className="showcase-related-card">
                                    <div className="showcase-related-media">
                                        {related.cover.video ? (
                                            <video src={related.cover.video} poster={related.cover.poster} autoPlay loop muted playsInline />
                                        ) : (
                                            <img src={related.cover.image} alt={related.title} loading="lazy" />
                                        )}
                                    </div>
                                    <span className="showcase-related-title">{related.title}</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {lightboxIndex !== null && (() => {
                const src = images[lightboxIndex];
                const isVideo = src.startsWith('video:');
                const url = isVideo ? src.slice('video:'.length) : src;

                const goToAdjacent = (e: React.MouseEvent) => {
                    const half = window.innerWidth / 2;
                    setLightboxIndex((current) => {
                        if (current === null) return null;
                        const delta = e.clientX < half ? -1 : 1;
                        return (current + delta + images.length) % images.length;
                    });
                };

                return (
                    <div className="showcase-lightbox" onClick={goToAdjacent}>
                        <button
                            type="button"
                            className="showcase-lightbox-close"
                            onClick={(e) => {
                                e.stopPropagation();
                                setLightboxIndex(null);
                            }}
                            aria-label={copy.close}
                        ><Icon name="close" /></button>
                        {isVideo ? (
                            <video
                                src={url}
                                className="showcase-lightbox-media"
                                controls
                                autoPlay
                                loop
                                playsInline
                                onClick={(e) => e.stopPropagation()}
                            />
                        ) : (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                                src={url}
                                alt={`${project.title} — ${copy.visual} ${lightboxIndex + 1}`}
                                className={`showcase-lightbox-media${zoomed ? ' showcase-lightbox-media--zoomed' : ''}`}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setZoomed((current) => !current);
                                }}
                            />
                        )}
                    </div>
                );
            })()}
        </section>
    );
}
