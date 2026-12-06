import { ConverterSection } from '@/components/converter-section';
import { Header } from '@/components/header';
import { HeroSection } from '@/components/hero-section';
import { PackageSection } from '@/components/package-section';
import { getGitHubStars } from '@/lib/github';

export default async function HomePage() {
  const githubStars = await getGitHubStars();

  return (
    <div>
      <Header githubStars={githubStars} />
      <HeroSection />
      <ConverterSection />
      <PackageSection />
    </div>
  );
}
