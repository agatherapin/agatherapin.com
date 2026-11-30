import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CustomCursor from '@/components/CustomCursor';
import { INTRO_SEEN_KEY } from '@/lib/intro';
import { neueHaas, instrumentSerif } from '@/lib/fonts';
import { isLocale, languageAlternates, locales, type Locale } from '@/lib/i18n';
import './globals.css';

const INTRO_SEEN_SCRIPT = `try{if(localStorage.getItem('${INTRO_SEEN_KEY}')&&!/[?&]intro/.test(location.search))document.documentElement.dataset.introSeen='1'}catch(e){}`;

const SITE_TITLE = 'Agathe Rapin — Junior Digital Designer';

const DESCRIPTION: Record<Locale, string> = {
    fr: 'Agathe Rapin, Junior Digital Designer (web, interaction, motion) basée à Nantes. Je construis des expériences, pas de simples sites. Disponible pour un poste ou des missions freelance.',
    en: 'Agathe Rapin, Junior Digital Designer (web, interaction, motion) based in Nantes, France. I build experiences, not just websites. Open to work and freelance projects.',
};

export function generateStaticParams() {
    return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
    const { lang } = await params;
    const locale: Locale = isLocale(lang) ? lang : 'fr';
    const description = DESCRIPTION[locale];
    const image = { url: '/img/social-share.png', width: 1200, height: 630, alt: 'Agathe Rapin' };

    return {
        metadataBase: new URL('https://agatherapin.com'),
        icons: { icon: '/img/mini logo.webp', apple: '/apple-touch-icon.png' },
        title: SITE_TITLE,
        description,
        alternates: { canonical: locale === 'fr' ? '/' : '/en', languages: languageAlternates('/') },
        openGraph: {
            title: SITE_TITLE,
            description,
            images: [{ ...image, type: 'image/png' }],
            type: 'website',
            locale: locale === 'fr' ? 'fr_FR' : 'en_US',
            alternateLocale: locale === 'fr' ? 'en_US' : 'fr_FR',
        },
        twitter: { card: 'summary', title: SITE_TITLE, description, images: [image] },
    };
}

function personJsonLd(lang: Locale) {
    return {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Agathe Rapin',
        jobTitle: 'Junior Digital Designer',
        description: DESCRIPTION[lang],
        url: 'https://agatherapin.com',
        email: 'mailto:agatherapinpro@gmail.com',
        address: { '@type': 'PostalAddress', addressLocality: 'Nantes', addressCountry: 'FR' },
        knowsAbout: ['Web design', 'Interaction design', 'Motion design', 'Branding', 'Typography'],
        sameAs: ['https://www.instagram.com/agatherapin/'],
    };
}

export default async function RootLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ lang: string }>;
}) {
    const { lang } = await params;
    if (!isLocale(lang)) notFound();

    return (
        <html lang={lang} className={`${neueHaas.variable} ${instrumentSerif.variable}`} suppressHydrationWarning>
            <body>
                {/* Before paint: hide the intro for returning visitors (no flash). */}
                <script dangerouslySetInnerHTML={{ __html: INTRO_SEEN_SCRIPT }} />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(lang)) }}
                />
                <CustomCursor />
                {children}
            </body>
        </html>
    );
}
