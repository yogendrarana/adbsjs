import type { Metadata } from 'next';
import { Navbar } from '@/components/navbar';
import { ThemeProvider } from '@/components/theme_provider';
import './globals.css';

export const metadata: Metadata = {
  title: 'adbsjs — Bikram Sambat (BS) & Gregorian (AD) Date Library',
  description:
    'Zero-dependency TypeScript library for converting between Gregorian (AD) and Nepali Bikram Sambat (BS) dates (1970–2084 BS).',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col bg-background text-foreground">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <footer className="border-t border-border py-8 text-center text-xs text-muted-foreground">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              adbsjs · Zero-dependency Bikram Sambat (BS) &amp; Gregorian (AD) date library · ISC
              License
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
