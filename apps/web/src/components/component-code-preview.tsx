'use client';

import type * as React from 'react';
import { ComponentPreview } from '@/components/component-preview';
import { ComponentSource } from '@/components/component-source';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

interface ComponentCodePreviewProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  hasReTrigger?: boolean;
}

export function ComponentCodePreview({
  name,
  className,
  hasReTrigger = false,
  ...props
}: ComponentCodePreviewProps) {
  return (
    <div className={cn('w-full', className)} {...props}>
      <Tabs defaultValue="preview">
        <TabsList size="sm">
          <TabsTab value="preview" className="font-mono text-xs">
            Preview
          </TabsTab>
          <TabsTab value="code" className="font-mono text-xs">
            Code
          </TabsTab>
        </TabsList>

        <TabsPanel value="preview" className="mt-4">
          <ComponentPreview name={name} hasReTrigger={hasReTrigger} />
        </TabsPanel>

        <TabsPanel value="code" className="mt-4">
          <ComponentSource name={name} />
        </TabsPanel>
      </Tabs>
    </div>
  );
}
