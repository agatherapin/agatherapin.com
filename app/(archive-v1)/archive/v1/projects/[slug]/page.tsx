import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ShowcaseV1 from '../../_components/ShowcaseV1';
import { showcasesV1 } from '../../_components/showcases';
import { projects } from '../../_components/data';

export const dynamicParams = false;

export function generateStaticParams() {
    return Object.keys(showcasesV1).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const project = projects.find((p) => p.slug === slug);
    return project ? { title: `${project.title} — Archive v1 — Agathe Rapin` } : {};
}

export default async function ArchiveV1Project({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const showcase = showcasesV1[slug];
    if (!showcase) notFound();
    return <ShowcaseV1 {...showcase} />;
}
