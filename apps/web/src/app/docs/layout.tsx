import { Header } from '@/components/layout/header';
import { getGitHubStars } from '@/lib/github';

export default async function DocsLayout({ children }: { children: React.ReactNode }) {
  const githubStars = await getGitHubStars();

  return (
    <div>
      <Header githubStars={githubStars} />
      {children}
    </div>
  );
}
