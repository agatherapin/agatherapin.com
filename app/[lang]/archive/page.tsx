import type { Metadata } from 'next';
import ArchiveList from '@/components/ArchiveList';
import { archives } from '@/data/archives';
import { isLocale, languageAlternates, localePath, type Locale } from '@/lib/i18n';

const COPY = {
    fr: {
        title: 'Archives — Agathe Rapin',
        description: 'Les anciennes versions de mon portfolio, toujours en ligne et utilisables.',
    },
    en: {
        title: 'Archives — Agathe Rapin',
        description: 'Previous versions of my portfolio, still online and fully usable.',
    },
};

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
    const { lang } = await params;
    const locale: Locale = isLocale(lang) ? lang : 'fr';
    return {
        ...COPY[locale],
        alternates: { canonical: localePath(locale, '/archive'), languages: languageAlternates('/archive') },
    };
}

export default async function ArchivePage({ params }: { params: Promise<{ lang: string }> }) {
    const { lang } = await params;
    const locale: Locale = isLocale(lang) ? lang : 'fr';
    return <ArchiveList lang={locale} versions={archives} />;
}
