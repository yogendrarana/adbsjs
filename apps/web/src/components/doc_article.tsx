import { ArrowLeft, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface DocItem {
  slug: string;
  title: string;
  description: string;
  section: string;
  html: string;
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
    <article className="min-w-0 flex-1">
      <div className="mb-6 border-b border-border pb-6">
        <Badge variant="secondary" className="mb-3">
          {doc.section}
        </Badge>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">{doc.title}</h1>
        <p className="mt-2 text-base text-muted-foreground">{doc.description}</p>
      </div>

      {/* biome-ignore lint/security/noDangerouslySetInnerHtml: build-time compiled markdown from content-collections */}
      <div className="docs-prose" dangerouslySetInnerHTML={{ __html: doc.html }} />

      {(prevDoc || nextDoc) && (
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
          {prevDoc ? (
            <Link href={`/docs/${prevDoc.slug}`}>
              <Button variant="outline">
                <ArrowLeft className="h-4 w-4" />
                <span>{prevDoc.title}</span>
              </Button>
            </Link>
          ) : (
            <div />
          )}

          {nextDoc && (
            <Link href={`/docs/${nextDoc.slug}`}>
              <Button variant="outline">
                <span>{nextDoc.title}</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          )}
        </div>
      )}
    </article>
  );
}
