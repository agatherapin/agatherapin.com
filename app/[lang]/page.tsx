import dynamic from 'next/dynamic';
import { notFound } from 'next/navigation';
import ErrorBoundary from '@/components/ErrorBoundary';
import Intro from '@/components/Intro';
import { isLocale } from '@/lib/i18n';

const Portfolio = dynamic(() => import('@/components/Portfolio'));

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
    const { lang } = await params;
    if (!isLocale(lang)) notFound();
    return (
        <ErrorBoundary>
            <Portfolio lang={lang} />
            <Intro lang={lang} />
        </ErrorBoundary>
    );
}
