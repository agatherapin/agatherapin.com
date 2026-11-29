import type { MetadataRoute } from 'next';
import { projects } from '@/data/projects';
import { languageAlternates, localePath } from '@/lib/i18n';

const BASE_URL = 'https://agatherapin.com';

function entry(path: string, priority: number): MetadataRoute.Sitemap[number] {
    const languages = Object.fromEntries(
        Object.entries(languageAlternates(path)).map(([k, v]) => [k, `${BASE_URL}${v}`]),
    );
    return {
        url: `${BASE_URL}${localePath('fr', path)}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority,
        alternates: { languages },
    };
}

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        entry('/', 1),
        ...projects.map((p) => entry(`/projects/${p.slug}`, 0.8)),
        entry('/bibliotheque', 0.7),
        entry('/archive', 0.4),
    ];
}
