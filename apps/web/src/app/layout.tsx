import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from 'next';
import { Geist_Mono, Inter } from 'next/font/google';

import { Footer } from '@/components/layout/footer';
import { Provider } from '@/components/provider';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'adbsjs - AD / BS Date Converter & Library',
  description:
    'Convert between Gregorian (AD) and Nepali Bikram Sambat (BS) dates (1970-2084 BS). Zero-dependency TypeScript library.',
  icons: {
    icon: '/logo.jpeg',
    shortcut: '/logo.jpeg',
    apple: '/logo.jpeg',
  },
  openGraph: {
    title: 'adbsjs - AD / BS Date Converter',
    description:
      'Convert between Gregorian (AD) and Nepali Bikram Sambat (BS) dates (1970-2084 BS).',
    images: [{ url: '/logo.jpeg', width: 2752, height: 1536, alt: 'adbsjs' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'adbsjs - AD / BS Date Converter',
    description:
      'Convert between Gregorian (AD) and Nepali Bikram Sambat (BS) dates (1970-2084 BS).',
    images: ['/logo.jpeg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col bg-background text-foreground">
        <Provider>
          <main className="mx-auto w-full max-w-8xl flex-1 border-x border-dashed border-border">
            {children}
          </main>
          <Footer />
        </Provider>

        <Analytics />
      </body>
    </html>
  );
}
