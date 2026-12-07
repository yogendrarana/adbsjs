import { ComponentCodePreview } from '@/components/component-code-preview';
import { Converter } from '@/components/converter';
import { Header } from '@/components/layout/header';
import { HeroSection } from '@/components/layout/hero-section';
import { PackageSection } from '@/components/layout/package-section';
import { Section } from '@/components/layout/section';
import { getGitHubStars } from '@/lib/github';

export default async function HomePage() {
  const githubStars = await getGitHubStars();

  return (
    <div>
      <Header githubStars={githubStars} />
      <HeroSection />
      <Section title="Converter">
        <Converter />
      </Section>
      <Section title="Calendar">
        <ComponentCodePreview name="bs-calendar" />
      </Section>
      <PackageSection />
    </div>
  );
}
