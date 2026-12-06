import { ArrowLeftRight, ArrowUpRight, BookOpen } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section>
      <div className="px-6 py-12 sm:py-30">
        <div className="mx-auto flex max-w-2xl flex-col items-center space-y-3 text-center">
          <p className="text-sm text-muted-foreground">
            Fast, DST-safe Nepali date conversion powered by{' '}
            <code className="font-mono text-foreground">adbsjs</code>.
          </p>

          <h1 className="flex items-center justify-center gap-2.5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            <span>Gregorian (AD)</span>
            <ArrowLeftRight className="size-6 text-muted-foreground sm:size-7" />
            <span>Bikram Sambat (BS)</span>
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            <Button size="sm" render={<Link href="/docs" />}>
              <BookOpen />
              Read Docs
            </Button>
            <Button
              variant="outline"
              size="sm"
              render={
                <a
                  href="https://github.com/yogendrarana/adbsjs"
                  target="_blank"
                  rel="noreferrer"
                />
              }
            >
              GitHub
              <ArrowUpRight />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
