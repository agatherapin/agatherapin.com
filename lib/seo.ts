import type { Metadata } from 'next';
import { allMedia, getProject } from '@/data/projects';
import { languageAlternates, localePath, type Locale } from '@/lib/i18n';

const STATIC_IMAGE = /\.(webp|png|jpe?g|gif)$/i;

export function projectMetadata(slug: string, lang: Locale): Metadata {
    const project = getProject(slug);
    if (!project) return {};

    const ogImage = [project.cover.poster, project.cover.image, ...allMedia(project)]
        .find((src): src is string => !!src && STATIC_IMAGE.test(src)) ?? '/img/social-share.png';

    const title = `${project.title} — Agathe Rapin`;
    const description = project.description[lang];
    const path = `/projects/${project.slug}`;
    const url = localePath(lang, path);

    return {
        title,
        description,
        alternates: { canonical: url, languages: languageAlternates(path) },
        openGraph: {
            title,
            description,
            url,
            images: [{ url: ogImage, width: 1200, height: 630, alt: project.title }],
            type: 'article',
            locale: lang === 'fr' ? 'fr_FR' : 'en_US',
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: [ogImage],
        },
    };
}
