import { Converter } from '@/components/converter';
import { SectionHeader } from '@/components/section-header';

export function ConverterSection() {
  return (
    <section>
      <SectionHeader title="Converter" />
      <div className="px-6 py-8 sm:py-10">
        <Converter />
      </div>
    </section>
  );
}
