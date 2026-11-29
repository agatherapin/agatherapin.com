import Link from 'next/link';
import Icon from '@/components/Icon';

export default function NotFound() {
    return (
        <main style={{ position: 'fixed', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24, textAlign: 'center', padding: 24 }}>
            <span className="chrome-spin chrome-spin--star notfound-star" aria-hidden="true" />
            <p style={{ fontFamily: 'var(--font-instrument-serif), serif', fontSize: 'clamp(64px, 14vw, 160px)', lineHeight: 0.9 }}>404</p>
            <p style={{ color: 'rgba(255,255,255,0.7)' }}>Cette page n&apos;existe pas. · This page doesn&apos;t exist.</p>
            <Link href="/" style={{ color: '#E5146B' }}><Icon name="arrow" rotate={180} className="icon-l" />agatherapin.com</Link>
        </main>
    );
}
