'use client';

import { Registry } from '@/__registry__';
import { RotateCw } from 'lucide-react';
import * as React from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ComponentPreviewProps {
  name?: string;
  hasReTrigger?: boolean;
  className?: string;
}

export function ComponentPreview({
  hasReTrigger = false,
  className,
  name,
}: ComponentPreviewProps) {
  const [reTriggerKey, setReTriggerKey] = React.useState(0);

  const registryItem = name ? Registry[name] : undefined;
  const Component = registryItem?.component;

  return (
    <div className={cn('relative flex w-full items-center justify-center', className)}>
      {hasReTrigger && (
        <Button
          variant="outline"
          size="icon-xs"
          className="absolute top-3 right-3"
          onClick={() => setReTriggerKey((prev) => prev + 1)}
          aria-label="Reload preview"
        >
          <RotateCw />
        </Button>
      )}
      {Component ? (
        <React.Suspense
          fallback={
            <div className="py-10 font-mono text-xs text-muted-foreground">Loading...</div>
          }
        >
          <Component key={reTriggerKey} />
        </React.Suspense>
      ) : (
        <p className="py-10 text-sm text-muted-foreground">
          Component <code className="bg-muted px-1.5 py-0.5 font-mono text-xs">{name}</code> not
          found in registry.
        </p>
      )}
    </div>
  );
}
