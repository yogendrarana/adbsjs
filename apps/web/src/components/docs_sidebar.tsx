'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

export interface DocNavItem {
  slug: string;
  title: string;
  section: string;
  order: number;
}

const SECTION_ORDER = ['Getting Started', 'API Reference', 'Guides'];

export function DocsSidebar({ docs }: { docs: DocNavItem[] }) {
  const pathname = usePathname();
  const sortedDocs = [...docs].sort((a, b) => a.order - b.order);

  const grouped = SECTION_ORDER.map((section) => ({
    section,
    items: sortedDocs.filter((doc) => doc.section === section),
  })).filter((group) => group.items.length > 0);

  return (
    <aside className="w-full shrink-0 md:w-60">
      <nav className="sticky top-20 space-y-6">
        {grouped.map((group) => (
          <div key={group.section}>
            <h3 className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {group.section}
            </h3>
            <ul className="space-y-1">
              {group.items.map((doc) => {
                const href = `/docs/${doc.slug}`;
                const isActive =
                  pathname === href || (pathname === '/docs' && doc.slug === 'getting_started');
                return (
                  <li key={doc.slug}>
                    <Link
                      href={href}
                      className={cn(
                        'block rounded-md px-3 py-1.5 text-sm transition-colors',
                        isActive
                          ? 'bg-secondary font-medium text-secondary-foreground'
                          : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                      )}
                    >
                      {doc.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
