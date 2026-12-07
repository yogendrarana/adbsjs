import type * as React from 'react';
import { SectionHeader } from '@/components/layout/section-header';
import { cn } from '@/lib/utils';

export function Section({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section>
      <SectionHeader title={title} />
      <div className={cn('px-6 py-8 sm:py-10', className)}>{children}</div>
    </section>
  );
}
