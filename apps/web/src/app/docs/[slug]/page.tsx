import { allDocs } from 'content-collections';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DocArticle } from '@/components/doc-article';
import { DocsSidebar } from '@/components/docs-sidebar';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return allDocs.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const doc = allDocs.find((d) => d.slug === slug);
  if (!doc) return {};
  return {
    title: `${doc.title} - adbsjs Docs`,
    description: doc.description,
  };
}

export default async function DocPage({ params }: PageProps) {
  const { slug } = await params;
  const sorted = [...allDocs].sort((a, b) => a.order - b.order);
  const index = sorted.findIndex((d) => d.slug === slug);
  const doc = sorted[index];
  if (!doc) notFound();

  const prevDoc = index > 0 ? sorted[index - 1] : undefined;
  const nextDoc = index < sorted.length - 1 ? sorted[index + 1] : undefined;

  return (
    <div className="flex flex-col divide-y divide-dashed divide-border md:flex-row md:divide-x md:divide-y-0">
      <DocsSidebar docs={sorted} />
      <DocArticle doc={doc} prevDoc={prevDoc} nextDoc={nextDoc} />
    </div>
  );
}
