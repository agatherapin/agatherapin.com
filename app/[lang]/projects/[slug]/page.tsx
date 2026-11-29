import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProjectPage from '@/components/ProjectPage';
import { getProject, projects } from '@/data/projects';
import { isLocale, locales } from '@/lib/i18n';
import { projectMetadata } from '@/lib/seo';

// One route for every project, in both languages: /projects/<slug> and /en/projects/<slug>.

type Params = Promise<{ lang: string; slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
    return locales.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
    const { lang, slug } = await params;
    return isLocale(lang) ? projectMetadata(slug, lang) : {};
}

export default async function ProjectRoute({ params }: { params: Params }) {
    const { lang, slug } = await params;
    const project = getProject(slug);
    if (!project || !isLocale(lang)) notFound();
    return <ProjectPage project={project} lang={lang} />;
}
