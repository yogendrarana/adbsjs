import { ArrowLeftRight, ArrowRight, BookOpen, Calendar, Globe, Package } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const FEATURES = [
  {
    icon: Package,
    title: 'Zero Runtime Dependencies',
    description:
      'Lightweight, tree-shakeable ESM package with sideEffects: false and subpath exports.',
  },
  {
    icon: Calendar,
    title: 'Verified 1970–2084 BS Data',
    description: 'Compact month-keyed RLE calendar table with O(1) month and year lookups.',
  },
  {
    icon: Globe,
    title: 'DST-Safe & Localized',
    description:
      'Date.UTC day math prevents daylight-saving drift, with built-in en and np locales.',
  },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="max-w-3xl space-y-6">
        <Badge variant="secondary">TypeScript · ESM · Zero Dependencies</Badge>

        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Nepali Bikram Sambat (BS) &amp; Gregorian (AD) date conversion.
        </h1>

        <p className="text-lg leading-8 text-muted-foreground">
          <code className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-sm text-foreground">
            adbsjs
          </code>{' '}
          is a fast, DST-safe TypeScript library supporting{' '}
          <span className="font-medium text-foreground">1970–2084 BS</span> (
          <span className="font-medium text-foreground">1913-04-13 AD</span> onward) with functional
          helpers, an object-oriented{' '}
          <code className="font-mono text-sm text-foreground">BikramSambat</code> class, and
          English/Nepali locales.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link href="/playground">
            <Button size="lg">
              <ArrowLeftRight className="h-4 w-4" />
              Open Playground
            </Button>
          </Link>
          <Link href="/docs">
            <Button variant="outline" size="lg">
              <BookOpen className="h-4 w-4" />
              Read Documentation
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>

        <div className="pt-4">
          <div className="inline-flex items-center gap-3 rounded-lg border border-border bg-muted/60 px-4 py-2.5 font-mono text-xs text-foreground">
            <span className="text-muted-foreground">$</span>
            <span>bun add adbsjs</span>
          </div>
        </div>
      </div>

      <div className="mt-20 grid gap-6 sm:grid-cols-3">
        {FEATURES.map((feature) => {
          const Icon = feature.icon;
          return (
            <Card key={feature.title}>
              <CardHeader>
                <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
                  <Icon className="h-4 w-4" />
                </div>
                <CardTitle className="text-base">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="leading-6">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
