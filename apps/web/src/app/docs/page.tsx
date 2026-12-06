import { allDocs } from 'content-collections';
import { DocArticle } from '@/components/doc-article';
import { DocsSidebar } from '@/components/docs-sidebar';

export default function DocsIndexPage() {
  const sorted = [...allDocs].sort((a, b) => a.order - b.order);
  const doc = sorted[0];

  if (!doc) {
    return (
      <div className="px-6 py-12">
        <p className="text-sm text-muted-foreground">No documentation pages found.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col divide-y divide-dashed divide-border md:flex-row md:divide-x md:divide-y-0">
      <DocsSidebar docs={sorted} />
      <DocArticle doc={doc} nextDoc={sorted[1]} />
    </div>
  );
}
