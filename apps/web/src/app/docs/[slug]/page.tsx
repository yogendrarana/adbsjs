import { allDocs } from 'content-collections';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DocArticle } from '@/components/doc_article';
import { DocsSidebar } from '@/components/docs_sidebar';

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
    title: `${doc.title} — adbsjs Docs`,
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
    <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-10 sm:px-6 md:flex-row">
      <DocsSidebar docs={sorted} />
      <DocArticle doc={doc} prevDoc={prevDoc} nextDoc={nextDoc} />
    </div>
  );
}
