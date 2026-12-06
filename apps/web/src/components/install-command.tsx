'use client';

import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export function InstallCommand() {
  const [copied, setCopied] = useState(false);
  const cmd = 'bun add adbsjs';

  const handleCopy = async () => {
    await navigator.clipboard.writeText(cmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleCopy}
      className="font-mono text-xs"
      title="Copy install command"
    >
      <span className="text-muted-foreground">$</span>
      <span>{cmd}</span>
      {copied ? <Check /> : <Copy />}
    </Button>
  );
}
