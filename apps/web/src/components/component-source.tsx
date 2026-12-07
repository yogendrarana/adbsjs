'use client';

import { Registry } from '@/__registry__';
import * as React from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ComponentSourceProps extends React.HTMLAttributes<HTMLDivElement> {
  name?: string;
  code?: string;
  expandButtonTitle?: string;
  useCollapsible?: boolean;
  defaultExpanded?: boolean;
}

export function ComponentSource({
  expandButtonTitle = 'Expand',
  className,
  name,
  code: directCode,
  useCollapsible = true,
  defaultExpanded = false,
}: ComponentSourceProps) {
  const [isExpanded, setIsExpanded] = React.useState(defaultExpanded);

  const codeToRender = React.useMemo(() => {
    if (directCode) return directCode;
    if (name && Registry[name]?.files?.[0]?.content) {
      return Registry[name].files[0].content as string;
    }
    return null;
  }, [directCode, name]);

  if (!codeToRender) {
    return (
      <p className="py-10 text-sm text-muted-foreground">
        Code for <code className="bg-muted px-1.5 py-0.5 font-mono text-xs">{name}</code> not
        found.
      </p>
    );
  }

  return (
    <div
      className={cn(
        'relative w-full overflow-hidden border border-dashed border-border bg-muted/30',
        className
      )}
    >
      <div
        className={cn(
          'overflow-auto transition-[max-height] duration-200 ease-in-out',
          useCollapsible && !isExpanded && 'max-h-96'
        )}
      >
        <pre className="p-4 font-mono text-xs leading-5 text-foreground">
          <code>{codeToRender}</code>
        </pre>
      </div>

      {useCollapsible && (
        <div className="flex items-center justify-center border-t border-dashed border-border bg-muted/40">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full rounded-none font-mono text-xs"
          >
            {isExpanded ? 'Collapse' : expandButtonTitle}
          </Button>
        </div>
      )}
    </div>
  );
}
