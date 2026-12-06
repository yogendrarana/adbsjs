import { allDocs } from 'content-collections';
import { DocArticle } from '@/components/doc_article';
import { DocsSidebar } from '@/components/docs_sidebar';

export default function DocsIndexPage() {
  const sorted = [...allDocs].sort((a, b) => a.order - b.order);
  const doc = sorted[0];

  if (!doc) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <p className="text-muted-foreground">No documentation pages found.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-10 sm:px-6 md:flex-row">
      <DocsSidebar docs={sorted} />
      <DocArticle doc={doc} nextDoc={sorted[1]} />
    </div>
  );
}
