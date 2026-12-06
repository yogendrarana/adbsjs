'use client';

import type * as React from 'react';
import { ThemeProvider } from '@/components/theme-provider';

export function Provider({ children }: { children: React.ReactNode }) {
  return <ThemeProvider>{children}</ThemeProvider>;
}
