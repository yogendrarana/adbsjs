import type { Metadata } from 'next';
import { Playground } from '@/components/playground';

export const metadata: Metadata = {
  title: 'Playground — adbsjs',
  description:
    'Interactive AD and Bikram Sambat (BS) date conversion playground powered by adbsjs.',
};

export default function PlaygroundPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8 space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          AD ↔ BS Conversion Playground
        </h1>
        <p className="text-sm text-muted-foreground">
          Convert dates between Gregorian (AD) and Bikram Sambat (BS) live in your browser using{' '}
          <code className="font-mono text-foreground">adbsjs</code> (1970–2084 BS).
        </p>
      </div>

      <Playground />
    </div>
  );
}
