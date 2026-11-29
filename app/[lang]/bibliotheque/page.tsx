import type { Metadata } from 'next';
import Bibliotheque from '@/components/Bibliotheque';
import { biblioItems } from '@/data/bibliotheque';

const title = 'Bibliothèque graphique — Agathe Rapin';
const description = `Ma veille graphique en libre accès : ${biblioItems.length} sites d'inspiration, sources de veille, artistes et studios, fonderies typographiques, outils couleur et ressources pour créer.`;

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: '/bibliotheque' },
    openGraph: { title, description, url: '/bibliotheque', type: 'website' },
    twitter: { card: 'summary', title, description },
};

export default function BibliothequePage() {
    return (
        <Bibliotheque items={biblioItems} />
    );
}
