import dynamic from 'next/dynamic';
import ErrorBoundary from '@/components/ErrorBoundary';

const PortfolioV1 = dynamic(() => import('./_components/PortfolioV1'));

export default function ArchiveV1Home() {
    return (
        <ErrorBoundary>
            <PortfolioV1 />
        </ErrorBoundary>
    );
}
