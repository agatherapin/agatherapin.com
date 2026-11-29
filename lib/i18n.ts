// Languages of the site. French is the default and lives at the root (/),
// English lives under /en. The middleware maps "/" to the internal "/fr" route.

export const locales = ['fr', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'fr';

export function isLocale(value: string): value is Locale {
    return (locales as readonly string[]).includes(value);
}

/** Public URL of a page in a given language: localePath('en', '/projects/x') → '/en/projects/x'. */
export function localePath(lang: Locale, path: string = '/'): string {
    const clean = path.startsWith('/') ? path : `/${path}`;
    if (lang === defaultLocale) return clean;
    return clean === '/' ? `/${lang}` : `/${lang}${clean}`;
}

/** hreflang alternates for the metadata of a page available in both languages. */
export function languageAlternates(path: string = '/') {
    return {
        fr: localePath('fr', path),
        en: localePath('en', path),
        'x-default': localePath('fr', path),
    };
}

/** A text in both languages. */
export type T = { fr: string; en: string };
