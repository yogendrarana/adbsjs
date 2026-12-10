import type { ComponentPropsWithoutRef } from 'react';
import { cn } from '@/lib/utils';

export const mdxComponents = {
  h1: ({ className, ...props }: ComponentPropsWithoutRef<'h1'>) => (
    <h1
      className={cn('mt-2 mb-4 text-2xl font-bold tracking-tight text-foreground', className)}
      {...props}
    />
  ),
  h2: ({ className, ...props }: ComponentPropsWithoutRef<'h2'>) => (
    <h2
      className={cn(
        'mt-10 mb-3 border-b border-dashed border-border pb-2 text-lg font-bold tracking-tight text-foreground',
        className
      )}
      {...props}
    />
  ),
  h3: ({ className, ...props }: ComponentPropsWithoutRef<'h3'>) => (
    <h3 className={cn('mt-6 mb-2 text-base font-medium text-foreground', className)} {...props} />
  ),
  p: ({ className, ...props }: ComponentPropsWithoutRef<'p'>) => (
    <p className={cn('my-3.5 text-sm leading-6 text-foreground/90', className)} {...props} />
  ),
  ul: ({ className, ...props }: ComponentPropsWithoutRef<'ul'>) => (
    <ul
      className={cn(
        'my-3.5 list-disc space-y-1.5 pl-5 text-sm leading-6 text-foreground/90',
        className
      )}
      {...props}
    />
  ),
  ol: ({ className, ...props }: ComponentPropsWithoutRef<'ol'>) => (
    <ol
      className={cn(
        'my-3.5 list-decimal space-y-1.5 pl-5 text-sm leading-6 text-foreground/90',
        className
      )}
      {...props}
    />
  ),
  li: ({ className, ...props }: ComponentPropsWithoutRef<'li'>) => (
    <li className={cn('leading-6', className)} {...props} />
  ),
  a: ({ className, ...props }: ComponentPropsWithoutRef<'a'>) => (
    <a
      className={cn(
        'font-medium text-foreground underline underline-offset-4 hover:opacity-70',
        className
      )}
      {...props}
    />
  ),
  blockquote: ({ className, ...props }: ComponentPropsWithoutRef<'blockquote'>) => (
    <blockquote
      className={cn(
        'my-4 border-l-2 border-border pl-4 text-sm italic text-muted-foreground',
        className
      )}
      {...props}
    />
  ),
  code: ({ className, ...props }: ComponentPropsWithoutRef<'code'>) => (
    <code
      className={cn(
        'border border-border bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground [[data-slot=code-block]_&]:border-0 [[data-slot=code-block]_&]:bg-transparent [[data-slot=code-block]_&]:p-0',
        className
      )}
      {...props}
    />
  ),
  pre: ({ className, ...props }: ComponentPropsWithoutRef<'pre'>) => (
    <pre
      data-slot="code-block"
      className={cn(
        'my-4 overflow-x-auto border border-dashed border-border bg-muted/50 p-4 font-mono text-xs leading-5 text-foreground',
        className
      )}
      {...props}
    />
  ),
  table: ({ className, ...props }: ComponentPropsWithoutRef<'table'>) => (
    <div className="my-5 w-full overflow-x-auto border border-dashed border-border">
      <table className={cn('w-full border-collapse text-xs', className)} {...props} />
    </div>
  ),
  thead: ({ className, ...props }: ComponentPropsWithoutRef<'thead'>) => (
    <thead className={cn('bg-muted/40', className)} {...props} />
  ),
  th: ({ className, ...props }: ComponentPropsWithoutRef<'th'>) => (
    <th
      className={cn(
        'border-b border-dashed border-border px-3 py-2 text-left font-mono font-medium text-foreground',
        className
      )}
      {...props}
    />
  ),
  td: ({ className, ...props }: ComponentPropsWithoutRef<'td'>) => (
    <td
      className={cn(
        'border-b border-dashed border-border/70 px-3 py-2 text-muted-foreground',
        className
      )}
      {...props}
    />
  ),
};
