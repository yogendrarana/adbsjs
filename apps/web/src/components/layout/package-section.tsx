import { InstallCommand } from '@/components/install-command';
import { SectionHeader } from '@/components/layout/section-header';

const HIGHLIGHTS = [
  {
    title: 'Zero Dependencies',
    description: 'Tree-shakeable ESM package with subpath exports.',
  },
  {
    title: 'DST-Safe Math',
    description: 'Date.UTC day arithmetic prevents timezone drift.',
  },
  {
    title: 'en & np Locales',
    description: 'Built-in English and Nepali formatting helpers.',
  },
];

export function PackageSection() {
  return (
    <section>
      <SectionHeader title="Package" />

      <div className="divide-y divide-dashed divide-border">
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
          <p className="text-sm text-muted-foreground">
            Functional helpers and <code className="font-mono text-foreground">BikramSambat</code>{' '}
            class for 1970-2084 BS.
          </p>

          <InstallCommand />
        </div>

        <div className="grid divide-y divide-dashed divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {HIGHLIGHTS.map((item) => (
            <div key={item.title} className="px-6 py-5">
              <h3 className="text-sm font-medium text-foreground">{item.title}</h3>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
