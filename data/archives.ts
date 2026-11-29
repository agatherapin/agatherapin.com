import type { T } from '@/lib/i18n';

// Past versions of the site, newest first. Each one stays usable at its own URL.

export interface ArchiveVersion {
    id: string;
    href: string;
    name: T;
    period: T;
    concept: T;
    thumbnail: string;
}

export const archives: ArchiveVersion[] = [
    {
        id: 'v1',
        href: '/archive/v1',
        name: { fr: 'Le canvas infini', en: 'The infinite canvas' },
        period: { fr: 'Mars – novembre 2026', en: 'March – November 2026' },
        concept: {
            fr: 'Une toile sans bord que l\'on fait glisser à la souris ou au doigt, où les projets flottent en boucle.',
            en: 'An edgeless canvas you drag with your mouse or finger, with projects floating in an endless loop.',
        },
        thumbnail: '/img/archive/v1.webp',
    },
];
