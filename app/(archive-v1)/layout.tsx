import type { Metadata } from 'next';
import { neueHaas } from '@/lib/fonts';
import CursorV1 from './archive/v1/_components/CursorV1';
import ArchiveBadge from './archive/v1/_components/ArchiveBadge';
import './archive/v1/v1.css';

// Archive v1 is its own little site, with its own root layout and its own
// stylesheet: nothing from the live site can leak in or break it.

export const metadata: Metadata = {
    metadataBase: new URL('https://agatherapin.com'),
    icons: { icon: '/img/mini logo.webp', apple: '/apple-touch-icon.png' },
    title: 'Archive v1 (2026) — Agathe Rapin',
    description: 'The first version of agatherapin.com: an infinite canvas you drag around to discover projects.',
    // Archives stay reachable but out of search results, to avoid duplicates of the live projects.
    robots: { index: false, follow: true },
};

export default function ArchiveV1Layout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" className={neueHaas.variable}>
            <body>
                <CursorV1 />
                <ArchiveBadge />
                {children}
            </body>
        </html>
    );
}
