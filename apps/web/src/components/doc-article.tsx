import { MDXContent } from '@content-collections/mdx/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { mdxComponents } from '@/components/mdx-components';
import { Button } from '@/components/ui/button';

interface DocItem {
  slug: string;
  title: string;
  description: string;
  mdx: string;
}

export function DocArticle({
  doc,
  prevDoc,
  nextDoc,
}: {
  doc: DocItem;
  prevDoc?: { slug: string; title: string };
  nextDoc?: { slug: string; title: string };
}) {
  return (
    <article className="min-w-0 flex-1 p-6 sm:p-8">
      <div className="mb-6 border-b border-dashed border-border pb-6">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {doc.title}
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">{doc.description}</p>
      </div>

      <div>
        <MDXContent code={doc.mdx} components={mdxComponents} />
      </div>

      {(prevDoc || nextDoc) && (
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-border pt-6">
          {prevDoc ? (
            <Button variant="outline" size="sm" render={<Link href={`/docs/${prevDoc.slug}`} />}>
              <ArrowLeft />
              <span>{prevDoc.title}</span>
            </Button>
          ) : (
            <div />
          )}

          {nextDoc && (
            <Button variant="outline" size="sm" render={<Link href={`/docs/${nextDoc.slug}`} />}>
              <span>{nextDoc.title}</span>
              <ArrowRight />
            </Button>
          )}
        </div>
      )}
    </article>
  );
}
